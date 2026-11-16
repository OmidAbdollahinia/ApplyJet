# Step 17 — Responsive and RTL Specification

```text
Perform a dedicated responsive and RTL implementation pass. Do not treat Persian as a final mirror switch after English is complete.

Breakpoints:
- Mobile compact: 320–479px.
- Mobile wide: 480–639px.
- Tablet: 640–1023px.
- Laptop: 1024–1279px.
- Desktop: 1280–1535px.
- Wide: 1536px and above; content still respects maximum widths.

Global behavior:
- No horizontal page overflow at any supported width.
- Touch targets are at least 44 × 44px.
- Fixed and sticky UI must not hide focused controls.
- Do not simply stack every desktop column; define reading order intentionally.
- Preserve primary action visibility without creating multiple sticky CTA bars.

Public pages:
- Hero becomes one column below 900px.
- Text appears before artwork in DOM and reading order.
- Mobile artwork height: 280–360px depending on content.
- Section spacing reduces according to tokens, not arbitrary per-page values.
- Feature comparisons become a focused sequence, not tiny columns.

Dashboard:
- Sidebar collapses at 1024px and becomes a navigation sheet below 768px.
- Two-column overview becomes one column below 900px.
- Priority actions remain before metrics on mobile.
- Tables receive module-specific mobile alternatives.
- Drawers become full-screen below 640px.
- Command palette becomes a full-screen search surface below 640px.

RTL rules:
- Use logical CSS properties for margins, padding, inset, borders, and alignment.
- Page direction comes from the locale root.
- Directional bespoke icons reverse; neutral and brand icons do not.
- Timeline direction follows reading direction.
- Breadcrumb separators reverse.
- Drawers open from the logical end unless task context requires otherwise.
- Sidebar selected indicator uses logical start.
- Progress and journey routes begin at logical start.
- Charts use logical order but preserve chronological left-to-right conventions only when internationally conventional and explicitly labeled.
- Mixed university names, IELTS, GRE, degree abbreviations, dates, emails, URLs, and source IDs use bdi or unicode isolation.
- Do not mirror photographs or generated document compositions automatically.

Persian typography:
- No negative letter spacing.
- Prevent isolated short Persian words at the end of display headlines when possible through authored line breaks or balanced wrapping.
- Body line-height follows the Persian token.
- Never shrink Persian text merely to fit a component designed for English.

Required manual test widths:
- 320 × 700.
- 390 × 844.
- 768 × 1024.
- 1024 × 768.
- 1280 × 800.
- 1440 × 1000.
- 1728 × 1117.

Required route matrix in both locales:
- homepage;
- product;
- Iranian applicants;
- guide article;
- onboarding;
- dashboard;
- program discovery;
- evidence drawer;
- funding;
- document matrix;
- statement workspace;
- application board;
- offer comparison;
- vision;
- design system;
- 404.

Acceptance criteria:
- Zero horizontal overflow.
- Zero clipped focus rings.
- Zero untranslated interface controls.
- No mobile view depends on hover.
- Information priority is preserved rather than merely stacked.
- RTL routes feel composed natively.

Document any unavoidable LTR exceptions and why. Run all verification commands and commit this pass separately.
```

