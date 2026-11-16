import { catalogInstitutions, catalogPrograms } from "@/data/catalog";
import { catalogDataMode, type CursorPage, type Institution, type Program, type StudyLevel } from "./types";

export const normalizeCatalogText = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("en")
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, " ")
    .trim();

const readCursor = (cursor?: string | null) => {
  if (!cursor?.startsWith("aj:")) return 0;
  const offset = Number.parseInt(cursor.slice(3), 10);
  return Number.isFinite(offset) && offset >= 0 ? offset : 0;
};

const paginate = <T>(items: T[], cursor?: string | null, requestedLimit = 20): CursorPage<T> => {
  const offset = readCursor(cursor);
  const limit = Math.min(Math.max(requestedLimit, 1), 50);
  const page = items.slice(offset, offset + limit);
  const nextOffset = offset + page.length;
  return {
    items: page,
    nextCursor: nextOffset < items.length ? `aj:${nextOffset}` : null,
    total: items.length,
    dataMode: catalogDataMode,
  };
};

const queryScore = (query: string, values: string[]) => {
  if (!query) return 1;
  const normalizedQuery = normalizeCatalogText(query);
  const normalizedValues = values.map(normalizeCatalogText);
  if (normalizedValues.some((value) => value === normalizedQuery)) return 4;
  if (normalizedValues.some((value) => value.startsWith(normalizedQuery))) return 3;
  if (normalizedValues.some((value) => value.includes(normalizedQuery))) return 2;
  const tokens = normalizedQuery.split(" ").filter(Boolean);
  return normalizedValues.some((value) => tokens.every((token) => value.includes(token))) ? 1 : 0;
};

export type InstitutionSearch = {
  query?: string;
  countryCode?: string;
  cursor?: string | null;
  limit?: number;
};

export type ProgramSearch = InstitutionSearch & {
  institutionId?: string;
  studyLevel?: StudyLevel;
  language?: string;
  field?: string;
};

export function searchInstitutions(input: InstitutionSearch = {}): CursorPage<Institution> {
  const query = input.query?.trim() ?? "";
  const rows = catalogInstitutions
    .map((institution) => ({
      institution,
      score: queryScore(query, [institution.canonicalName, ...institution.aliases, institution.city, institution.country.en]),
    }))
    .filter(({ institution, score }) => score > 0 && (!input.countryCode || institution.countryCode === input.countryCode.toUpperCase()))
    .sort((a, b) => b.score - a.score || a.institution.canonicalName.localeCompare(b.institution.canonicalName))
    .map(({ institution }) => institution);
  return paginate(rows, input.cursor, input.limit);
}

export function searchPrograms(input: ProgramSearch = {}): CursorPage<Program> {
  const query = input.query?.trim() ?? "";
  const institutionNames = new Map(catalogInstitutions.map((institution) => [institution.id, institution.canonicalName]));
  const rows = catalogPrograms
    .map((program) => ({
      program,
      score: queryScore(query, [
        program.canonicalTitle,
        program.field.en,
        program.field.fa,
        program.city,
        institutionNames.get(program.institutionId) ?? "",
      ]),
    }))
    .filter(({ program, score }) => {
      const institution = catalogInstitutions.find((item) => item.id === program.institutionId);
      return score > 0
        && (!input.countryCode || institution?.countryCode === input.countryCode.toUpperCase())
        && (!input.institutionId || program.institutionId === input.institutionId)
        && (!input.studyLevel || program.studyLevel === input.studyLevel)
        && (!input.language || program.languages.some((language) => normalizeCatalogText(language) === normalizeCatalogText(input.language ?? "")))
        && (!input.field || normalizeCatalogText(program.field.en).includes(normalizeCatalogText(input.field)));
    })
    .sort((a, b) => b.score - a.score || a.program.canonicalTitle.localeCompare(b.program.canonicalTitle))
    .map(({ program }) => program);
  return paginate(rows, input.cursor, input.limit);
}

export const getInstitution = (id: string) => catalogInstitutions.find((item) => item.id === id) ?? null;
export const getProgram = (id: string) => catalogPrograms.find((item) => item.id === id) ?? null;

export function getCatalogCoverage() {
  const countryCodes = [...new Set(catalogInstitutions.map((institution) => institution.countryCode))].sort();
  const byCountry = countryCodes.map((countryCode) => {
    const institutionIds = new Set(catalogInstitutions.filter((item) => item.countryCode === countryCode).map((item) => item.id));
    const programs = catalogPrograms.filter((program) => institutionIds.has(program.institutionId));
    return {
      countryCode,
      institutions: institutionIds.size,
      programs: programs.length,
      levels: Object.fromEntries((["short_cycle", "bachelor", "master", "doctorate"] as StudyLevel[]).map((level) => [level, programs.filter((program) => program.studyLevel === level).length])),
    };
  });
  return {
    institutions: catalogInstitutions.length,
    programs: catalogPrograms.length,
    linkedPrograms: catalogPrograms.filter((program) => getInstitution(program.institutionId)).length,
    countries: countryCodes.length,
    byCountry,
    dataMode: catalogDataMode,
  };
}

