import "server-only";

import { normalizeCatalogText, type InstitutionSearch, type ProgramSearch } from "./repository";
import {
  sourceBackedCatalogDataMode,
  type CursorPage,
  type Institution,
  type Program,
  type SourceAuthority,
  type SourceEvidence,
  type StudyLevel,
} from "./types";
import { database } from "@/lib/server/database";

type DatabaseRow = Record<string, unknown>;

const readCursor = (cursor?: string | null) => {
  if (!cursor?.startsWith("ajdb:")) return 0;
  const offset = Number.parseInt(cursor.slice(5), 10);
  return Number.isFinite(offset) && offset >= 0 ? offset : 0;
};

const dateString = (value: unknown) => value instanceof Date ? value.toISOString() : new Date(String(value)).toISOString();

const authorityFor = (sourceKey: string): SourceAuthority => {
  if (sourceKey.startsWith("mur")) return "official";
  if (sourceKey.startsWith("deqar") || sourceKey === "ror") return "registry";
  return "research";
};

const countryNames = (countryCode: string) => ({
  en: new Intl.DisplayNames(["en"], { type: "region" }).of(countryCode) ?? countryCode,
  fa: new Intl.DisplayNames(["fa"], { type: "region" }).of(countryCode) ?? countryCode,
});

const institutionType = (value: unknown): Institution["institutionType"] => {
  const normalized = String(value ?? "").toLowerCase();
  if (normalized.includes("applied")) return "university_of_applied_sciences";
  if (normalized.includes("university")) return "university";
  return "institute";
};

const institutionStatus = (value: unknown): Institution["status"] => {
  if (value === "active" || value === "inactive") return value;
  return "unknown";
};

const programStatus = (value: unknown): Program["status"] => {
  if (value === "inactive") return "potentially_inactive";
  if (value === "active") return "active";
  return "unknown";
};

async function sourceEvidence(kind: "institution" | "program", ids: string[]) {
  if (!ids.length) return new Map<string, SourceEvidence[]>();
  const column = kind === "institution" ? database`sr.institution_id` : database`sr.program_id`;
  const rows = await database`
    SELECT ${column} AS entity_id, sd.source_key, sd.name, sd.canonical_url,
      max(sr.retrieved_at) AS retrieved_at,
      max(COALESCE(i.last_verified_at, p.last_verified_at)) AS last_verified_at
    FROM source_records sr
    JOIN source_datasets sd ON sd.id = sr.source_dataset_id
    LEFT JOIN institutions i ON i.id = sr.institution_id
    LEFT JOIN programs p ON p.id = sr.program_id
    WHERE ${column} = ANY(${ids})
    GROUP BY ${column}, sd.source_key, sd.name, sd.canonical_url
    ORDER BY ${column}, sd.source_key
  `;
  const result = new Map<string, SourceEvidence[]>();
  for (const row of rows) {
    const entityId = String(row.entity_id);
    const evidence: SourceEvidence = {
      sourceName: String(row.name),
      sourceUrl: String(row.canonical_url),
      retrievedAt: dateString(row.retrieved_at),
      lastVerifiedAt: row.last_verified_at ? dateString(row.last_verified_at) : undefined,
      authority: authorityFor(String(row.source_key)),
      dataMode: sourceBackedCatalogDataMode,
    };
    result.set(entityId, [...(result.get(entityId) ?? []), evidence]);
  }
  return result;
}

async function hydrateInstitutions(rows: DatabaseRow[]): Promise<Institution[]> {
  const ids = rows.map((row) => String(row.id));
  if (!ids.length) return [];
  const [aliases, identifiers, evidence] = await Promise.all([
    database`SELECT institution_id, alias FROM institution_aliases WHERE institution_id = ANY(${ids}) ORDER BY alias`,
    database`SELECT institution_id, scheme, value FROM institution_identifiers WHERE institution_id = ANY(${ids})`,
    sourceEvidence("institution", ids),
  ]);
  const aliasesById = new Map<string, string[]>();
  for (const row of aliases) {
    const id = String(row.institution_id);
    aliasesById.set(id, [...(aliasesById.get(id) ?? []), String(row.alias)]);
  }
  const identifiersById = new Map<string, Institution["externalIds"]>();
  for (const row of identifiers) {
    const id = String(row.institution_id);
    const current = identifiersById.get(id) ?? {};
    const scheme = String(row.scheme);
    if (scheme === "ror" || scheme === "deqar") current[scheme] = String(row.value);
    else if (scheme === "mur") current.national = String(row.value);
    identifiersById.set(id, current);
  }
  return rows.map((row) => {
    const id = String(row.id);
    const countryCode = String(row.country_code);
    return {
      id,
      canonicalName: String(row.canonical_name),
      normalizedName: String(row.normalized_name),
      aliases: aliasesById.get(id) ?? [],
      countryCode,
      country: countryNames(countryCode),
      city: String(row.city ?? ""),
      website: row.website ? String(row.website) : undefined,
      domains: Array.isArray(row.domains) ? row.domains.map(String) : [],
      externalIds: identifiersById.get(id) ?? {},
      institutionType: institutionType(row.institution_type),
      status: institutionStatus(row.operating_status),
      completeness: Number(row.completeness),
      identityConfidence: Number(row.identity_confidence),
      sources: evidence.get(id) ?? [],
      dataMode: sourceBackedCatalogDataMode,
      programCount: row.program_count == null ? undefined : Number(row.program_count),
    };
  });
}

async function hydratePrograms(rows: DatabaseRow[]): Promise<Program[]> {
  const ids = rows.map((row) => String(row.id));
  if (!ids.length) return [];
  const [requirements, evidence] = await Promise.all([
    database`
      SELECT requirement.*, source_record.retrieved_at,
        source_dataset.source_key, source_dataset.name AS source_name,
        source_dataset.canonical_url AS source_url
      FROM program_requirements requirement
      LEFT JOIN source_records source_record ON source_record.id = requirement.source_record_id
      LEFT JOIN source_datasets source_dataset ON source_dataset.id = source_record.source_dataset_id
      WHERE requirement.program_id = ANY(${ids})
      ORDER BY requirement.created_at
    `,
    sourceEvidence("program", ids),
  ]);
  const requirementsByProgram = new Map<string, Program["requirements"]>();
  for (const row of requirements) {
    const programId = String(row.program_id);
    const current = requirementsByProgram.get(programId) ?? [];
    const operator = ["gte", "includes", "required"].includes(String(row.operator))
      ? String(row.operator) as "gte" | "includes" | "required"
      : undefined;
    current.push({
      id: String(row.id),
      type: String(row.requirement_type) as Program["requirements"][number]["type"],
      label: { en: String(row.label), fa: String(row.label) },
      hard: Boolean(row.is_hard),
      operator,
      value: row.value == null ? undefined : row.value as number | string | string[],
      scale: row.scale == null ? undefined : Number(row.scale),
      unit: row.unit == null ? undefined : String(row.unit),
      applicableTo: ["all", "international", "domestic"].includes(String(row.applicable_to))
        ? String(row.applicable_to) as "all" | "international" | "domestic"
        : "all",
      evidenceStrength: Number(row.evidence_strength),
      source: {
        sourceName: String(row.source_name ?? "Source not linked"),
        sourceUrl: String(row.source_url ?? ""),
        retrievedAt: row.retrieved_at ? dateString(row.retrieved_at) : dateString(row.created_at),
        lastVerifiedAt: row.last_verified_at ? dateString(row.last_verified_at) : undefined,
        authority: authorityFor(String(row.source_key ?? "")),
        dataMode: sourceBackedCatalogDataMode,
      },
      dataMode: sourceBackedCatalogDataMode,
    });
    requirementsByProgram.set(programId, current);
  }
  return rows.map((row) => {
    const id = String(row.id);
    const fieldLabel = row.field_label ? String(row.field_label) : "Not available";
    return {
      id,
      institutionId: String(row.institution_id),
      canonicalTitle: String(row.canonical_title),
      normalizedTitle: String(row.normalized_title),
      originalTitle: row.original_title ? String(row.original_title) : undefined,
      studyLevel: String(row.study_level) as StudyLevel,
      credential: String(row.credential ?? "Not available"),
      fieldCode: row.field_code ? String(row.field_code) : undefined,
      field: { en: fieldLabel, fa: row.field_label ? fieldLabel : "ناموجود" },
      city: String(row.city ?? ""),
      deliveryMode: (row.delivery_mode || "unknown") as Program["deliveryMode"],
      languages: Array.isArray(row.languages) ? row.languages.map(String) : [],
      durationMonths: row.duration_months == null ? undefined : Number(row.duration_months),
      credits: row.credits == null ? undefined : Number(row.credits),
      tuitionAnnualEur: row.tuition_annual_eur == null ? undefined : Number(row.tuition_annual_eur),
      officialUrl: row.official_url ? String(row.official_url) : undefined,
      status: programStatus(row.operating_status),
      completeness: Number(row.completeness),
      freshness: Number(row.freshness),
      resolutionConfidence: Number(row.resolution_confidence),
      requirements: requirementsByProgram.get(id) ?? [],
      sources: evidence.get(id) ?? [],
      dataMode: sourceBackedCatalogDataMode,
      institutionName: row.institution_name ? String(row.institution_name) : undefined,
      institutionCountryCode: row.institution_country_code ? String(row.institution_country_code) : undefined,
    };
  });
}

export async function searchInstitutionsDatabase(input: InstitutionSearch = {}): Promise<CursorPage<Institution>> {
  const query = normalizeCatalogText(input.query?.trim() ?? "");
  const countryCode = input.countryCode?.toUpperCase() ?? "";
  const limit = Math.min(Math.max(input.limit ?? 20, 1), 50);
  const offset = readCursor(input.cursor);
  const queryFilter = query ? database`(
    i.normalized_name = ${query}
    OR i.normalized_name LIKE ${`${query}%`}
    OR i.normalized_name % ${query}
    OR EXISTS (
      SELECT 1 FROM institution_aliases alias
      WHERE alias.institution_id = i.id
        AND (alias.normalized_alias = ${query} OR alias.normalized_alias LIKE ${`${query}%`} OR alias.normalized_alias % ${query})
    )
  )` : database`TRUE`;
  const countryFilter = countryCode ? database`i.country_code = ${countryCode}` : database`TRUE`;
  const [rows, countRows] = await Promise.all([
    database`
      SELECT i.*,
        (SELECT count(*)::integer FROM programs program_count WHERE program_count.institution_id = i.id) AS program_count,
        CASE
          WHEN ${query} = '' THEN 0
          WHEN i.normalized_name = ${query} THEN 4
          WHEN i.normalized_name LIKE ${`${query}%`} THEN 3
          ELSE similarity(i.normalized_name, ${query})
        END AS search_score
      FROM institutions i
      WHERE i.operating_status <> 'merged' AND ${queryFilter} AND ${countryFilter}
      ORDER BY search_score DESC, i.canonical_name, i.id
      LIMIT ${limit} OFFSET ${offset}
    `,
    database`SELECT count(*)::integer AS total FROM institutions i WHERE i.operating_status <> 'merged' AND ${queryFilter} AND ${countryFilter}`,
  ]);
  const items = await hydrateInstitutions(rows);
  const total = Number(countRows[0]?.total ?? 0);
  return {
    items,
    nextCursor: offset + items.length < total ? `ajdb:${offset + items.length}` : null,
    total,
    dataMode: sourceBackedCatalogDataMode,
  };
}

export async function searchProgramsDatabase(input: ProgramSearch = {}): Promise<CursorPage<Program>> {
  const query = normalizeCatalogText(input.query?.trim() ?? "");
  const countryCode = input.countryCode?.toUpperCase() ?? "";
  const institutionId = input.institutionId ?? "";
  const level = input.studyLevel ?? "";
  const limit = Math.min(Math.max(input.limit ?? 20, 1), 50);
  const offset = readCursor(input.cursor);
  const queryFilter = query ? database`(
    p.normalized_title = ${query}
    OR p.normalized_title LIKE ${`${query}%`}
    OR p.normalized_title % ${query}
    OR i.normalized_name LIKE ${`%${query}%`}
  )` : database`TRUE`;
  const countryFilter = countryCode ? database`i.country_code = ${countryCode}` : database`TRUE`;
  const institutionFilter = institutionId ? database`p.institution_id = ${institutionId}` : database`TRUE`;
  const levelFilter = level ? database`p.study_level = ${level}` : database`TRUE`;
  const [rows, countRows] = await Promise.all([
    database`
      SELECT p.*, i.canonical_name AS institution_name, i.country_code AS institution_country_code,
        CASE
          WHEN ${query} = '' THEN 0
          WHEN p.normalized_title = ${query} THEN 4
          WHEN p.normalized_title LIKE ${`${query}%`} THEN 3
          ELSE similarity(p.normalized_title, ${query})
        END AS search_score
      FROM programs p
      JOIN institutions i ON i.id = p.institution_id
      WHERE ${queryFilter} AND ${countryFilter} AND ${institutionFilter} AND ${levelFilter}
      ORDER BY search_score DESC, p.canonical_title, p.id
      LIMIT ${limit} OFFSET ${offset}
    `,
    database`
      SELECT count(*)::integer AS total
      FROM programs p JOIN institutions i ON i.id = p.institution_id
      WHERE ${queryFilter} AND ${countryFilter} AND ${institutionFilter} AND ${levelFilter}
    `,
  ]);
  const items = await hydratePrograms(rows);
  const total = Number(countRows[0]?.total ?? 0);
  return {
    items,
    nextCursor: offset + items.length < total ? `ajdb:${offset + items.length}` : null,
    total,
    dataMode: sourceBackedCatalogDataMode,
  };
}

export async function getInstitutionDatabase(id: string) {
  const rows = await database`SELECT * FROM institutions WHERE id = ${id} AND operating_status <> 'merged' LIMIT 1`;
  return (await hydrateInstitutions(rows))[0] ?? null;
}

export async function getProgramDatabase(id: string) {
  const rows = await database`
    SELECT p.*, i.canonical_name AS institution_name, i.country_code AS institution_country_code
    FROM programs p JOIN institutions i ON i.id = p.institution_id
    WHERE p.id = ${id} LIMIT 1
  `;
  return (await hydratePrograms(rows))[0] ?? null;
}

export async function getProgramsByInstitutionDatabase(institutionId: string) {
  const rows = await database`
    SELECT p.*, i.canonical_name AS institution_name, i.country_code AS institution_country_code
    FROM programs p JOIN institutions i ON i.id = p.institution_id
    WHERE p.institution_id = ${institutionId}
    ORDER BY p.canonical_title, p.study_level, p.id
  `;
  return hydratePrograms(rows);
}

export async function getInstitutionsByIdsDatabase(ids: string[]) {
  if (!ids.length) return [];
  const rows = await database`SELECT * FROM institutions WHERE id = ANY(${ids}) AND operating_status <> 'merged' ORDER BY canonical_name`;
  return hydrateInstitutions(rows);
}

export async function getProgramsForEstimateDatabase(input: {
  programIds?: string[];
  levels?: StudyLevel[];
  countryCodes?: string[];
  limit?: number;
}) {
  const ids = input.programIds?.filter(Boolean) ?? [];
  const levels = input.levels ?? [];
  const countries = input.countryCodes?.map((item) => item.toUpperCase()) ?? [];
  const limit = Math.min(Math.max(input.limit ?? 120, 1), 250);
  const idFilter = ids.length ? database`p.id = ANY(${ids})` : database`TRUE`;
  const levelFilter = levels.length ? database`p.study_level = ANY(${levels})` : database`TRUE`;
  const countryFilter = countries.length ? database`i.country_code = ANY(${countries})` : database`TRUE`;
  const rows = await database`
    SELECT p.*, i.canonical_name AS institution_name, i.country_code AS institution_country_code
    FROM programs p JOIN institutions i ON i.id = p.institution_id
    WHERE ${idFilter} AND ${levelFilter} AND ${countryFilter}
    ORDER BY p.resolution_confidence DESC, p.completeness DESC, p.canonical_title, p.id
    LIMIT ${limit}
  `;
  return hydratePrograms(rows);
}

export async function getCatalogCoverageDatabase() {
  const [totals, countryRows] = await Promise.all([
    database`
      SELECT
        (SELECT count(*)::integer FROM institutions WHERE operating_status <> 'merged') AS institutions,
        (SELECT count(*)::integer FROM programs) AS programs,
        (SELECT count(*)::integer FROM programs p JOIN institutions i ON i.id = p.institution_id) AS linked_programs
    `,
    database`
      SELECT i.country_code,
        count(DISTINCT i.id)::integer AS institutions,
        count(p.id)::integer AS programs,
        count(p.id) FILTER (WHERE p.study_level = 'short_cycle')::integer AS short_cycle,
        count(p.id) FILTER (WHERE p.study_level = 'bachelor')::integer AS bachelor,
        count(p.id) FILTER (WHERE p.study_level = 'master')::integer AS master,
        count(p.id) FILTER (WHERE p.study_level = 'doctorate')::integer AS doctorate
      FROM institutions i LEFT JOIN programs p ON p.institution_id = i.id
      WHERE i.operating_status <> 'merged'
      GROUP BY i.country_code ORDER BY i.country_code
    `,
  ]);
  return {
    institutions: Number(totals[0].institutions),
    programs: Number(totals[0].programs),
    linkedPrograms: Number(totals[0].linked_programs),
    countries: countryRows.length,
    byCountry: countryRows.map((row) => ({
      countryCode: String(row.country_code),
      country: countryNames(String(row.country_code)),
      institutions: Number(row.institutions),
      programs: Number(row.programs),
      levels: {
        short_cycle: Number(row.short_cycle),
        bachelor: Number(row.bachelor),
        master: Number(row.master),
        doctorate: Number(row.doctorate),
      },
    })),
    dataMode: sourceBackedCatalogDataMode,
  };
}
