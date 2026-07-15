import { cleanup, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { DataVisualizationSystem, VisualizationEmptyState } from "@/components/data-visualization-system";
import {
  buildDeadlineHorizon,
  buildDocumentReadiness,
  buildFundingStack,
  deadlineVisualizationData,
  documentVisualizationData,
  limitSeries,
  normalizeOfferPreferences,
  offerVisualizationData,
  portfolioVisualizationData,
  readinessVisualizationData,
} from "@/lib/visualization-data";

afterEach(cleanup);

describe("data visualization transformations", () => {
  it("limits charts to five compatible series and groups the remainder", () => {
    const result = limitSeries([
      { label: "A", value: 6, unit: "programs" },
      { label: "B", value: 5, unit: "programs" },
      { label: "C", value: 4, unit: "programs" },
      { label: "D", value: 3, unit: "programs" },
      { label: "E", value: 2, unit: "programs" },
      { label: "F", value: 1, unit: "programs" },
    ]);
    expect(result).toHaveLength(5);
    expect(result.at(-1)).toEqual({ label: "Other", value: 3, unit: "programs" });
    expect(() => limitSeries([{ label: "Cost", value: 2, unit: "EUR" }, { label: "Time", value: 4, unit: "days" }])).toThrow(/share one unit/);
    expect(() => limitSeries([{ label: "Invalid", value: -1, unit: "programs" }])).toThrow(/negative/);
  });

  it("builds a compatible-unit funding stack with explicit remaining exposure", () => {
    const stack = buildFundingStack(28_000, "EUR / year", [
      { label: "Personal", amount: 12_000, unit: "EUR / year", kind: "personal" },
      { label: "Potential", amount: 6_000, unit: "EUR / year", kind: "potential" },
    ]);
    expect(stack.remaining).toBe(10_000);
    expect(stack.remainingPercentage).toBeCloseTo(35.714, 2);
    expect(stack.segments.reduce((sum, segment) => sum + segment.percentage, 0) + stack.remainingPercentage).toBeCloseTo(100);
    expect(() => buildFundingStack(100, "EUR", [{ label: "Time", amount: 20, unit: "days", kind: "personal" }])).toThrow(/same unit/);
    expect(() => buildFundingStack(100, "EUR", [{ label: "Over", amount: 120, unit: "EUR", kind: "personal" }])).toThrow(/exceed/);
  });

  it("groups document states while ordering material issues before review work", () => {
    const readiness = buildDocumentReadiness(documentVisualizationData);
    expect(readiness.counts).toEqual([
      { status: "Ready", count: 7 },
      { status: "Review", count: 1 },
      { status: "Missing", count: 1 },
      { status: "Expired", count: 0 },
    ]);
    expect(readiness.issues.map((issue) => issue.status)).toEqual(["Missing", "Review"]);
    expect(buildDocumentReadiness([]).empty).toBe(true);
  });

  it("bins deadlines into 30/60/90-day horizons and identifies date collisions", () => {
    const horizon = buildDeadlineHorizon(deadlineVisualizationData, "2026-12-01");
    expect(horizon.find((item) => item.id === "DL-01")).toMatchObject({ days: 14, bucket: "30 days", collision: false });
    expect(horizon.filter((item) => item.date === "2026-12-18")).toHaveLength(2);
    expect(horizon.filter((item) => item.date === "2026-12-18").every((item) => item.collision)).toBe(true);
    expect(horizon.find((item) => item.id === "DL-05")?.bucket).toBe("90 days");
    expect(horizon.at(-1)?.bucket).toBe("Later");
  });

  it("normalizes visible offer preferences without replacing raw values", () => {
    const offers = normalizeOfferPreferences(offerVisualizationData);
    expect(offers[0]).toMatchObject({ weightedTotal: 69, relativePreference: 100, raw: offerVisualizationData[0].raw });
    expect(offers[1].relativePreference).toBe(90);
    expect(normalizeOfferPreferences([])).toEqual([]);
  });
});

describe("data visualization specimens", () => {
  it.each(["en", "fa"] as const)("renders the complete %s question-to-data sequence", (locale) => {
    const { container } = render(<DataVisualizationSystem locale={locale} />);
    const frames = [...container.querySelectorAll<HTMLElement>(".data-viz-frame")];
    expect(frames).toHaveLength(7);
    expect(container.querySelectorAll('[role="img"]')).toHaveLength(7);
    expect(container.querySelectorAll(".data-viz-table")).toHaveLength(7);
    expect(container.querySelectorAll('[data-data-mode="illustrative-demo"]')).toHaveLength(7);
    expect(frames.every((frame) => frame.querySelector("h3")?.textContent?.trim().endsWith(locale === "fa" ? "؟" : "?"))).toBe(true);
    expect(frames.every((frame) => frame.querySelector(".data-viz-summary") && frame.querySelector("table"))).toBe(true);
    expect(container.querySelector("canvas")).toBeNull();
    expect(container.textContent?.toLowerCase()).not.toContain("admission probability");
  });

  it("keeps portfolio, readiness, and offer specimens within the five-series ceiling", () => {
    expect(Math.max(...portfolioVisualizationData.map((dimension) => dimension.segments.length))).toBeLessThanOrEqual(5);
    expect(readinessVisualizationData).toHaveLength(4);
    expect(offerVisualizationData).toHaveLength(4);
  });

  it("provides a semantic empty state instead of drawing zero-value decoration", () => {
    const markup = renderToStaticMarkup(<VisualizationEmptyState question="What data is missing?" message="Add comparable annual values." />);
    expect(markup).toContain('role="status"');
    expect(markup).toContain("No data available to visualize");
    expect(markup).toContain("Add comparable annual values.");
  });
});
