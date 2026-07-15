import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Overview } from "@/components/demo-pages";

const occurrences = (markup: string, token: string) =>
  markup.split(token).length - 1;

describe("dashboard overview", () => {
  it("keeps the overview within its operational content limits", () => {
    const markup = renderToStaticMarkup(<Overview locale="en" />);

    expect(occurrences(markup, 'class="priority-row ')).toBe(3);
    expect(occurrences(markup, "decision-evidence")).toBe(2);
    expect(occurrences(markup, "program-overview-row")).toBe(3);
    expect(
      occurrences(markup, "activity-avatar") +
        occurrences(markup, "activity-icon"),
    ).toBe(4);
    expect(markup).toContain("Blocking · Evidence");
    expect(markup).toContain("Important · Funding");
    expect(markup).toContain("Advisory · Portfolio");
    expect(markup).toContain("27 July 2026 · illustrative date");
  });

  it("renders complete localized orientation and assistant anatomy", () => {
    const english = renderToStaticMarkup(<Overview locale="en" />);
    const persian = renderToStaticMarkup(<Overview locale="fa" />);

    for (const markup of [english, persian]) {
      expect(markup).toContain("demo-assistant");
      expect(markup).toContain("assistant-answer");
      expect(markup).toContain("state-empty");
      expect(markup).toContain("state-loading");
      expect(markup).toContain("state-offline");
      expect(markup).toContain("state-partial");
      expect(markup).toContain("state-completed");
      expect(markup).not.toContain("<details class=\"demo-assistant\" open=\"\"");
    }

    expect(english).toContain("Good morning, Sara");
    expect(english).toContain("Demo assistant");
    expect(persian).toContain("صبح بخیر، سارا");
    expect(persian).toContain("دستیار نمایشی");
  });
});
