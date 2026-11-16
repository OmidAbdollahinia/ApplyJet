import { describe, expect, it } from "vitest";
import { catalogInstitutions } from "@/data/catalog";
import { normalizeCatalogText, searchInstitutions, searchPrograms } from "@/lib/catalog/repository";
import { scoreInstitutionCandidate } from "@/lib/catalog/resolution";

describe("catalog repository and entity resolution", () => {
  it("normalizes diacritics and ranks exact university names", () => {
    expect(normalizeCatalogText("Università Monteverde")).toBe("universita monteverde");
    const result = searchInstitutions({ query: "Università Monteverde", limit: 5 });
    expect(result.items[0]?.id).toBe("monteverde");
  });

  it("applies program filters and stable cursor pagination", () => {
    const italy = searchPrograms({ countryCode: "IT", studyLevel: "master", limit: 1 });
    expect(italy.items).toHaveLength(1);
    expect(italy.nextCursor).toMatch(/^aj:/);
    const next = searchPrograms({ countryCode: "IT", studyLevel: "master", limit: 1, cursor: italy.nextCursor });
    expect(next.items[0]?.id).not.toBe(italy.items[0]?.id);
    expect(italy.total).toBeGreaterThanOrEqual(2);
  });

  it("automatically resolves stable identifiers and avoids cross-country fuzzy merges", () => {
    const institution = catalogInstitutions[0];
    expect(institution).toBeDefined();
    if (!institution) return;
    const exact = scoreInstitutionCandidate({ canonicalName: "Different display", countryCode: institution.countryCode, externalIds: { national: institution.externalIds.national } }, institution);
    expect(exact).toMatchObject({ score: 1, automatic: true, reason: "exact_national" });
    const conflict = scoreInstitutionCandidate({ canonicalName: institution.canonicalName, countryCode: "US", city: institution.city }, institution);
    expect(conflict).toMatchObject({ score: 0, automatic: false, reason: "country_conflict" });
  });
});

