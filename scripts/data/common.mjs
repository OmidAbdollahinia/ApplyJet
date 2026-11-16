import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import postgres from "postgres";

export const projectRoot = path.resolve(import.meta.dirname, "..", "..");
export const rawRoot = path.resolve(projectRoot, process.env.RAW_DATA_ROOT ?? "var/raw");
export const databaseUrl = process.env.DATABASE_URL
  ?? "postgresql://apply_jet:apply_jet_dev@127.0.0.1:54329/apply_jet";
export const sql = postgres(databaseUrl, { max: 4, onnotice: () => undefined });

export function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("en")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function stableUuid(namespace, value) {
  const hex = crypto.createHash("sha256").update(`${namespace}:${value}`).digest("hex").slice(0, 32).split("");
  hex[12] = "5";
  hex[16] = ["8", "9", "a", "b"][Number.parseInt(hex[16], 16) % 4];
  const joined = hex.join("");
  return `${joined.slice(0, 8)}-${joined.slice(8, 12)}-${joined.slice(12, 16)}-${joined.slice(16, 20)}-${joined.slice(20)}`;
}

export function deriveItalianStudyLevel(classCode) {
  const code = String(classCode ?? "").trim().toUpperCase();
  if (/^L-?\d/.test(code)) return "bachelor";
  if (/^LM(G)?[-/]?\d/.test(code) || /\/S$/.test(code)) return "master";
  return null;
}

export function mapRorRecord(record) {
  if (!record || record.status !== "active" || !Array.isArray(record.types) || !record.types.includes("education")) return null;
  const names = Array.isArray(record.names) ? record.names : [];
  const display = names.find((name) => name.types?.includes("ror_display"))
    ?? names.find((name) => name.types?.includes("label"))
    ?? names[0];
  const location = Array.isArray(record.locations) ? record.locations[0]?.geonames_details : null;
  if (!display?.value || !location?.country_code) return null;
  const aliases = [...new Set(names.map((name) => name?.value).filter(Boolean))];
  const website = Array.isArray(record.links) ? record.links.find((link) => link.type === "website")?.value ?? null : null;
  const populated = [aliases.length > 1, location.name, website, record.domains?.length, record.external_ids?.length].filter(Boolean).length;
  return {
    id: stableUuid("institution-ror", record.id),
    rorId: String(record.id).replace(/^https:\/\/ror\.org\//, ""),
    canonicalName: display.value,
    normalizedName: normalizeText(display.value),
    aliases,
    countryCode: location.country_code,
    city: location.name ?? null,
    website,
    domains: Array.isArray(record.domains) ? record.domains : [],
    institutionType: record.types.join(","),
    operatingStatus: record.status,
    completeness: Number((0.5 + populated * 0.1).toFixed(3)),
    identityConfidence: 1,
    raw: record,
  };
}

export async function ensureRawDirectory(sourceKey) {
  const directory = path.join(rawRoot, sourceKey);
  await fs.mkdir(directory, { recursive: true, mode: 0o700 });
  return directory;
}

export async function upsertSourceDataset(source) {
  const [row] = await sql`
    INSERT INTO source_datasets ${sql({
      source_key: source.sourceKey,
      name: source.name,
      canonical_url: source.canonicalUrl,
      license: source.license,
      attribution: source.attribution ?? null,
      access_method: source.accessMethod,
      country_scope: source.countryScope ?? [],
      level_scope: source.levelScope ?? [],
      expected_bytes: source.expectedBytes ?? null,
      release_id: source.releaseId ?? null,
      etag: source.etag ?? null,
      checksum: source.checksum ?? null,
      last_modified_at: source.lastModifiedAt ?? null,
      last_inspected_at: new Date(),
      parser_version: source.parserVersion,
      terms_status: source.termsStatus ?? "approved",
    })}
    ON CONFLICT (source_key) DO UPDATE SET
      name = EXCLUDED.name,
      canonical_url = EXCLUDED.canonical_url,
      license = EXCLUDED.license,
      attribution = EXCLUDED.attribution,
      access_method = EXCLUDED.access_method,
      country_scope = EXCLUDED.country_scope,
      level_scope = EXCLUDED.level_scope,
      expected_bytes = EXCLUDED.expected_bytes,
      release_id = EXCLUDED.release_id,
      etag = EXCLUDED.etag,
      checksum = EXCLUDED.checksum,
      last_modified_at = EXCLUDED.last_modified_at,
      last_inspected_at = EXCLUDED.last_inspected_at,
      parser_version = EXCLUDED.parser_version,
      terms_status = EXCLUDED.terms_status,
      updated_at = now()
    RETURNING id
  `;
  return row.id;
}

export async function beginIngestion(sourceDatasetId, releaseId, parserVersion) {
  const existing = await sql`
    SELECT id, status FROM ingestion_runs
    WHERE source_dataset_id = ${sourceDatasetId}
      AND release_id = ${releaseId}
      AND parser_version = ${parserVersion}
  `;
  if (existing[0]?.status === "completed") return { id: existing[0].id, skipped: true };
  if (existing[0]) {
    await sql.begin(async (tx) => {
      const linkedPrograms = await tx`
        SELECT DISTINCT program_id
        FROM source_records
        WHERE ingestion_run_id = ${existing[0].id} AND program_id IS NOT NULL
      `;
      await tx`
        DELETE FROM source_records
        WHERE ingestion_run_id = ${existing[0].id}
      `;
      if (linkedPrograms.length) {
        await tx`
          DELETE FROM programs p
          WHERE p.id = ANY(${linkedPrograms.map((row) => row.program_id)})
            AND NOT EXISTS (SELECT 1 FROM source_records remaining WHERE remaining.program_id = p.id)
        `;
      }
      await tx`
        DELETE FROM programs p
        WHERE NOT EXISTS (SELECT 1 FROM source_records remaining WHERE remaining.program_id = p.id)
      `;
      await tx`
        UPDATE ingestion_runs SET status = 'running', error_summary = NULL, completed_at = NULL, started_at = now()
        WHERE id = ${existing[0].id}
      `;
    });
    return { id: existing[0].id, skipped: false };
  }
  const [created] = await sql`
    INSERT INTO ingestion_runs (source_dataset_id, release_id, status, parser_version)
    VALUES (${sourceDatasetId}, ${releaseId}, 'running', ${parserVersion})
    RETURNING id
  `;
  return { id: created.id, skipped: false };
}

export async function completeIngestion(runId, metrics) {
  await sql`
    UPDATE ingestion_runs SET
      status = 'completed',
      transferred_bytes = ${metrics.transferredBytes ?? 0},
      raw_record_count = ${metrics.rawRecordCount ?? 0},
      published_record_count = ${metrics.publishedRecordCount ?? 0},
      schema_fingerprint = ${metrics.schemaFingerprint ?? null},
      completed_at = now()
    WHERE id = ${runId}
  `;
}

export async function failIngestion(runId, error) {
  await sql`
    UPDATE ingestion_runs SET status = 'failed', error_summary = ${String(error).slice(0, 4000)}, completed_at = now()
    WHERE id = ${runId}
  `;
}

export async function closeDatabase() {
  await sql.end();
}
