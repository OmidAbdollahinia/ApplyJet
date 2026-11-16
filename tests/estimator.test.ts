import { describe, expect, it } from "vitest";
import { catalogPrograms, sampleApplicantProfile } from "@/data/catalog";
import { catalogDataMode, type Program } from "@/lib/catalog/types";
import { estimateProgram, estimatePrograms, scoringVersion } from "@/lib/estimator/score";

const program = (id: string) => {
  const found = catalogPrograms.find((item) => item.id === id);
  if (!found) throw new Error(`Missing fixture ${id}`);
  return found;
};

describe("transparent admissions estimator", () => {
  it("fails only a known hard requirement and keeps confidence separate", () => {
    const lowGrade = { ...sampleApplicantProfile, education: sampleApplicantProfile.education.map((record) => ({ ...record, gradeValue: 10, gradeScale: 20, confirmed: true })) };
    const result = estimateProgram(lowGrade, program("pa-data-science"));
    expect(result.fitBand).toBe("ineligible");
    expect(result.unmetRequirements.length).toBeGreaterThan(0);
    expect(result.confidenceScore).toBeGreaterThan(0);
    expect(result.scoringVersion).toBe(scoringVersion);
  });

  it("treats missing evidence as unknown rather than an automatic failure", () => {
    const withoutLanguage = { ...sampleApplicantProfile, tests: [] };
    const result = estimateProgram(withoutLanguage, program("pa-data-science"));
    expect(result.fitBand).not.toBe("ineligible");
    expect(result.unknownRequirements.some((item) => /IELTS|آیلتس/.test(`${item.en} ${item.fa}`))).toBe(true);
  });

  it("returns insufficient data for a program with only a title and field", () => {
    const sparse: Program = { ...program("pa-data-science"), id: "sparse", requirements: [], sources: [], completeness: 0.1, freshness: 0.1, resolutionConfidence: 0.5, dataMode: catalogDataMode };
    const result = estimateProgram(sampleApplicantProfile, sparse);
    expect(result.fitBand).toBe("insufficient_data");
    expect(result.evidenceCoverage).toBeLessThan(0.4);
  });

  it("uses level-specific rules and is deterministic", () => {
    const selected = [program("pa-sustainable-systems"), program("pa-data-science"), program("rhine-robotics-phd")];
    const first = estimatePrograms(sampleApplicantProfile, selected);
    const second = estimatePrograms(sampleApplicantProfile, selected);
    expect(first).toEqual(second);
    expect(first.find((result) => result.programId === "rhine-robotics-phd")?.fitBand).toBe("ineligible");
    expect(new Set(selected.map((item) => item.studyLevel)).size).toBe(3);
  });
});

