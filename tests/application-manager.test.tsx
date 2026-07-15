import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  ApplicationExecution,
  applicationStatuses,
  initialTasks,
  type ExecutionModule,
} from "@/components/application-manager";
import {
  defaultOfferWeights,
  offerCriteria,
  offerRecords,
  rankOffers,
} from "@/lib/offer-comparison";
import { demoSlugs } from "@/lib/routes";

const occurrences = (markup: string, token: string) =>
  markup.split(token).length - 1;

const modules: ExecutionModule[] = ["applications", "offers", "reapplication"];

describe("application execution system", () => {
  it("keeps one complete task contract and shared status vocabulary", () => {
    expect(applicationStatuses).toEqual([
      "Considering",
      "Preparing",
      "Waiting",
      "Ready to submit",
      "Submitted",
      "Decision received",
      "Archived",
    ]);
    expect(initialTasks).toHaveLength(7);
    for (const task of initialTasks) {
      expect(task).toMatchObject({
        id: expect.any(String),
        program: expect.any(String),
        status: expect.any(String),
        output: expect.any(Array),
        owner: expect.any(Array),
        due: expect.any(String),
        dependency: expect.any(Array),
        dependencyType: expect.any(String),
        risk: expect.any(String),
        complete: expect.any(Boolean),
      });
      expect(applicationStatuses).toContain(task.status);
    }
  });

  it("ranks offers using visible applicant weights and deterministic tie-breaking", () => {
    const defaultRanking = rankOffers(offerRecords, defaultOfferWeights);
    expect(defaultRanking[0].offer.id).toBe("OFF-1");
    expect(defaultRanking.every((item) => Number.isFinite(item.total))).toBe(true);

    const careerOnly = rankOffers(offerRecords, {
      academic: 0,
      financial: 0,
      career: 5,
      city: 0,
    });
    expect(careerOnly[0].offer.id).toBe("OFF-4");
    expect(careerOnly[0].total).toBe(25);
  });

  it("renders the execution shell and safety disclosure in both locales", () => {
    for (const locale of ["en", "fa"] as const) {
      for (const executionModule of modules) {
        const markup = renderToStaticMarkup(
          <ApplicationExecution locale={locale} module={executionModule} />,
        );
        expect(demoSlugs).toContain(executionModule);
        expect(markup).toContain('data-data-mode="illustrative-demo"');
        expect(occurrences(markup, `/${locale}/demo/`)).toBeGreaterThanOrEqual(3);
        expect(markup).toContain(locale === "fa" ? "سامانهٔ اجرایی نمونه" : "Illustrative execution system");
      }
    }
  });

  it("renders consistent filters, communications, and lavender post-submission previews", () => {
    const markup = renderToStaticMarkup(
      <ApplicationExecution locale="en" module="applications" />,
    );
    expect(occurrences(markup, "manager-view-switcher")).toBe(1);
    expect(occurrences(markup, "manager-filters")).toBe(1);
    expect(occurrences(markup, "communications-layout")).toBe(1);
    expect(occurrences(markup, "Sample · non-sending")).toBe(1);
    expect(occurrences(markup, "status preview")).toBe(4);
    expect(markup).toContain("Propose as task");
    expect(markup).toContain("no email connection is active");
  });

  it("compares no more than four offers with all thirteen required criteria", () => {
    const markup = renderToStaticMarkup(
      <ApplicationExecution locale="en" module="offers" />,
    );
    expect(offerRecords).toHaveLength(4);
    expect(offerCriteria).toHaveLength(13);
    expect(occurrences(markup, 'type="range"')).toBe(4);
    expect(occurrences(markup, "offer-comparison-table")).toBe(1);
    expect(occurrences(markup, "offer-mobile-list")).toBe(1);
    expect(markup).toContain("The final decision belongs to Sara");
    expect(markup).toContain("Unweighted raw-data mode");
    expect(markup.toLowerCase()).not.toMatch(/visa|housing/);
  });

  it("labels every reapplication difference and separates hypotheses from evidence", () => {
    const markup = renderToStaticMarkup(
      <ApplicationExecution locale="en" module="reapplication" />,
    );
    expect(occurrences(markup, "diff-token ")).toBe(10);
    for (const state of ["Added", "Changed", "Removed", "Unchanged"])
      expect(markup).toContain(state);
    expect(markup).toContain("Hypotheses · not explanations");
    expect(markup).toContain("Direct evidence + separate hypotheses");
  });
});
