#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { parse } from "csv-parse/sync";
import { closeDatabase, normalizeText, sql, stableUuid } from "./common.mjs";

const fileArg = process.argv.find((arg) => arg.startsWith("--file="));
const csvPath = fileArg ? path.resolve(fileArg.slice("--file=".length)) : null;
if (!csvPath) {
  console.error("Usage: node scripts/data/reconcile-italy-identifiers.mjs --file=/absolute/path/to/deqar-institutions.csv");
  process.exit(1);
}

const rows = parse(await fs.readFile(csvPath), { columns: true, bom: true, skip_empty_lines: true });
const crosswalk = new Map();
for (const row of rows) {
  const rorId = row.identifiers_all?.match(/ROR:https:\/\/ror\.org\/([a-z0-9]+)/i)?.[1];
  const murCode = row.identifiers_all?.match(/IT-ETER\.BAS\.NATID:([^,]+)/i)?.[1]?.trim();
  if (rorId && murCode) crosswalk.set(murCode, { rorId, deqarId: row.deqar_id, sourceName: row.name_primary });
}

const [murDataset] = await sql`SELECT id FROM source_datasets WHERE source_key = 'mur-courses' LIMIT 1`;
if (!murDataset) throw new Error("MUR source dataset must be imported before reconciliation");

async function targetProgramFor(tx, oldProgram, targetInstitutionId) {
  const [existing] = await tx`
    SELECT id FROM programs
    WHERE institution_id = ${targetInstitutionId}
      AND normalized_title = ${oldProgram.normalized_title}
      AND study_level = ${oldProgram.study_level}
      AND COALESCE(city, '') = ${oldProgram.city ?? ''}
    LIMIT 1
  `;
  if (existing) return existing.id;
  const id = stableUuid("program-reconciled-mur", [
    targetInstitutionId,
    oldProgram.normalized_title,
    oldProgram.study_level,
    oldProgram.city ?? "",
  ].join(":"));
  const [created] = await tx`
    INSERT INTO programs (
      id, institution_id, canonical_title, normalized_title, original_title,
      study_level, credential, field_code, field_label, city, delivery_mode,
      languages, duration_months, credits, tuition_annual_eur, official_url,
      operating_status, completeness, freshness, resolution_confidence,
      last_sourced_at, last_verified_at
    )
    SELECT
      ${id}, ${targetInstitutionId}, canonical_title, normalized_title, original_title,
      study_level, credential, field_code, field_label, city, delivery_mode,
      languages, duration_months, credits, tuition_annual_eur, official_url,
      operating_status, completeness, freshness, 1,
      last_sourced_at, last_verified_at
    FROM programs WHERE id = ${oldProgram.id}
    ON CONFLICT DO NOTHING
    RETURNING id
  `;
  if (created) return created.id;
  const [concurrent] = await tx`
    SELECT id FROM programs
    WHERE institution_id = ${targetInstitutionId}
      AND normalized_title = ${oldProgram.normalized_title}
      AND study_level = ${oldProgram.study_level}
      AND COALESCE(city, '') = ${oldProgram.city ?? ''}
    LIMIT 1
  `;
  return concurrent.id;
}

let crosswalksApplied = 0;
let reassignedIdentifiers = 0;
let reassignedPrograms = 0;
let removedProvisionalInstitutions = 0;

try {
  for (const [murCode, evidence] of crosswalk.entries()) {
    const [target] = await sql`
      SELECT i.* FROM institutions i
      JOIN institution_identifiers identifier ON identifier.institution_id = i.id
      WHERE identifier.scheme = 'ror' AND identifier.value = ${evidence.rorId}
      LIMIT 1
    `;
    if (!target) continue;
    const [identifier] = await sql`
      SELECT institution_id FROM institution_identifiers
      WHERE scheme = 'mur' AND value = ${murCode}
      LIMIT 1
    `;
    const oldHolderId = identifier?.institution_id ?? null;
    const metrics = await sql.begin(async (tx) => {
      const oldPrograms = await tx`
        SELECT DISTINCT p.*
        FROM source_records source
        JOIN programs p ON p.id = source.program_id
        WHERE source.source_dataset_id = ${murDataset.id}
          AND source.raw_payload->>'AteneoCOD' = ${murCode}
      `;
      let movedPrograms = 0;
      for (const oldProgram of oldPrograms) {
        if (oldProgram.institution_id === target.id) {
          await tx`
            UPDATE source_records SET institution_id = ${target.id}
            WHERE source_dataset_id = ${murDataset.id}
              AND raw_payload->>'AteneoCOD' = ${murCode}
              AND program_id = ${oldProgram.id}
          `;
          continue;
        }
        const targetProgramId = await targetProgramFor(tx, oldProgram, target.id);
        await tx`
          UPDATE source_records SET institution_id = ${target.id}, program_id = ${targetProgramId}
          WHERE source_dataset_id = ${murDataset.id}
            AND raw_payload->>'AteneoCOD' = ${murCode}
            AND program_id = ${oldProgram.id}
        `;
        await tx`
          DELETE FROM programs orphan
          WHERE orphan.id = ${oldProgram.id}
            AND NOT EXISTS (SELECT 1 FROM source_records source WHERE source.program_id = orphan.id)
            AND NOT EXISTS (SELECT 1 FROM estimate_results result WHERE result.program_id = orphan.id)
            AND NOT EXISTS (SELECT 1 FROM application_outcomes outcome WHERE outcome.program_id = orphan.id)
        `;
        movedPrograms += 1;
      }
      await tx`
        UPDATE source_records SET institution_id = ${target.id}
        WHERE source_dataset_id = ${murDataset.id}
          AND raw_payload->>'AteneoCOD' = ${murCode}
      `;
      const [deqarDataset] = await tx`SELECT id FROM source_datasets WHERE source_key = 'deqar-institutions' LIMIT 1`;
      await tx`
        INSERT INTO institution_identifiers (institution_id, scheme, value, source_dataset_id)
        VALUES (${target.id}, 'mur', ${murCode}, ${deqarDataset?.id ?? murDataset.id})
        ON CONFLICT (scheme, value) DO UPDATE SET institution_id = EXCLUDED.institution_id
      `;
      if (oldHolderId && oldHolderId !== target.id) {
        const [oldHolder] = await tx`
          SELECT candidate.canonical_name,
            EXISTS (
              SELECT 1 FROM institution_identifiers stable
              WHERE stable.institution_id = candidate.id AND stable.scheme IN ('ror', 'deqar')
            ) AS has_stable_identifier
          FROM institutions candidate WHERE candidate.id = ${oldHolderId} LIMIT 1
        `;
        if (oldHolder && !oldHolder.has_stable_identifier) {
          await tx`
            INSERT INTO institution_aliases (institution_id, alias, normalized_alias)
            VALUES (${target.id}, ${oldHolder.canonical_name}, ${normalizeText(oldHolder.canonical_name)})
            ON CONFLICT (institution_id, normalized_alias) DO NOTHING
          `;
        }
        const deleted = await tx`
          DELETE FROM institutions candidate
          WHERE candidate.id = ${oldHolderId}
            AND NOT EXISTS (SELECT 1 FROM institution_identifiers remaining WHERE remaining.institution_id = candidate.id)
            AND NOT EXISTS (SELECT 1 FROM source_records remaining WHERE remaining.institution_id = candidate.id)
            AND NOT EXISTS (SELECT 1 FROM programs remaining WHERE remaining.institution_id = candidate.id)
            AND NOT EXISTS (SELECT 1 FROM institution_merge_log audit WHERE audit.survivor_institution_id = candidate.id)
          RETURNING id
        `;
        if (deleted.length) {
          await tx`
            INSERT INTO institution_merge_log (survivor_institution_id, merged_institution_id, reason, evidence)
            VALUES (
              ${target.id}, ${oldHolderId}, 'exact_deqar_mur_ror_crosswalk',
              ${{ murCode, ...evidence, sourceName: oldHolder.canonical_name, survivorName: target.canonical_name }}
            )
            ON CONFLICT (survivor_institution_id, merged_institution_id) DO NOTHING
          `;
        }
        return { movedPrograms, identifierMoved: true, deleted: deleted.length };
      }
      return { movedPrograms, identifierMoved: false, deleted: 0 };
    });
    crosswalksApplied += 1;
    reassignedPrograms += metrics.movedPrograms;
    reassignedIdentifiers += metrics.identifierMoved ? 1 : 0;
    removedProvisionalInstitutions += metrics.deleted;
  }
  await sql`
    UPDATE institutions i SET identity_confidence = LEAST(i.identity_confidence, 0.6), updated_at = now()
    WHERE EXISTS (
      SELECT 1 FROM institution_identifiers identifier
      WHERE identifier.institution_id = i.id AND identifier.scheme = 'mur'
    )
      AND NOT EXISTS (
        SELECT 1 FROM institution_identifiers identifier
        WHERE identifier.institution_id = i.id AND identifier.scheme IN ('ror', 'deqar')
      )
  `;
  await sql`
    UPDATE institutions i SET operating_status = 'merged', identity_confidence = 0, updated_at = now()
    WHERE NOT EXISTS (SELECT 1 FROM institution_identifiers identifier WHERE identifier.institution_id = i.id)
      AND NOT EXISTS (SELECT 1 FROM source_records source WHERE source.institution_id = i.id)
      AND NOT EXISTS (SELECT 1 FROM programs program WHERE program.institution_id = i.id)
      AND EXISTS (SELECT 1 FROM institution_merge_log audit WHERE audit.survivor_institution_id = i.id)
  `;
  console.log(JSON.stringify({
    crosswalkRows: crosswalk.size,
    crosswalksApplied,
    reassignedIdentifiers,
    reassignedPrograms,
    removedProvisionalInstitutions,
  }));
} finally {
  await closeDatabase();
}
