import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ProgramDetail, ProgramDiscovery } from "@/components/program-discovery";
import { programs, type ProgramStatus } from "@/data/demo";
import { demoSlugs } from "@/lib/routes";

const occurrences = (markup: string, token: string) =>
  markup.split(token).length - 1;

describe("program discovery experience", () => {
  it("uses the complete eligibility vocabulary without probability claims", () => {
    const statuses = new Set(programs.map((program) => program.status));
    const vocabulary: ProgramStatus[] = [
      "Eligible",
      "Likely eligible",
      "Conditional",
      "Missing evidence",
      "Ambiguous",
      "Not eligible",
    ];

    for (const status of vocabulary) expect(statuses.has(status)).toBe(true);
    expect(JSON.stringify(programs)).not.toMatch(
      /admission (probability|chance|likelihood)|fit percentage/i,
    );
  });

  it("renders all filter groups and all illustrative results in both locales", () => {
    for (const locale of ["en", "fa"] as const) {
      const markup = renderToStaticMarkup(<ProgramDiscovery locale={locale} />);
      expect(occurrences(markup, "program-filter-groups")).toBe(1);
      expect(occurrences(markup, "program-result-identity")).toBe(15);
      expect(occurrences(markup, "<details open=\"\"")).toBeGreaterThanOrEqual(5);
      expect(markup).toContain("program-search-control");
      expect(markup).toContain("program-view-switcher");
    }
  });

  it("includes the dedicated detail route, ten tabs, and seven-column matrix", () => {
    const markup = renderToStaticMarkup(<ProgramDetail locale="en" />);

    expect(demoSlugs).toContain("program-detail");
    expect(occurrences(markup, 'role="tab"')).toBe(10);
    expect(occurrences(markup, 'role="columnheader"')).toBe(7);
    expect(occurrences(markup, "eligibility-matrix-row")).toBe(4);
    expect(markup).toContain("Not admission probability");
  });
});
