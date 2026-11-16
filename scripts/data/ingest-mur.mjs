#!/usr/bin/env node

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import {
  beginIngestion,
  closeDatabase,
  completeIngestion,
  ensureRawDirectory,
  failIngestion,
  normalizeText,
  sql,
  stableUuid,
  upsertSourceDataset,
} from "./common.mjs";
import { dedupeMurCourseRows } from "./parsers.mjs";

const resourceId = "ad5a1516-ccd3-4eb8-a889-f584f04de578";
const academicYear = "2023/2024";
const parserVersion = "mur-courses-parser-1";
const endpoint = "https://dati-ustat.mur.gov.it/api/3/action/datastore_search";
const rawDirectory = await ensureRawDirectory("mur");
const cachePath = path.join(rawDirectory, `courses-${academicYear.replace("/", "-")}.json`);
const sourceId = await upsertSourceDataset({
  sourceKey: "mur-courses",
  name: "MUR USTAT course enrolments",
  canonicalUrl: `https://dati-ustat.mur.gov.it/dataset/iscritti/resource/${resourceId}`,
  license: "IODL-2.0",
  attribution: "MUR - Servizio Statistico",
  accessMethod: "targeted_ckan_api",
  countryScope: ["IT"],
  levelScope: ["bachelor", "master"],
  releaseId: academicYear,
  etag: "1765372570.24-6883232",
  lastModifiedAt: "2025-12-10T13:16:10.000Z",
  parserVersion,
});
const run = await beginIngestion(sourceId, academicYear, parserVersion);
if (run.skipped) {
  console.log(`MUR ${academicYear} already imported`);
  await closeDatabase();
  process.exit(0);
}

function tokenScore(left, right) {
  const stop = new Set(["universita", "university", "degli", "delle", "della", "studi", "studio", "di", "del", "of", "the"]);
  const a = new Set(normalizeText(left).split(" ").filter((token) => token && !stop.has(token)));
  const b = new Set(normalizeText(right).split(" ").filter((token) => token && !stop.has(token)));
  if (!a.size || !b.size) return 0;
  const overlap = [...a].filter((token) => b.has(token)).length;
  return overlap / Math.max(1, Math.min(a.size, b.size));
}

async function loadItalianCandidates() {
  const rows = await sql`
    SELECT i.id, i.canonical_name, i.city,
      COALESCE(array_agg(DISTINCT a.alias) FILTER (WHERE a.alias IS NOT NULL), '{}') AS aliases,
      COALESCE(array_agg(DISTINCT identifier.value) FILTER (WHERE identifier.scheme = 'mur'), '{}') AS mur_codes
    FROM institutions i
    LEFT JOIN institution_aliases a ON a.institution_id = i.id
    LEFT JOIN institution_identifiers identifier ON identifier.institution_id = i.id
    WHERE i.country_code = 'IT'
    GROUP BY i.id
  `;
  return rows;
}

function resolveInstitution(murName, murCode, candidates) {
  const exact = candidates.find((candidate) => candidate.mur_codes.includes(String(murCode)));
  if (exact) return { id: exact.id, confidence: 1, provisional: false };
  const ranked = candidates.map((candidate) => ({
    candidate,
    score: Math.max(tokenScore(murName, candidate.canonical_name), ...candidate.aliases.map((alias) => tokenScore(murName, alias))),
  })).sort((a, b) => b.score - a.score);
  if (ranked[0]?.score >= 0.72 && (!ranked[1] || ranked[0].score - ranked[1].score >= 0.12)) {
    return { id: ranked[0].candidate.id, confidence: Math.min(0.98, ranked[0].score), provisional: false };
  }
  return { id: null, confidence: ranked[0]?.score ?? 0, provisional: true };
}

async function fetchRows() {
  try {
    const cached = JSON.parse(await fs.readFile(cachePath, "utf8"));
    if (cached.academicYear === academicYear && Array.isArray(cached.records)) {
      return { records: cached.records, transferredBytes: cached.transferredBytes, fromCache: true };
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const fields = ["AteneoCOD", "AteneoNOME", "ClasseNUMERO", "CorsoNOME", "SedeP", "SedeC", "GruppoCODICE", "Isc"];
  const records = [];
  let offset = 0;
  let transferredBytes = 0;
  while (true) {
    const url = new URL(endpoint);
    url.searchParams.set("resource_id", resourceId);
    url.searchParams.set("limit", "1000");
    url.searchParams.set("offset", String(offset));
    url.searchParams.set("fields", fields.join(","));
    url.searchParams.set("filters", JSON.stringify({ AnnoA: academicYear }));
    const response = await fetch(url, { headers: { "user-agent": "ApplyJet-Ingestion/0.1" } });
    if (!response.ok) throw new Error(`MUR API returned ${response.status}`);
    const text = await response.text();
    transferredBytes += Buffer.byteLength(text);
    if (transferredBytes > 5 * 1024 * 1024) throw new Error("MUR targeted transfer exceeded the 5 MB safety cap");
    const payload = JSON.parse(text);
    const page = payload.result?.records ?? [];
    records.push(...page);
    offset += page.length;
    if (page.length === 0 || offset >= payload.result.total) break;
  }
  await fs.writeFile(cachePath, JSON.stringify({ academicYear, transferredBytes, records }), { mode: 0o600 });
  return { records, transferredBytes, fromCache: false };
}

try {
  const candidates = await loadItalianCandidates();
  const { records, transferredBytes, fromCache } = await fetchRows();
  const deduped = dedupeMurCourseRows(records);
  const institutions = new Map();
  for (const record of deduped.values()) {
    if (institutions.has(String(record.AteneoCOD))) continue;
    const resolution = resolveInstitution(record.AteneoNOME, record.AteneoCOD, candidates);
    const id = resolution.id ?? stableUuid("institution-mur", record.AteneoCOD);
    institutions.set(String(record.AteneoCOD), { ...resolution, id, name: record.AteneoNOME });
  }
  const provisional = [...institutions.values()].filter((item) => item.provisional);
  if (provisional.length) {
    await sql`
      INSERT INTO institutions ${sql(provisional.map((item) => ({
        id: item.id,
        canonical_name: item.name,
        normalized_name: normalizeText(item.name),
        country_code: "IT",
        city: null,
        institution_type: "education",
        operating_status: "unknown",
        completeness: 0.35,
        identity_confidence: Math.max(0.3, item.confidence),
        last_sourced_at: new Date(),
      })), "id", "canonical_name", "normalized_name", "country_code", "city", "institution_type", "operating_status", "completeness", "identity_confidence", "last_sourced_at")}
      ON CONFLICT (id) DO UPDATE SET canonical_name = EXCLUDED.canonical_name, last_sourced_at = EXCLUDED.last_sourced_at, updated_at = now()
    `;
  }
  await sql`
    INSERT INTO institution_identifiers ${sql([...institutions.entries()].map(([code, item]) => ({
      institution_id: item.id,
      scheme: "mur",
      value: code,
      source_dataset_id: sourceId,
    })), "institution_id", "scheme", "value", "source_dataset_id")}
    ON CONFLICT (scheme, value) DO UPDATE SET institution_id = EXCLUDED.institution_id, source_dataset_id = EXCLUDED.source_dataset_id
  `;

  const publishableByIdentity = new Map();
  for (const [sourceKey, record] of deduped.entries()) {
    if (!record.level || !record.CorsoNOME?.trim()) continue;
    const institution = institutions.get(String(record.AteneoCOD));
    const identityKey = [institution.id, normalizeText(record.CorsoNOME), record.level].join(":");
    const existing = publishableByIdentity.get(identityKey);
    const source = { key: sourceKey, raw: record };
    if (existing) {
      existing.sources.push(source);
      existing.enrolled += record.enrolled;
      for (const code of record.classCodes) {
        if (!existing.classCodes.includes(code)) existing.classCodes.push(code);
      }
    } else {
      publishableByIdentity.set(identityKey, {
        ...record,
        institution,
        identityKey,
        sources: [source],
        classCodes: [...record.classCodes],
      });
    }
  }
  const publishable = [...publishableByIdentity.values()];
  const skipped = [...deduped.entries()].filter(([, record]) => !record.level || !record.CorsoNOME?.trim());
  for (let index = 0; index < publishable.length; index += 250) {
    const batch = publishable.slice(index, index + 250).map((record) => {
      const { institution } = record;
      return {
        id: stableUuid("program-mur", record.identityKey),
        institution_id: institution.id,
        canonical_title: record.CorsoNOME.trim(),
        normalized_title: normalizeText(record.CorsoNOME),
        original_title: record.CorsoNOME.trim(),
        study_level: record.level,
        credential: record.classCodes.filter(Boolean).join(", ") || null,
        field_code: String(record.GruppoCODICE ?? "") || null,
        field_label: null,
        city: null,
        operating_status: "unknown",
        completeness: 0.45,
        freshness: 0.55,
        resolution_confidence: institution.confidence || 0.5,
        last_sourced_at: new Date(),
        last_verified_at: new Date("2025-12-10T13:16:10.000Z"),
        sources: record.sources,
      };
    });
    await sql.begin(async (tx) => {
      await tx`
        INSERT INTO programs ${tx(batch, "id", "institution_id", "canonical_title", "normalized_title", "original_title", "study_level", "credential", "field_code", "field_label", "city", "operating_status", "completeness", "freshness", "resolution_confidence", "last_sourced_at", "last_verified_at")}
        ON CONFLICT (id) DO UPDATE SET
          institution_id = EXCLUDED.institution_id,
          canonical_title = EXCLUDED.canonical_title,
          normalized_title = EXCLUDED.normalized_title,
          study_level = EXCLUDED.study_level,
          credential = EXCLUDED.credential,
          field_code = EXCLUDED.field_code,
          freshness = EXCLUDED.freshness,
          resolution_confidence = EXCLUDED.resolution_confidence,
          last_sourced_at = EXCLUDED.last_sourced_at,
          last_verified_at = EXCLUDED.last_verified_at,
          updated_at = now()
      `;
      await tx`
        INSERT INTO source_records ${tx(batch.flatMap((item) => item.sources.map((source) => ({
          source_dataset_id: sourceId,
          ingestion_run_id: run.id,
          source_record_key: source.key,
          record_kind: "program",
          raw_payload: source.raw,
          institution_id: item.institution_id,
          program_id: item.id,
          resolution_status: item.resolution_confidence >= 0.72 ? "resolved" : "provisional",
          resolution_confidence: item.resolution_confidence,
          retrieved_at: new Date(),
        }))), "source_dataset_id", "ingestion_run_id", "source_record_key", "record_kind", "raw_payload", "institution_id", "program_id", "resolution_status", "resolution_confidence", "retrieved_at")}
        ON CONFLICT (source_dataset_id, source_record_key, ingestion_run_id) DO UPDATE SET raw_payload = EXCLUDED.raw_payload, institution_id = EXCLUDED.institution_id, program_id = EXCLUDED.program_id
      `;
    });
  }
  for (let index = 0; index < skipped.length; index += 500) {
    const rows = skipped.slice(index, index + 500).map(([key, record]) => ({
      source_dataset_id: sourceId,
      ingestion_run_id: run.id,
      source_record_key: key,
      record_kind: "program_candidate",
      raw_payload: record,
      institution_id: institutions.get(String(record.AteneoCOD)).id,
      resolution_status: "staged_unknown_level",
      resolution_confidence: 0.4,
      retrieved_at: new Date(),
    }));
    await sql`
      INSERT INTO source_records ${sql(rows, "source_dataset_id", "ingestion_run_id", "source_record_key", "record_kind", "raw_payload", "institution_id", "resolution_status", "resolution_confidence", "retrieved_at")}
      ON CONFLICT (source_dataset_id, source_record_key, ingestion_run_id) DO UPDATE SET raw_payload = EXCLUDED.raw_payload
    `;
  }
  const fingerprint = crypto.createHash("sha256").update("AteneoCOD,AteneoNOME,ClasseNUMERO,CorsoNOME,SedeP,SedeC,GruppoCODICE,Isc").digest("hex");
  await completeIngestion(run.id, {
    transferredBytes,
    rawRecordCount: records.length,
    publishedRecordCount: publishable.length,
    schemaFingerprint: fingerprint,
  });
  await sql`UPDATE source_datasets SET actual_bytes = ${transferredBytes}, last_imported_at = now() WHERE id = ${sourceId}`;
  console.log(JSON.stringify({ rawRows: records.length, uniqueCandidates: deduped.size, publishedPrograms: publishable.length, stagedUnknownLevel: skipped.length, provisionalInstitutions: provisional.length, transferredBytes, fromCache }));
} catch (error) {
  await failIngestion(run.id, error);
  throw error;
} finally {
  await closeDatabase();
}
