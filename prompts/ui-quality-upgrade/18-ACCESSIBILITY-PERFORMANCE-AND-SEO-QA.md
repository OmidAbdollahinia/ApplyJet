# Step 18 — Accessibility, Performance, and SEO QA

```text
Perform a dedicated quality pass for accessibility, performance, semantic structure, and technical SEO after the major UI is stable.

Accessibility target: WCAG 2.2 AA.

Keyboard:
- Every interactive control is reachable in logical order.
- Skip link is first focusable element.
- All menus, dialogs, drawers, tabs, command palette, filters, tables, and comparison controls work without pointer input.
- Focus is moved intentionally after route-like state changes and restored after overlays.
- No positive tabindex.

Focus appearance:
- Minimum 2px visible indicator with 2px separation.
- Contrast of focus indicator meets WCAG requirements.
- Focus rings are never clipped by overflow hidden.

Semantics:
- One h1 per page.
- Heading levels do not skip for styling.
- Landmarks: header, nav, main, complementary, footer where appropriate.
- Tables use captions and header associations.
- Lists use list semantics.
- Status changes use polite live regions only when needed.
- Icon-only controls have localized accessible names.

Color and text:
- Normal text contrast at least 4.5:1.
- Large text at least 3:1.
- UI boundaries and meaningful graphics at least 3:1.
- Meaning never depends only on color.
- Verify 200% text zoom and browser zoom.

Motion:
- prefers-reduced-motion removes parallax, nonessential transitions, animated counters, and skeleton shimmer.
- No flashing or rapid repeated motion.

Performance budgets for public homepage on a production build:
- Initial JavaScript target below 170KB compressed where practical.
- LCP target below 2.5 seconds on representative mobile throttling.
- CLS below 0.1.
- INP below 200ms.
- Hero image delivery target below 350KB where quality permits.
- Below-fold brand images below 250KB each where quality permits.
- Avoid loading charting, editor, and dashboard libraries on public routes.

Bundle behavior:
- Public routes remain server-rendered and use minimal client boundaries.
- Dynamically load heavy demo modules.
- Do not ship all icons through one eager barrel if it harms tree-shaking.
- Use next/image and optimized fonts.
- Remove unused dependencies and dead CSS only when verified safe.

SEO:
- Unique locale-specific title and description.
- Correct canonical and reciprocal hreflang.
- Noindex demo routes.
- Visible breadcrumb matches breadcrumb structured data.
- Article schema only on guide articles.
- FAQ schema only where the FAQ is visible.
- Organization and software application claims remain accurate to a product-vision demo.
- All meaningful images have localized alt text; decorative images have empty alt.

Testing:
- Run automated accessibility checks where tooling is available.
- Manually inspect keyboard flows and screen-reader-oriented DOM snapshots.
- Inspect production bundle output.
- Test with JavaScript disabled on public informational routes where feasible.
- Verify sitemap and robots output.

Produce docs/UI_QUALITY_REPORT.md with:
- accessibility findings;
- performance measurements and environment;
- SEO route sample;
- fixed issues;
- remaining risks;
- explicit exceptions.

Run all verification commands and commit this pass separately.
```

