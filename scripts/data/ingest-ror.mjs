#!/usr/bin/env node

import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { parser } from "stream-json";
import { streamArray } from "stream-json/streamers/stream-array.js";
import {
  beginIngestion,
  closeDatabase,
  completeIngestion,
  failIngestion,
  mapRorRecord,
  normalizeText,
  sql,
  upsertSourceDataset,
} from "./common.mjs";

const parserVersion = "ror-v2.12-parser-1";
const fileArg = process.argv.find((arg) => arg.startsWith("--file="));
const zipPath = fileArg ? path.resolve(fileArg.slice("--file=".length)) : null;

if (!zipPath || !fs.existsSync(zipPath)) {
  console.error("Usage: node scripts/data/ingest-ror.mjs --file=/absolute/path/to/ror-data.zip");
  process.exit(1);
}

const sourceId = await upsertSourceDataset({
  sourceKey: "ror",
  name: "Research Organization Registry",
  canonicalUrl: "https://doi.org/10.5281/zenodo.6347574",
  license: "CC0-1.0",
  attribution: "Research Organization Registry (ROR)",
  accessMethod: "bulk_zip",
  countryScope: ["global"],
  levelScope: [],
  expectedBytes: 36_200_000,
  releaseId: "v2.12-2026-08-25",
  checksum: "md5:ce8807691455d4ada3216c31408e9e1a",
  lastModifiedAt: "2026-08-25T00:00:00.000Z",
  parserVersion,
});
const run = await beginIngestion(sourceId, "v2.12-2026-08-25", parserVersion);
if (run.skipped) {
  console.log("ROR v2.12 already imported");
  await closeDatabase();
  process.exit(0);
}

async function writeBatch(batch) {
  if (batch.length === 0) return;
  await sql.begin(async (tx) => {
    await tx`
      INSERT INTO institutions ${tx(batch.map((item) => ({
        id: item.id,
        canonical_name: item.canonicalName,
        normalized_name: item.normalizedName,
        country_code: item.countryCode,
        city: item.city,
        website: item.website,
        domains: item.domains,
        institution_type: item.institutionType,
        operating_status: item.operatingStatus,
        completeness: item.completeness,
        identity_confidence: item.identityConfidence,
        last_sourced_at: new Date(),
        last_verified_at: new Date("2026-08-25T00:00:00.000Z"),
      })), "id", "canonical_name", "normalized_name", "country_code", "city", "website", "domains", "institution_type", "operating_status", "completeness", "identity_confidence", "last_sourced_at", "last_verified_at")}
      ON CONFLICT (id) DO UPDATE SET
        canonical_name = EXCLUDED.canonical_name,
        normalized_name = EXCLUDED.normalized_name,
        country_code = EXCLUDED.country_code,
        city = EXCLUDED.city,
        website = EXCLUDED.website,
        domains = EXCLUDED.domains,
        institution_type = EXCLUDED.institution_type,
        operating_status = EXCLUDED.operating_status,
        completeness = EXCLUDED.completeness,
        identity_confidence = EXCLUDED.identity_confidence,
        last_sourced_at = EXCLUDED.last_sourced_at,
        last_verified_at = EXCLUDED.last_verified_at,
        updated_at = now()
    `;
    const aliases = batch.flatMap((item) => item.aliases.map((alias) => ({
      institution_id: item.id,
      alias,
      normalized_alias: normalizeText(alias),
      language_code: null,
    }))).filter((item) => item.normalized_alias);
    const uniqueAliases = [...new Map(
      aliases.map((item) => [`${item.institution_id}:${item.normalized_alias}`, item]),
    ).values()];
    if (uniqueAliases.length) {
      await tx`
        INSERT INTO institution_aliases ${tx(uniqueAliases, "institution_id", "alias", "normalized_alias", "language_code")}
        ON CONFLICT (institution_id, normalized_alias) DO UPDATE SET alias = EXCLUDED.alias
      `;
    }
    await tx`
      INSERT INTO institution_identifiers ${tx(batch.map((item) => ({
        institution_id: item.id,
        scheme: "ror",
        value: item.rorId,
        source_dataset_id: sourceId,
      })), "institution_id", "scheme", "value", "source_dataset_id")}
      ON CONFLICT (scheme, value) DO UPDATE SET institution_id = EXCLUDED.institution_id, source_dataset_id = EXCLUDED.source_dataset_id
    `;
    await tx`
      INSERT INTO source_records ${tx(batch.map((item) => ({
        source_dataset_id: sourceId,
        ingestion_run_id: run.id,
        source_record_key: item.rorId,
        record_kind: "institution",
        raw_payload: item.raw,
        institution_id: item.id,
        resolution_status: "resolved",
        resolution_confidence: 1,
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

let rawRecordCount = 0;
let publishedRecordCount = 0;
let batch = [];
try {
  const entries = execFileSync("/usr/bin/unzip", ["-Z1", zipPath], { encoding: "utf8" }).trim().split("\n");
  const jsonEntry = entries.find((entry) => entry.endsWith(".json") && !entry.includes("schema"));
  if (!jsonEntry) throw new Error("ROR archive does not contain a data JSON file");
  const unzip = spawn("/usr/bin/unzip", ["-p", zipPath, jsonEntry], { stdio: ["ignore", "pipe", "inherit"] });
  const pipeline = unzip.stdout.pipe(parser.asStream()).pipe(streamArray.asStream());
  for await (const { value } of pipeline) {
    rawRecordCount += 1;
    const mapped = mapRorRecord(value);
    if (!mapped) continue;
    batch.push(mapped);
    if (batch.length >= 150) {
      await writeBatch(batch);
      publishedRecordCount += batch.length;
      batch = [];
      if (publishedRecordCount % 3000 === 0) console.log(`Imported ${publishedRecordCount} educational institutions`);
    }
  }
  await writeBatch(batch);
  publishedRecordCount += batch.length;
  const stat = await fsp.stat(zipPath);
  await completeIngestion(run.id, {
    transferredBytes: stat.size,
    rawRecordCount,
    publishedRecordCount,
    schemaFingerprint: "ror-schema-v2",
  });
  await sql`UPDATE source_datasets SET actual_bytes = ${stat.size}, last_imported_at = now() WHERE id = ${sourceId}`;
  console.log(JSON.stringify({ rawRecordCount, publishedRecordCount, bytes: stat.size }));
} catch (error) {
  await failIngestion(run.id, error);
  throw error;
} finally {
  await closeDatabase();
}
