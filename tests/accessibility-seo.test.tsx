import { cleanup, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import type { Metadata } from "next";
import { DataVisualizationSystem } from "@/components/data-visualization-system";
import { FundingDetail } from "@/components/funding-experience";
import { ApplicationStudio } from "@/components/application-studio";
import { ProgramDetail } from "@/components/program-discovery";
import { Onboarding } from "@/components/onboarding";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { generateMetadata as generateDemoMetadata } from "@/app/[locale]/demo/layout";
import { localizedMetadata, siteUrl } from "@/lib/seo";

afterEach(() => cleanup());

function relativeLuminance(hex: string) {
  const channels = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255);
  return channels
    .map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
}

function contrastRatio(foreground: string, background: string) {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

describe("accessibility and SEO quality gates", () => {
  it.each([
    ["primary text", "#0b1f35", "#ffffff"],
    ["secondary text", "#334a62", "#ffffff"],
    ["metadata text", "#62758b", "#ffffff"],
    ["current state", "#2448d8", "#e8eeff"],
    ["verified state", "#087762", "#e5f8f3"],
    ["attention state", "#8d5304", "#fff3dd"],
    ["risk state", "#9d3933", "#fde9e7"],
    ["focus indicator", "#2d5bff", "#ffffff"],
  ])("keeps the %s token pair at WCAG AA contrast", (_name, foreground, background) => {
    expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(4.5);
  });

  it("gives every visualization table a caption and every header a scope", () => {
    const { container } = render(<DataVisualizationSystem locale="en" />);
    const tables = [...container.querySelectorAll("table")];

    expect(tables).toHaveLength(8);
    for (const table of tables) {
      expect(table.querySelector("caption")?.textContent?.trim()).toBeTruthy();
      for (const header of table.querySelectorAll("th")) {
        expect(["col", "row"]).toContain(header.getAttribute("scope"));
      }
    }
  });

  it("leaves the single main landmark to the demo shell", () => {
    const moduleMarkup = [
      renderToStaticMarkup(<FundingDetail locale="en" />),
      renderToStaticMarkup(<ApplicationStudio locale="en" module="cv-studio" />),
      renderToStaticMarkup(<ApplicationStudio locale="en" module="statement" />),
      renderToStaticMarkup(<ApplicationStudio locale="en" module="research-proposal" />),
      renderToStaticMarkup(<ProgramDetail locale="en" />),
      renderToStaticMarkup(<Onboarding locale="en" />),
    ];

    for (const markup of moduleMarkup) expect(markup).not.toContain("<main");
  });

  it("noindexes the illustrative workspace and blocks both exact and nested demo paths", async () => {
    const metadata = await generateDemoMetadata({ params: Promise.resolve({ locale: "en" }) });
    expect((metadata as Metadata).robots).toMatchObject({ index: false, follow: false, nocache: true });

    const policy = JSON.stringify(robots());
    for (const path of ["/en/demo", "/en/demo/", "/fa/demo", "/fa/demo/"]) expect(policy).toContain(path);
  });

  it("publishes reciprocal locale alternates and keeps demo routes out of the sitemap", () => {
    const entries = sitemap();
    expect(entries.some((entry) => entry.url.includes("/demo"))).toBe(false);

    for (const entry of entries) {
      expect(entry.alternates?.languages).toMatchObject({
        en: expect.stringContaining(`${siteUrl}/en`),
        fa: expect.stringContaining(`${siteUrl}/fa`),
        "x-default": expect.stringContaining(`${siteUrl}/en`),
      });
    }
  });

  it("generates locale-specific canonical, hreflang, and social metadata", () => {
    const metadata = localizedMetadata("fa", "/product", "عنوان فارسی", "توضیح فارسی");
    expect(metadata.title).toBe("عنوان فارسی");
    expect(metadata.description).toBe("توضیح فارسی");
    expect(metadata.alternates?.canonical).toBe(`${siteUrl}/fa/product`);
    expect(metadata.alternates?.languages).toMatchObject({
      fa: `${siteUrl}/fa/product`,
      en: `${siteUrl}/en/product`,
      "x-default": `${siteUrl}/en/product`,
    });
    expect(metadata.openGraph).toMatchObject({ url: `${siteUrl}/fa/product`, locale: "fa_IR" });
  });
});
