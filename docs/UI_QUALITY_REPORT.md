# UI quality report

**Decision:** Pass for the exploratory product-vision demo, with a documented public-JavaScript exception. This is not yet a production-launch performance certification.

**Audit date:** 15 July 2026

**Target:** WCAG 2.2 AA, stable bilingual public information routes, isolated illustrative demo routes

**Build:** Next.js 16.2.10, Node.js 25.6.1, optimized local production build

## One-screen result

| Area | Result | Evidence |
| --- | --- | --- |
| Accessibility | Pass with manual-test exceptions | 30-route EN/FA semantic audit, representative final-route DOM inspection, token contrast tests, keyboard interaction tests |
| Public rendering | Pass | 60/60 sitemap URLs return server-rendered `main` and `h1` content |
| Demo indexing boundary | Pass | 44/44 prerendered demo routes are `noindex`; exact and nested demo paths are blocked in robots |
| SEO | Pass for current placeholder origin | 60/60 public URLs have unique title/description, canonical, and reciprocal locale alternates |
| Public bundle isolation | Pass | Public browser asset audit observed no dashboard shell, chart, editor, or heavy demo-module chunk |
| Homepage JavaScript | Conditional | Client-reference entry set is 169,623 bytes gzip; all initial script tags total 341,740 bytes gzip |
| Production Web Vitals | Not certified | No representative mobile-throttled Lighthouse or field-RUM environment is installed |
| Dependency audit | Pass | `npm audit --audit-level=moderate` reports zero vulnerabilities |

## Accessibility findings

### Route and DOM audit

The browser audit covered 15 representative route families in both locales: home, product, Iranian applicant context, guide article, onboarding, dashboard overview, program discovery, program detail, funding, documents, statement workspace, applications, offers, product vision, and design system.

- Every audited rendered route had exactly one `h1` and no visible heading-level skip.
- The skip link is the first focusable control and now reaches `#main` on both public and demo routes.
- Public and final deferred-demo checks had one `main` landmark, correct `lang`, and correct `dir`.
- No visible unnamed interactive control, positive `tabindex`, or meaningful image without alt text was found.
- Dialog, drawer, menu, tooltip, command-palette, and notification behavior is covered by interaction tests and representative browser checks. Focus moves into modal surfaces, Escape closes them, and focus returns to the trigger.
- Icon-only controls use localized accessible names. Directional icons use logical mirroring in RTL.
- Meaningful states pair color with text and/or iconography.

### Tables and IDs

- Every data-visualization table now has a caption.
- Every visualization header cell now has `scope="col"` or `scope="row"`.
- The duplicate design-system `surfaces` ID was renamed, leaving unique ID references.
- The visible offer-comparison table now has a localized caption and scoped headers.

### Contrast and focus

The regression suite calculates WCAG contrast from the declared tokens. All tested normal-text and focus pairs exceed 4.5:1.

| Pair | Ratio |
| --- | ---: |
| Primary text / white | 16.65:1 |
| Secondary text / white | 9.14:1 |
| Metadata text / white | 4.73:1 |
| Current state / current tint | 6.05:1 |
| Verified state / verified tint | 4.98:1 |
| Attention state / attention tint | 5.67:1 |
| Risk state / risk tint | 5.86:1 |
| Cobalt focus indicator / white | 5.18:1 |

The global focus indicator is a 3px cobalt outline with a 2px offset. Specialized controls retain equivalent explicit focus treatment.

### Motion

The global reduced-motion query removes smooth scrolling, collapses nonessential transition and animation durations, limits iteration, and disables skeleton shimmer. Component-specific form, chart, notification, and audit-completion motion also respects the preference. No flashing or rapid repeated motion was found.

## Performance measurements

### Environment and method

- `npm run build` followed by `next start` on localhost.
- Static script assets were read from the production HTML and compressed with Node `zlib.gzipSync` for comparable byte counts.
- Client-reference entry sets were read from the generated route manifests.
- The in-app Chromium browser was used to inspect resources actually observed after hydration and automatic link prefetch.
- Measurements are unthrottled local lab results. They are not field data and do not prove mobile LCP, CLS, or INP targets.

### Public homepage

| Measurement | Target | Result | Status |
| --- | ---: | ---: | --- |
| App Router client-reference entry set | <170 kB gzip, practical | 169,623 bytes | Pass, narrow margin |
| All initial external script tags | <170 kB gzip, strict interpretation | 341,740 bytes | Exception |
| Initial external script raw bytes | Informational | 1,231,251 bytes | — |
| Server-rendered HTML | Informational | 123,347 raw / 16,904 gzip | — |
| LCP under representative mobile throttling | <2.5 s | Not measured | Not certified |
| CLS | <0.1 | Not measured | Not certified |
| INP | <200 ms | Not measured | Not certified |
| Hero raster image | <350 kB | No raster hero is delivered | Not applicable |
| Below-fold brand raster image | <250 kB each | No raster brand image is delivered | Not applicable |

The strict total-script target is not met because the Next/React/Turbopack shared runtime adds scripts outside the route client-reference entry set. The current route-owned entry set is within the practical target, but the over-the-wire total remains the launch-relevant number.

### Bundle behavior

- Public pages remain statically generated/server rendered; all 60 sitemap URLs expose their informational content without client JavaScript.
- Public-to-demo links use `prefetch={false}`. This prevents dashboard and onboarding chunks from being downloaded during public-page idle prefetch.
- The final production HTML declares 13 initial scripts. The hydrated public asset audit observed no demo shell or heavy program, funding, editor, or application-manager module chunk.
- Heavy demo screens are selected through an on-demand client router. The initial demo route entry set is 180,127 bytes gzip, and program discovery and statement workspace load distinct deferred chunks.
- The dashboard shell remains server-selected and the demo is explicitly `noindex`, but the heavy module body requires JavaScript by design.
- There is no charting or editor library dependency. Visualizations and editing surfaces are repository-native React/CSS.
- Public artwork uses CSS and inline SVG, so `next/image` is not applicable to current public assets. The optional avatar component continues to use `next/image` when a raster source exists.
- Fonts are local WOFF2 assets with `font-display: swap`. The English homepage browser audit observed seven required Geist Sans/Mono font files; Persian uses local Vazirmatn assets.

### Dependency cleanup

Verified-unused `@hookform/resolvers`, `framer-motion`, `react-hook-form`, and `zod` dependencies were removed. Next’s nested PostCSS was overridden to 8.5.19 after the audit identified the older vulnerable version. The production build and all tests pass with the override, and npm reports zero known vulnerabilities.

## SEO findings

### Crawl result

- 60 sitemap URLs audited; 60 returned successful, server-rendered content.
- 60/60 have one public `main`, an `h1`, canonical URL, locale root, title, and description.
- No duplicate public title or description was found.
- Every sitemap entry has `en`, `fa`, and `x-default` alternates.
- Demo routes are excluded from the sitemap.
- 44/44 prerendered demo routes contain `noindex, nofollow, nocache`.
- Robots blocks `/en/demo`, `/en/demo/`, `/fa/demo`, and `/fa/demo/`.

### Route sample

| Route | Canonical / alternates | Indexing | Structured data |
| --- | --- | --- | --- |
| `/en` | Self canonical; EN/FA/x-default | Index | Organization + visible FAQ |
| `/fa` | Self canonical; FA/EN/x-default | Index | Organization + visible FAQ |
| `/en/product` | Self canonical; EN/FA/x-default | Index | None required |
| `/fa/guides/study-in-italy` | Self canonical; FA/EN/x-default | Index | Article; visible guide content |
| `/en/vision` | Self canonical; EN/FA/x-default | Index | None required |
| `/fa/design-system` | Self canonical; FA/EN/x-default | Index | None required |
| `/en/demo/overview` | Canonical demo root; EN/FA/x-default | Noindex | None |

Across the crawl, JSON-LD appeared only where matching content is visible: two Organization records, two FAQPage records, and 16 Article records across the bilingual guide set. No admission guarantee, numeric admission probability, live-integration claim, or production software-service claim was introduced.

## Pre-image design gate

**Result:** Pass. The interface does not require raster artwork to compensate for weak hierarchy or composition. Image-generation and integration steps remain outside the current execution scope.

### Review method

- Captured and visually compared the 11 required surfaces in English desktop and Persian mobile compositions.
- Rechecked the strongest responsive and bidirectional transitions against `1440×1000`, `1280×800`, `768×1024`, and `390×844`.
- Repeated a 104-case production DOM gate across 13 public/demo routes, both locales, and all four required viewports.
- The repeated gate found no horizontal overflow, missing/duplicate `h1`, duplicate `main`, locale-direction mismatch, or unnamed button.

### Comparison scores

Scores cover the complete comparison across locales and viewports, not one isolated screenshot.

| Surface | Hierarchy | Type | Composition | Clarity | Brand | Polish | Responsive | RTL |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage hero | 10 | 10 | 10 | 9 | 10 | 9 | 9 | 9 |
| Homepage evidence section | 9 | 9 | 9 | 10 | 9 | 9 | 9 | 9 |
| Product-system page | 9 | 9 | 9 | 9 | 9 | 9 | 9 | 9 |
| Dashboard overview | 9 | 9 | 9 | 9 | 9 | 9 | 9 | 9 |
| Program discovery | 9 | 9 | 9 | 9 | 9 | 8 | 9 | 9 |
| Evidence drawer | 10 | 9 | 10 | 10 | 9 | 10 | 10 | 10 |
| Funding detail | 9 | 9 | 9 | 10 | 9 | 9 | 9 | 9 |
| Statement workspace | 9 | 10 | 9 | 9 | 9 | 9 | 9 | 9 |
| Application manager | 9 | 9 | 8 | 9 | 9 | 8 | 8 | 9 |
| Offer comparison | 9 | 9 | 9 | 10 | 9 | 9 | 9 | 9 |
| Design system | 9 | 10 | 9 | 9 | 8 | 9 | 9 | 9 |
| **Category average** | **9.18** | **9.27** | **9.09** | **9.36** | **9.00** | **8.91** | **9.00** | **9.09** |

The minimum individual score is 8. Typography averages 9.27 and composition averages 9.09, so the numeric gate passes.

### Art-direction findings

- Public and workspace surfaces share the same typographic contrast, cobalt action language, mint verification, amber uncertainty, coral risk, restrained borders, and logical icon geometry.
- Each reviewed viewport has a dominant headline, decision, or work object. Secondary metadata stays visibly subordinate.
- Cards group meaningful decision objects; ordinary page sections and editorial transitions remain unboxed.
- Evidence, source/rule, uncertainty, verification need, and next action have stable visual anatomy across marketing explanations, drawers, detail views, and execution screens.
- Persian headings, line lengths, control order, drawer direction, numeric isolation, and mobile navigation read as independently composed RTL layouts rather than mirrored English.
- The strongest brand moments are already code-native: the homepage decision composition, journey route, evidence card, workspace shell, evidence drawer, and statement canvas.

### Defect found and resolved

The first matrix run found nested `main` landmarks in funding detail and statement workspace after the demo shell became the canonical page `main`. The same pattern existed in onboarding, program detail, CV studio, and research proposal. Those inner work regions are now semantic sections, their CSS selectors were preserved through explicit classes, and a regression test prevents demo modules from reclaiming the shell’s `main`. The repeated 104-case matrix is clean.

## Fixed issues

1. Replaced the demo content wrapper with a real `main` landmark and skip-link target.
2. Added missing data-table captions and header associations.
3. Removed the duplicate design-system ID.
4. Added localized metadata for vision and design-system routes.
5. Added demo `noindex` metadata and exact robots exclusions.
6. Added `x-default` to sitemap alternates.
7. Deferred heavy demo modules and added a localized, polite loading state.
8. Disabled public-to-demo automatic prefetch so dashboard code stays out of public browsing sessions.
9. Removed verified-unused dependencies and resolved the PostCSS advisory.
10. Added regression tests for token contrast, visualization table semantics, demo indexing rules, sitemap alternates, and localized metadata.
11. Removed nested demo `main` landmarks across onboarding, program detail, funding detail, CV, statement, and proposal workspaces.

## Remaining risks and explicit exceptions

1. **Strict JavaScript budget:** 341,740 bytes gzip of initial external scripts exceeds the 170 kB target. Before a public launch, Omid owns a bundle strategy decision with one concrete output: a measured comparison of the current App Router shell against a lighter static marketing shell or framework/runtime configuration.
2. **Web Vitals and assistive-technology certification:** LCP, CLS, and INP were not measured under representative mobile throttling; VoiceOver/NVDA and true 200% browser/text zoom were not completed. Omid owns one output: a CI artifact covering Lighthouse mobile, axe, keyboard-only, screen-reader smoke tests, and 200% zoom on the deployment candidate.
3. **Demo without JavaScript:** public informational routes work from server HTML, but deferred demo module bodies intentionally do not. This is accepted for the noindex product-vision artifact and must be revisited if the demo becomes a production workflow.
4. **Placeholder origin:** canonical, sitemap, and robots output currently use `https://applyjet.example`. Sina owns one output before indexing: the decided public origin plus a reviewed public-claim checklist, followed by repository configuration by Omid.
5. **Automated accessibility tooling:** no axe, pa11y, or equivalent runner is installed. The current evidence is ESLint, bespoke regression tests, browser DOM audits, and manual interaction checks; it is not a formal WCAG conformance claim.

## Verification record

| Command or check | Result |
| --- | --- |
| `npm run lint` | Pass, zero warnings |
| `npm run typecheck` | Pass |
| `npm test` | Pass: 16 files, 84 tests |
| `npm run build` | Pass: 110 static/SSG pages |
| `npm audit --audit-level=moderate` | Pass: zero vulnerabilities |
| Public production crawl | Pass: 60/60 routes |
| Demo indexing crawl | Pass: 44/44 noindex |
| EN/FA semantic browser matrix | Pass with exceptions above |
| Production browser asset isolation | Pass |
| Pre-image EN/FA four-viewport matrix | Pass: 104/104 route cases |
