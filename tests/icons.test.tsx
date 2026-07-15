import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  BrandMarkTile,
  ChevronInlineEndIcon,
  EvidenceIcon,
  signatureIconCatalog,
  statusIconCatalog,
  utilityIconCatalog,
} from "@/components/icons";

describe("Apply Jet icon system", () => {
  it("exports every required icon family", () => {
    expect(signatureIconCatalog).toHaveLength(24);
    expect(statusIconCatalog).toHaveLength(12);
    expect(utilityIconCatalog).toHaveLength(24);

    for (const { name, Icon } of [
      ...signatureIconCatalog,
      ...statusIconCatalog,
      ...utilityIconCatalog,
    ]) {
      expect(name.length).toBeGreaterThan(0);
      expect(typeof Icon).toBe("function");
      const markup = renderToStaticMarkup(<Icon size={16} />);
      expect(markup).toContain("<svg");
      expect(markup).not.toMatch(/\sid=/);
    }
  });

  it("marks only logical directional icons for RTL mirroring", () => {
    const directional = renderToStaticMarkup(
      <ChevronInlineEndIcon size={16} />,
    );
    const neutral = renderToStaticMarkup(<EvidenceIcon size={16} />);

    expect(directional).toContain('data-directional="logical"');
    expect(directional).toContain("aj-icon-directional");
    expect(neutral).not.toContain("data-directional");
  });

  it("keeps the app-tile brand mark legible at 20px", () => {
    const markup = renderToStaticMarkup(
      <BrandMarkTile size={20} decorative={false} title="Apply Jet" />,
    );
    expect(markup).toContain('width="20"');
    expect(markup).toContain('aria-label="Apply Jet"');
    expect(markup).toContain("<title>Apply Jet</title>");
  });
});
