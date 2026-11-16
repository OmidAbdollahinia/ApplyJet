import { renderToStaticMarkup } from "react-dom/server";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  ApplicationStudio,
  type StudioModule,
} from "@/components/application-studio";
import { demoSlugs } from "@/lib/routes";

const occurrences = (markup: string, token: string) =>
  markup.split(token).length - 1;

const modules: StudioModule[] = [
  "evidence-vault",
  "document-matrix",
  "cv-studio",
  "narrative",
  "statement",
  "recommendations",
  "research-proposal",
  "final-audit",
];

afterEach(cleanup);

describe("application studio experience", () => {
  it("uses the same eight-section shell and illustrative disclosure everywhere", () => {
    for (const studioModule of modules) {
      const markup = renderToStaticMarkup(
        <ApplicationStudio locale="en" module={studioModule} />,
      );

      expect(demoSlugs).toContain(studioModule);
      expect(markup).toContain('data-data-mode="illustrative-demo"');
      expect(occurrences(markup, `/${"en"}/demo/`)).toBeGreaterThanOrEqual(8);
      expect(markup).toContain("studio-local-nav");
      expect(markup).toContain("studio-section-switcher");
    }
  });

  it("renders a dense evidence list, four-state summary, and local upload simulation", () => {
    const markup = renderToStaticMarkup(
      <ApplicationStudio locale="en" module="evidence-vault" />,
    );

    expect(occurrences(markup, "DOC-0")).toBe(7);
    expect(occurrences(markup, "vault-summary")).toBe(1);
    expect(occurrences(markup, "studio-state ")).toBeGreaterThanOrEqual(11);
    expect(markup).toContain("Local upload simulation");
    expect(markup).toContain('type="file"');
    expect(markup).toContain("Nothing is sent to a server");
  });

  it("provides both a sticky matrix and program-by-program mobile alternative", () => {
    const markup = renderToStaticMarkup(
      <ApplicationStudio locale="en" module="document-matrix" />,
    );

    expect(occurrences(markup, "document-matrix-desktop")).toBe(1);
    expect(occurrences(markup, "document-matrix-mobile")).toBe(1);
    expect(occurrences(markup, "<details")).toBe(4);
    expect(occurrences(markup, "matrix-mark")).toBeGreaterThanOrEqual(30);
    for (const state of ["Required", "Optional", "Accepted", "Missing", "Translation", "Certification"])
      expect(markup).toContain(state);
  });

  it("keeps CV changes, evidence, and unsupported claims inspectable", () => {
    const markup = renderToStaticMarkup(
      <ApplicationStudio locale="en" module="cv-studio" />,
    );

    expect(markup).toContain("cv-version-list");
    expect(markup).toContain("cv-paper");
    expect(markup).toContain("Evidence used");
    expect(markup).toContain("Unsupported claim");
    expect(markup).toContain("applicant remains final author");
  });

  it("separates themes, reusable stories, and evidence-backed claims", () => {
    const markup = renderToStaticMarkup(
      <ApplicationStudio locale="en" module="narrative" />,
    );

    expect(occurrences(markup, "<details")).toBe(2);
    expect(occurrences(markup, 'role="row"')).toBe(4);
    expect(markup).toContain("Do not use until evidence is linked");
    expect(markup).toContain("Applicant retains final authorship");
  });

  it("builds the required three-pane statement workspace with mobile modes", () => {
    const markup = renderToStaticMarkup(
      <ApplicationStudio locale="en" module="statement" />,
    );

    expect(markup).toContain("statement-requirements");
    expect(markup).toContain("statement-editor");
    expect(markup).toContain("statement-evidence-rail");
    expect(markup).toContain("statement-mobile-modes");
    expect(markup).toContain("Applicant-authored");
    expect(markup).toContain("<textarea");
  });

  it("selects linked statement evidence with visible feedback", () => {
    render(<ApplicationStudio locale="en" module="statement" />);
    const evidence = screen.getByRole("button", { name: "Thesis report · evaluation" });
    fireEvent.click(evidence);
    expect(evidence.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("status").textContent).toContain("Thesis evaluation evidence selected");
  });

  it("requires explicit reminder approval and marks proposal citations incomplete", () => {
    const recommendations = renderToStaticMarkup(
      <ApplicationStudio locale="en" module="recommendations" />,
    );
    const proposal = renderToStaticMarkup(
      <ApplicationStudio locale="en" module="research-proposal" />,
    );

    expect(occurrences(recommendations, "Review &amp; approve")).toBe(2);
    expect(recommendations).toContain("No reminder without applicant approval");
    expect(recommendations).toContain("Descriptive, not scored");
    expect(occurrences(proposal, 'type="button"')).toBe(8);
    expect(proposal).toContain("[CITATION NEEDED — add verified source]");
    expect(proposal).toContain("Supervision capacity and available data are unknown");
  });

  it("groups audit findings without a numeric readiness score and retains ownership", () => {
    const markup = renderToStaticMarkup(
      <ApplicationStudio locale="en" module="final-audit" />,
    );

    expect(occurrences(markup, "audit-group ")).toBe(3);
    expect(occurrences(markup, "audit-finding-title")).toBe(5);
    expect(markup).toContain("Overall readiness statement");
    expect(markup).toContain("Affected program");
    expect(markup).toContain("Owner");
    expect(markup).toContain("Due date");
    expect(markup).toContain("This is not an admission score");
  });

  it("announces final audit completion while preserving the finding record", () => {
    const { container } = render(
      <ApplicationStudio locale="en" module="final-audit" />,
    );

    for (const action of screen.getAllByRole("button", { name: "Mark resolved" })) {
      fireEvent.click(action);
    }

    expect(container.querySelector(".audit-readiness.complete")?.textContent).toContain(
      "final control remains with Sara",
    );
    expect(container.querySelector(".audit-completion")?.textContent).toContain(
      "Illustrative audit complete",
    );
    expect(container.querySelectorAll(".audit-finding-title")).toHaveLength(5);
  });

  it("renders complete Persian navigation and key safety language", () => {
    for (const studioModule of modules) {
      const markup = renderToStaticMarkup(
        <ApplicationStudio locale="fa" module={studioModule} />,
      );
      expect(markup).toContain("گردش کار محلی نمونه");
      expect(markup).toContain("بخش استودیو");
      expect(markup).toContain("بازبینی نهایی");
    }
  });
});
