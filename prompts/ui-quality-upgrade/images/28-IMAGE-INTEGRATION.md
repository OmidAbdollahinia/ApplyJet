# Step 28 — Integrate Approved Brand Images

> Category: image integration

```text
Integrate the approved Apply Jet brand images from public/images/brand/ into the existing Next.js website.

Expected core files:
- applyjet-hero-en.webp
- applyjet-hero-fa.webp
- applicant-journey.webp
- funding-intelligence.webp
- application-assurance.webp

Optional files, when approved:
- iranian-applicant-context.webp
- product-architecture.webp
- symbol-strategy.webp
- symbol-studio.webp
- symbol-manager.webp
- symbol-intelligence.webp
- symbol-evidence.webp
- symbol-funding.webp

Before implementation, inspect every image at full resolution and verify that it contains no text, logo, watermark, malformed object, accidental brand mark, or inappropriate cultural symbolism.

Then compare each asset against the existing CSS/SVG/product-UI fallback at its real rendered size. Do not integrate an image merely because it was generated. Keep the fallback whenever it communicates more clearly, looks more premium, or performs materially better.

Use next/image with:
- accurate width and height or fill-based aspect-ratio containment;
- responsive sizes;
- priority only for the actual above-the-fold hero image;
- lazy loading below the fold;
- localized meaningful alt text when the image communicates content;
- empty alt text when the image is purely decorative;
- graceful CSS or SVG fallback behavior;
- art-directed object positioning for desktop, tablet, and mobile;
- no layout shifts;
- no unnecessary client JavaScript.

Place images where they improve narrative comprehension:
- locale-specific hero artwork in the homepage hero;
- applicant journey artwork near the journey explanation;
- funding intelligence artwork in the funding-first narrative;
- application assurance artwork near evidence, documents, provenance, and final audit;
- Iranian applicant context only on the dedicated page when respectful and useful;
- product architecture only in founder vision mode.

Images must support product UI, not replace it. Keep key interface previews rendered as accessible HTML and CSS. Do not make the page feel like an image gallery.

Use `applyjet-hero-en.webp` on English routes and `applyjet-hero-fa.webp` on Persian routes. Do not mirror one bitmap in CSS.

Check every asset in both English and Persian. Reposition or use separate object-position rules where necessary. Do not automatically mirror document-like imagery if mirroring makes the physical composition feel unnatural.

Optimize delivery files to an appropriate WebP quality while retaining high-resolution editable source exports outside the public delivery path. Confirm Core Web Vitals behavior and inspect network payload size.

Add a short image-asset section to docs/DESIGN_SYSTEM.md covering:
- approved filenames;
- intended placements;
- alt-text rules;
- cropping behavior;
- source-file location;
- regeneration prompt location.

Verify all affected viewports and locales, run automated checks, and commit this pass separately.
```
