import { catalogDataMode, type ApplicantProfile, type StudyLevel, type TestScore } from "@/lib/catalog/types";
import { sampleApplicantProfile } from "@/data/catalog";

const levels: StudyLevel[] = ["short_cycle", "bachelor", "master", "doctorate"];
const testKinds: TestScore["kind"][] = ["IELTS", "TOEFL", "Duolingo", "GRE", "GMAT", "SAT", "ACT"];
const isRecord = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const strings = (value: unknown) => Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
const numberOr = (value: unknown, fallback: number) => typeof value === "number" && Number.isFinite(value) ? value : fallback;

export function normalizeApplicantProfile(value: unknown, fallback: ApplicantProfile = sampleApplicantProfile): ApplicantProfile {
  if (!isRecord(value)) return fallback;
  const education = Array.isArray(value.education) ? value.education.filter(isRecord).map((record, index) => ({
    id: typeof record.id === "string" ? record.id : `education-${index + 1}`,
    institution: typeof record.institution === "string" ? record.institution.slice(0, 160) : "",
    countryCode: typeof record.countryCode === "string" ? record.countryCode.slice(0, 2).toUpperCase() : "",
    level: levels.includes(record.level as StudyLevel) ? record.level as StudyLevel : "bachelor",
    field: typeof record.field === "string" ? record.field.slice(0, 160) : "",
    gradeValue: typeof record.gradeValue === "number" ? record.gradeValue : undefined,
    gradeScale: typeof record.gradeScale === "number" && record.gradeScale > 0 ? record.gradeScale : undefined,
    graduationYear: typeof record.graduationYear === "number" ? Math.round(record.graduationYear) : undefined,
    confirmed: record.confirmed === true,
  })) : fallback.education;
  const tests = Array.isArray(value.tests) ? value.tests.filter(isRecord).flatMap((record, index) => {
    if (!testKinds.includes(record.kind as TestScore["kind"]) || typeof record.score !== "number") return [];
    return [{ id: typeof record.id === "string" ? record.id : `test-${index + 1}`, kind: record.kind as TestScore["kind"], score: record.score, confirmed: record.confirmed === true }];
  }) : fallback.tests;
  const targetLevels = strings(value.targetLevels).filter((item): item is StudyLevel => levels.includes(item as StudyLevel));
  return {
    id: typeof value.id === "string" ? value.id : fallback.id,
    displayName: typeof value.displayName === "string" ? value.displayName.slice(0, 120) : fallback.displayName,
    targetLevels: targetLevels.length ? targetLevels : fallback.targetLevels,
    targetFields: strings(value.targetFields).slice(0, 12),
    destinationCountryCodes: strings(value.destinationCountryCodes).map((item) => item.slice(0, 2).toUpperCase()).slice(0, 20),
    preferredLanguages: strings(value.preferredLanguages).slice(0, 12),
    citizenshipCountryCode: typeof value.citizenshipCountryCode === "string" ? value.citizenshipCountryCode.slice(0, 2).toUpperCase() : undefined,
    residencyCountryCode: typeof value.residencyCountryCode === "string" ? value.residencyCountryCode.slice(0, 2).toUpperCase() : undefined,
    education,
    tests,
    experienceMonths: Math.max(0, numberOr(value.experienceMonths, 0)),
    researchMonths: Math.max(0, numberOr(value.researchMonths, 0)),
    publications: Math.max(0, Math.round(numberOr(value.publications, 0))),
    projects: Math.max(0, Math.round(numberOr(value.projects, 0))),
    hasPortfolio: typeof value.hasPortfolio === "boolean" ? value.hasPortfolio : null,
    supervisorAligned: typeof value.supervisorAligned === "boolean" ? value.supervisorAligned : null,
    budgetAnnualEur: typeof value.budgetAnnualEur === "number" ? Math.max(0, value.budgetAnnualEur) : undefined,
    completeness: Math.min(1, Math.max(0, numberOr(value.completeness, fallback.completeness))),
    confirmedAt: typeof value.confirmedAt === "string" ? value.confirmedAt : undefined,
    dataMode: catalogDataMode,
  };
}

