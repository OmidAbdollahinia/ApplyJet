#!/usr/bin/env node

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { parse } from "csv-parse/sync";
import {
  beginIngestion,
  closeDatabase,
  completeIngestion,
  failIngestion,
  normalizeText,
  sql,
  stableUuid,
  upsertSourceDataset,
} from "./common.mjs";
import { deqarCountryCode, groupDeqarInstitutionRows } from "./parsers.mjs";

const parserVersion = "deqar-institutions-parser-2";
const releaseId = "2026-08-31T12:00:47Z";
const fileArg = process.argv.find((arg) => arg.startsWith("--file="));
const csvPath = fileArg ? path.resolve(fileArg.slice("--file=".length)) : null;

if (!csvPath) {
  console.error("Usage: node scripts/data/ingest-deqar.mjs --file=/absolute/path/to/deqar-institutions.csv");
  process.exit(1);
}

const sourceId = await upsertSourceDataset({
  sourceKey: "deqar-institutions",
  name: "Database of External Quality Assurance Results - institutions",
  canonicalUrl: "https://www.eqar.eu/qa-results/download-data-sets/",
  license: "PDDL-1.0",
  attribution: "DEQAR / EQAR",
  accessMethod: "daily_csv",
  countryScope: ["Europe", "international"],
  levelScope: [],
  expectedBytes: 2_931_558,
  releaseId,
  etag: "6a956cef-2cbb66",
  lastModifiedAt: "2026-08-31T12:00:47.000Z",
  parserVersion,
});
const run = await beginIngestion(sourceId, releaseId, parserVersion);
if (run.skipped) {
  console.log("DEQAR institutions release already imported");
  await closeDatabase();
  process.exit(0);
}

function identityKeys(name, countryCode, city) {
  return [
    `${normalizeText(name)}|${countryCode}|${normalizeText(city)}`,
    `${normalizeText(name)}|${countryCode}|`,
  ];
}

try {
  const file = await fs.readFile(csvPath);
  const checksum = crypto.createHash("sha256").update(file).digest("hex");
  const parsedRows = parse(file, { columns: true, bom: true, skip_empty_lines: true, relax_quotes: true });
  const rows = groupDeqarInstitutionRows(parsedRows);
  const existing = await sql`
    SELECT i.id, i.canonical_name, i.country_code, i.city, i.identity_confidence,
      ror_identifier.value AS ror_id,
      deqar_identifier.value AS deqar_id,
      COALESCE(array_agg(alias.alias) FILTER (WHERE alias.alias IS NOT NULL), '{}') AS aliases
    FROM institutions i
    LEFT JOIN institution_identifiers ror_identifier ON ror_identifier.institution_id = i.id AND ror_identifier.scheme = 'ror'
    LEFT JOIN institution_identifiers deqar_identifier ON deqar_identifier.institution_id = i.id AND deqar_identifier.scheme = 'deqar'
    LEFT JOIN institution_aliases alias ON alias.institution_id = i.id
    GROUP BY i.id, ror_identifier.value, deqar_identifier.value
  `;
  const byRor = new Map();
  const byDeqar = new Map();
  const byName = new Map();
  for (const institution of existing) {
    if (institution.ror_id) byRor.set(institution.ror_id, institution.id);
    if (institution.deqar_id) byDeqar.set(institution.deqar_id, {
      id: institution.id,
      confidence: Number(institution.identity_confidence),
    });
    for (const name of [institution.canonical_name, ...institution.aliases]) {
      for (const key of identityKeys(name, institution.country_code, institution.city)) {
        if (!byName.has(key)) byName.set(key, {
          id: institution.id,
          confidence: Number(institution.identity_confidence),
        });
      }
    }
  }

  const normalized = [];
  const newInstitutions = new Map();
  let exactRorMatches = 0;
  let nameMatches = 0;
  let provisionalMatches = 0;
  let skippedCountries = 0;
  for (const row of rows) {
    const countryCode = deqarCountryCode(row.country);
    const canonicalName = row.name_primary?.trim() || row.name_official?.trim();
    if (!countryCode || !canonicalName || !row.deqar_id) {
      if (!countryCode) skippedCountries += 1;
      continue;
    }
    const rorId = row.identifiers_all?.match(/ROR:https:\/\/ror\.org\/([a-z0-9]+)/i)?.[1] ?? null;
    const deqarMatch = byDeqar.get(row.deqar_id);
    let institutionId = deqarMatch?.id ?? (rorId ? byRor.get(rorId) : null);
    let resolutionStatus = "resolved";
    let resolutionConfidence = deqarMatch?.confidence ?? 1;
    if (deqarMatch) {
      resolutionStatus = resolutionConfidence >= 0.75 ? "resolved" : "provisional";
      if (rorId && byRor.get(rorId) === institutionId) resolutionConfidence = 1;
      exactRorMatches += resolutionConfidence === 1 ? 1 : 0;
    } else if (institutionId) {
      exactRorMatches += 1;
    } else {
      let nameMatch;
      for (const name of [row.name_primary, row.name_official].filter(Boolean)) {
        nameMatch = identityKeys(name, countryCode, row.city).map((key) => byName.get(key)).find(Boolean);
        if (nameMatch) break;
      }
      if (nameMatch) {
        institutionId = nameMatch.id;
        nameMatches += 1;
        resolutionConfidence = Math.min(0.86, nameMatch.confidence);
        resolutionStatus = resolutionConfidence >= 0.75 ? "resolved" : "provisional";
      } else {
        institutionId = stableUuid("institution-deqar", row.deqar_id);
        resolutionStatus = "provisional";
        resolutionConfidence = 0.68;
        provisionalMatches += 1;
        newInstitutions.set(institutionId, {
          id: institutionId,
          canonical_name: canonicalName,
          normalized_name: normalizeText(canonicalName),
          country_code: countryCode,
          city: row.city?.trim() || null,
          website: row.website_link?.trim() || null,
          institution_type: "education",
          operating_status: row.closure_date ? "inactive" : "unknown",
          completeness: 0.55,
          identity_confidence: resolutionConfidence,
          last_sourced_at: new Date(),
          last_verified_at: new Date("2026-08-31T12:00:47.000Z"),
        });
        for (const key of identityKeys(canonicalName, countryCode, row.city)) {
          byName.set(key, { id: institutionId, confidence: resolutionConfidence });
        }
      }
    }
    normalized.push({ row, institutionId, resolutionStatus, resolutionConfidence, countryCode });
  }

  const staged = rows.filter((row) => {
    const countryCode = deqarCountryCode(row.country);
    return !countryCode || !(row.name_primary?.trim() || row.name_official?.trim()) || !row.deqar_id;
  });
  for (let index = 0; index < staged.length; index += 250) {
    const batch = staged.slice(index, index + 250).map((row, offset) => ({
      source_dataset_id: sourceId,
      ingestion_run_id: run.id,
      source_record_key: row.deqar_id || `missing-id-${index + offset}`,
      record_kind: "institution_candidate",
      raw_payload: row.sourceRows,
      resolution_status: deqarCountryCode(row.country) ? "staged_missing_name" : "staged_missing_geography",
      resolution_confidence: 0,
      retrieved_at: new Date(),
    }));
    await sql`
      INSERT INTO source_records ${sql(batch, "source_dataset_id", "ingestion_run_id", "source_record_key", "record_kind", "raw_payload", "resolution_status", "resolution_confidence", "retrieved_at")}
      ON CONFLICT (source_dataset_id, source_record_key, ingestion_run_id) DO UPDATE SET raw_payload = EXCLUDED.raw_payload, resolution_status = EXCLUDED.resolution_status
    `;
  }

  const created = [...newInstitutions.values()];
  for (let index = 0; index < created.length; index += 250) {
    const batch = created.slice(index, index + 250);
    await sql`
      INSERT INTO institutions ${sql(batch, "id", "canonical_name", "normalized_name", "country_code", "city", "website", "institution_type", "operating_status", "completeness", "identity_confidence", "last_sourced_at", "last_verified_at")}
      ON CONFLICT (id) DO UPDATE SET
        canonical_name = EXCLUDED.canonical_name,
        website = COALESCE(institutions.website, EXCLUDED.website),
        last_sourced_at = EXCLUDED.last_sourced_at,
        last_verified_at = EXCLUDED.last_verified_at,
        updated_at = now()
    `;
  }

  for (let index = 0; index < normalized.length; index += 250) {
    const batch = normalized.slice(index, index + 250);
    const aliases = [...new Map(batch.flatMap((item) => [item.row.name_primary, item.row.name_official]
      .filter(Boolean)
      .map((alias) => ({
        institution_id: item.institutionId,
        alias: alias.trim(),
        normalized_alias: normalizeText(alias),
        language_code: null,
      })))
      .map((item) => [`${item.institution_id}:${item.normalized_alias}`, item])).values()];
    await sql.begin(async (tx) => {
      if (aliases.length) {
        await tx`
          INSERT INTO institution_aliases ${tx(aliases, "institution_id", "alias", "normalized_alias", "language_code")}
          ON CONFLICT (institution_id, normalized_alias) DO UPDATE SET alias = EXCLUDED.alias
        `;
      }
      await tx`
        INSERT INTO institution_identifiers ${tx(batch.map((item) => ({
          institution_id: item.institutionId,
          scheme: "deqar",
          value: item.row.deqar_id,
          source_dataset_id: sourceId,
        })), "institution_id", "scheme", "value", "source_dataset_id")}
        ON CONFLICT (scheme, value) DO UPDATE SET institution_id = EXCLUDED.institution_id, source_dataset_id = EXCLUDED.source_dataset_id
      `;
      await tx`
        INSERT INTO source_records ${tx(batch.map((item) => ({
          source_dataset_id: sourceId,
          ingestion_run_id: run.id,
          source_record_key: item.row.deqar_id,
          record_kind: "institution_accreditation",
          raw_payload: item.row.sourceRows,
          institution_id: item.institutionId,
          resolution_status: item.resolutionStatus,
          resolution_confidence: item.resolutionConfidence,
          retrieved_at: new Date(),
        })), "source_dataset_id", "ingestion_run_id", "source_record_key", "record_kind", "raw_payload", "institution_id", "resolution_status", "resolution_confidence", "retrieved_at")}
        ON CONFLICT (source_dataset_id, source_record_key, ingestion_run_id) DO UPDATE SET
          raw_payload = EXCLUDED.raw_payload,
          institution_id = EXCLUDED.institution_id,
          resolution_status = EXCLUDED.resolution_status,
          resolution_confidence = EXCLUDED.resolution_confidence
      `;
    });
  }

  const fingerprint = crypto.createHash("sha256").update(Object.keys(parsedRows[0] ?? {}).join(",")).digest("hex");
  await completeIngestion(run.id, {
    transferredBytes: file.byteLength,
    rawRecordCount: parsedRows.length,
    publishedRecordCount: normalized.length,
    schemaFingerprint: fingerprint,
  });
  await sql`
    UPDATE source_datasets SET
      actual_bytes = ${file.byteLength},
      checksum = ${`sha256:${checksum}`},
      last_imported_at = now()
    WHERE id = ${sourceId}
  `;
  console.log(JSON.stringify({
    rawRows: parsedRows.length,
    uniqueInstitutions: rows.length,
    importedRows: normalized.length,
    exactRorMatches,
    nameMatches,
    provisionalInstitutions: provisionalMatches,
    skippedCountries,
    stagedRecords: staged.length,
    bytes: file.byteLength,
  }));
} catch (error) {
  await failIngestion(run.id, error);
  throw error;
} finally {
  await closeDatabase();
}
