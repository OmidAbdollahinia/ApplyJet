import { describe, expect, it } from "vitest";
import { catalogInstitutions, catalogPrograms } from "@/data/catalog";
import { catalogDataMode, type StudyLevel } from "@/lib/catalog/types";

describe("canonical illustrative catalog", () => {
  it("publishes only named universities and named programs linked to a university", () => {
    const institutionIds = new Set(catalogInstitutions.map((institution) => institution.id));
    expect(catalogInstitutions.length).toBeGreaterThan(5);
    expect(catalogPrograms.length).toBeGreaterThan(10);
    for (const institution of catalogInstitutions) {
      expect(institution.canonicalName.trim()).not.toBe("");
      expect(institution.countryCode).toMatch(/^[A-Z]{2}$/);
      expect(institution.sources.length).toBeGreaterThan(0);
      expect(institution.dataMode).toBe(catalogDataMode);
    }
    for (const program of catalogPrograms) {
      expect(program.canonicalTitle.trim()).not.toBe("");
      expect(institutionIds.has(program.institutionId)).toBe(true);
      expect(program.sources.length).toBeGreaterThan(0);
      expect(program.dataMode).toBe(catalogDataMode);
      for (const requirement of program.requirements) expect(requirement.dataMode).toBe(catalogDataMode);
    }
  });

  it("covers every agreed higher-education level without fabricating probability fields", () => {
    const levels = new Set(catalogPrograms.map((program) => program.studyLevel));
    for (const level of ["short_cycle", "bachelor", "master", "doctorate"] satisfies StudyLevel[]) expect(levels.has(level)).toBe(true);
    expect(JSON.stringify(catalogPrograms)).not.toMatch(/admissionProbability|admissionChance|acceptanceProbability/i);
  });
});

