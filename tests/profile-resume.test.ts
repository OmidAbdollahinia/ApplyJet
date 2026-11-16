import { describe, expect, it } from "vitest";
import { sampleApplicantProfile } from "@/data/catalog";
import { extractResumeSuggestions } from "@/lib/profile/resume-prefill";
import { normalizeApplicantProfile } from "@/lib/profile/validation";

describe("profile validation and resume suggestions", () => {
  it("extracts reviewable suggestions without mutating the profile", () => {
    const before = JSON.stringify(sampleApplicantProfile);
    const suggestions = extractResumeSuggestions("BSc in Computer Engineering\nGPA: 17.1 / 20\nIELTS: 7.5\nExperience: 8 months", sampleApplicantProfile);
    expect(suggestions.map((item) => item.path)).toEqual(expect.arrayContaining(["tests.IELTS", "education.0.gradeValue", "education.0.gradeScale", "experienceMonths"]));
    expect(suggestions.every((item) => item.confidence < 1)).toBe(true);
    expect(JSON.stringify(sampleApplicantProfile)).toBe(before);
  });

  it("preserves original grade value and scale", () => {
    const profile = normalizeApplicantProfile({ ...sampleApplicantProfile, education: [{ ...sampleApplicantProfile.education[0], gradeValue: 16.2, gradeScale: 20 }] });
    expect(profile.education[0]).toMatchObject({ gradeValue: 16.2, gradeScale: 20 });
  });
});

