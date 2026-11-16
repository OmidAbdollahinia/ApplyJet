import "server-only";

import crypto from "node:crypto";
import { userProvidedDataMode, type ApplicantProfile, type StudyLevel, type TestScore } from "@/lib/catalog/types";
import { normalizeApplicantProfile } from "./validation";
import { database } from "@/lib/server/database";

export function emptyApplicantProfile(id: string = crypto.randomUUID(), displayName = ""): ApplicantProfile {
  return {
    id,
    displayName,
    targetLevels: [],
    targetFields: [],
    destinationCountryCodes: [],
    preferredLanguages: [],
    education: [{
      id: "education-1",
      institution: "",
      countryCode: "",
      level: "bachelor",
      field: "",
      confirmed: false,
    }],
    tests: [],
    experienceMonths: 0,
    researchMonths: 0,
    publications: 0,
    projects: 0,
    hasPortfolio: null,
    supervisorAligned: null,
    completeness: 0,
    dataMode: userProvidedDataMode,
  };
}

function calculateCompleteness(profile: ApplicantProfile) {
  const checks = [
    Boolean(profile.displayName.trim()),
    profile.targetLevels.length > 0,
    profile.targetFields.length > 0,
    profile.destinationCountryCodes.length > 0,
    profile.education.some((item) => item.institution && item.field),
    profile.education.some((item) => item.gradeValue !== undefined && item.gradeScale !== undefined),
    profile.tests.length > 0,
    profile.confirmedAt !== undefined,
  ];
  return Number((checks.filter(Boolean).length / checks.length).toFixed(3));
}

function fromRow(row: Record<string, unknown>): ApplicantProfile {
  const experience = (row.experience ?? {}) as Record<string, unknown>;
  const preferences = (row.preferences ?? {}) as Record<string, unknown>;
  return {
    id: String(row.id),
    displayName: String(row.display_name),
    targetLevels: (row.target_levels as StudyLevel[]) ?? [],
    targetFields: (row.target_fields as string[]) ?? [],
    destinationCountryCodes: (row.destination_country_codes as string[]) ?? [],
    preferredLanguages: (row.preferred_languages as string[]) ?? [],
    citizenshipCountryCode: row.citizenship_country_code ? String(row.citizenship_country_code) : undefined,
    residencyCountryCode: row.residency_country_code ? String(row.residency_country_code) : undefined,
    education: (row.education as ApplicantProfile["education"]) ?? [],
    tests: (row.tests as TestScore[]) ?? [],
    experienceMonths: Number(experience.experienceMonths ?? 0),
    researchMonths: Number(experience.researchMonths ?? 0),
    publications: Number(experience.publications ?? 0),
    projects: Number(experience.projects ?? 0),
    hasPortfolio: typeof experience.hasPortfolio === "boolean" ? experience.hasPortfolio : null,
    supervisorAligned: typeof experience.supervisorAligned === "boolean" ? experience.supervisorAligned : null,
    budgetAnnualEur: typeof preferences.budgetAnnualEur === "number" ? preferences.budgetAnnualEur : undefined,
    completeness: Number(row.completeness),
    confirmedAt: row.confirmed_at ? new Date(String(row.confirmed_at)).toISOString() : undefined,
    dataMode: userProvidedDataMode,
  };
}

export async function getApplicantProfile(accountId: string) {
  const [row] = await database`SELECT * FROM applicant_profiles WHERE account_id = ${accountId} LIMIT 1`;
  return row ? fromRow(row) : null;
}

export async function saveApplicantProfile(accountId: string, value: unknown, displayNameFallback: string) {
  const existing = await getApplicantProfile(accountId);
  const id = existing?.id ?? crypto.randomUUID();
  const fallback = existing ?? emptyApplicantProfile(id, displayNameFallback);
  const normalized = normalizeApplicantProfile({ ...(value as object), id }, fallback);
  normalized.id = id;
  normalized.dataMode = userProvidedDataMode;
  normalized.completeness = calculateCompleteness(normalized);
  const experience = {
    experienceMonths: normalized.experienceMonths,
    researchMonths: normalized.researchMonths,
    publications: normalized.publications,
    projects: normalized.projects,
    hasPortfolio: normalized.hasPortfolio,
    supervisorAligned: normalized.supervisorAligned,
  };
  const preferences = { budgetAnnualEur: normalized.budgetAnnualEur };
  const [row] = await database`
    INSERT INTO applicant_profiles (
      id, account_id, display_name, target_levels, target_fields,
      destination_country_codes, preferred_languages,
      citizenship_country_code, residency_country_code,
      education, tests, experience, preferences, completeness, confirmed_at
    ) VALUES (
      ${id}, ${accountId}, ${normalized.displayName}, ${normalized.targetLevels}, ${normalized.targetFields},
      ${normalized.destinationCountryCodes}, ${normalized.preferredLanguages},
      ${normalized.citizenshipCountryCode ?? null}, ${normalized.residencyCountryCode ?? null},
      ${database.json(normalized.education)}, ${database.json(normalized.tests)},
      ${database.json(experience)}, ${database.json(preferences)}, ${normalized.completeness},
      ${normalized.confirmedAt ? new Date(normalized.confirmedAt) : null}
    )
    ON CONFLICT (account_id) DO UPDATE SET
      display_name = EXCLUDED.display_name,
      target_levels = EXCLUDED.target_levels,
      target_fields = EXCLUDED.target_fields,
      destination_country_codes = EXCLUDED.destination_country_codes,
      preferred_languages = EXCLUDED.preferred_languages,
      citizenship_country_code = EXCLUDED.citizenship_country_code,
      residency_country_code = EXCLUDED.residency_country_code,
      education = EXCLUDED.education,
      tests = EXCLUDED.tests,
      experience = EXCLUDED.experience,
      preferences = EXCLUDED.preferences,
      completeness = EXCLUDED.completeness,
      confirmed_at = EXCLUDED.confirmed_at,
      updated_at = now()
    RETURNING *
  `;
  return fromRow(row);
}
