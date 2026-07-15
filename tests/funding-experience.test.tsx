import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  FundingDetail,
  FundingExplorer,
} from "@/components/funding-experience";
import { scholarships } from "@/data/demo";
import {
  emptyFundingFilters,
  filterScholarships,
  findFundingConflicts,
  fundingStackSummary,
  type FundingFilters,
} from "@/lib/funding";
import { demoSlugs } from "@/lib/routes";

const occurrences = (markup: string, token: string) =>
  markup.split(token).length - 1;

const withFilters = (
  entries: Partial<FundingFilters>,
): FundingFilters => ({
  ...emptyFundingFilters,
  ...entries,
});

describe("funding experience", () => {
  it("applies filter combinations as AND between groups", () => {
    const italianIranian = filterScholarships(
      scholarships,
      withFilters({
        country: ["Italy"],
        nationality: ["Iranian applicants"],
      }),
    );

    expect(italianIranian.map((record) => record.id)).toEqual(["FS-1"]);

    const separateAndIndependent = filterScholarships(
      scholarships,
      withFilters({
        relationship: ["Separate application"],
        admissionDependency: ["Independent"],
      }),
    );

    expect(separateAndIndependent.length).toBeGreaterThan(0);
    expect(
      separateAndIndependent.every(
        (record) =>
          record.relationship === "Separate application" &&
          !record.admissionDependency,
      ),
    ).toBe(true);
  });

  it("reports stack conflicts without treating layer totals as guaranteed", () => {
    const conflicting = scholarships.slice(0, 2);
    const compatible = [scholarships[0], scholarships[2]];

    expect(findFundingConflicts(conflicting)).toHaveLength(1);
    expect(findFundingConflicts(compatible)).toHaveLength(0);

    const summary = fundingStackSummary(conflicting);
    expect(summary.conflicts).toHaveLength(1);
    expect(summary.deadlineConflict).toBe(true);
    expect(summary.remainingExposure).toBeGreaterThanOrEqual(0);
    expect(summary.admissionDependencies).toBeGreaterThanOrEqual(1);
  });

  it("renders all filters, records, and explicit uncertainty in both locales", () => {
    for (const locale of ["en", "fa"] as const) {
      const markup = renderToStaticMarkup(<FundingExplorer locale={locale} />);

      expect(occurrences(markup, "funding-filter-groups")).toBe(1);
      expect(occurrences(markup, "funding-result\"")).toBe(10);
      expect(occurrences(markup, "<details open=\"\""))
        .toBeGreaterThanOrEqual(5);
      expect(occurrences(markup, "funding-filter-groups")).toBe(1);
      expect(occurrences(markup, "<details")).toBeGreaterThanOrEqual(12);
      expect(markup).toContain("illustrative-demo");
      expect(markup.toLowerCase()).not.toMatch(
        /admission (probability|chance|likelihood)|fit percentage/,
      );
    }
  });

  it("includes the detail route, seven tabs, and five-part rule rows", () => {
    const markup = renderToStaticMarkup(<FundingDetail locale="en" />);

    expect(demoSlugs).toContain("funding-detail");
    expect(occurrences(markup, 'role="tab"')).toBe(7);
    expect(occurrences(markup, "funding-rule-list")).toBe(1);
    expect(occurrences(markup, "funding-rule-row")).toBe(3);
    expect(markup).toContain("Rule against evidence");
    expect(markup).toContain("Not admission probability");
    expect(markup).toContain("Illustrative status · not live availability");
  });
});
