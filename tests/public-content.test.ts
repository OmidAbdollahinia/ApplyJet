import { describe, expect, it } from "vitest";
import { getPublicPageContent, publicContent } from "@/lib/public-content";
import { publicSlugs } from "@/lib/routes";

describe("public page family registry", () => {
  it("covers every public route exactly once", () => {
    expect(Object.keys(publicContent).sort()).toEqual([...publicSlugs].sort());
  });

  it("provides localized titles and descriptions for each family", () => {
    const families = new Set<string>();
    for (const slug of publicSlugs) {
      for (const locale of ["en", "fa"] as const) {
        const page = getPublicPageContent(locale, slug);
        expect(page.title.length).toBeGreaterThan(8);
        expect(page.description.length).toBeGreaterThan(20);
        families.add(page.family);
      }
    }
    expect([...families].sort()).toEqual([
      "audience",
      "guide",
      "product",
      "resources",
      "trust",
    ]);
  });
});
