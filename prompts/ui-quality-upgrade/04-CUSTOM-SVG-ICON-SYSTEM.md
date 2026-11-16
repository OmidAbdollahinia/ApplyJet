# Step 04 — Bespoke SVG Icon System

```text
Create a bespoke Apply Jet SVG icon system. This replaces generic third-party icons in primary navigation, product-system identity, evidence states, and signature actions.

Do not use Nano Banana or raster generation for functional icons. Icons must be code-native SVG so they remain sharp, themeable, accessible, and reversible in RTL.

Visual construction rules:
- Base grid: 24 × 24.
- Compact grid: derive 16 × 16 optically; do not merely scale every path.
- Standard stroke: 1.75px at 24px.
- Emphasized stroke: 2px only for the brand mark and selected journey position.
- Stroke caps and joins: round.
- Minimum internal gap: 2px.
- Default corner character: 2px optical radius.
- Draw primarily on half-pixel coordinates where this keeps strokes crisp.
- Icons use currentColor.
- No embedded fills except status dots, selected states, and the brand mark.
- Avoid generic emoji-like silhouettes, literal clip art, and unnecessary detail.

Create a recognizable family motif: a controlled forward route that moves through or connects evidence points. Use that motif selectively in journey, evidence, discovery, decision, and brand icons. Do not force it into every utility icon.

Brand mark:
- Design an original Apply Jet mark using one forward route, two evidence points, and one lifted trajectory.
- It may subtly suggest a wing or movement, but must not be a generic airplane glyph.
- It must remain recognizable at 20px and balanced inside a 32px rounded-square app tile.
- Produce monochrome, cobalt, reversed-white, and app-tile variants as SVG components.
- Do not imitate airline logos or existing education brands.

Required signature icons:
- strategy-engine;
- application-studio;
- application-manager;
- intelligence-layer;
- applicant-profile;
- readiness;
- program-discovery;
- eligibility;
- funding;
- portfolio;
- supervisor;
- evidence;
- provenance;
- document-vault;
- document-matrix;
- narrative;
- recommendation-letter;
- research-proposal;
- deadline;
- application-status;
- final-audit;
- decision-support;
- reapplication;
- human-review.

Required status icons:
- verified;
- eligible;
- likely-eligible;
- conditional;
- missing-evidence;
- ambiguous;
- not-eligible;
- warning;
- risk;
- future;
- simulated;
- source-external.

Required utility icons:
- search;
- command;
- close;
- menu;
- chevron-inline-start;
- chevron-inline-end;
- expand;
- collapse;
- filter;
- sort;
- grid-view;
- list-view;
- map-view;
- compare;
- bookmark;
- notification;
- calendar;
- upload;
- download;
- more;
- language;
- user;
- settings;
- help.

Implementation architecture:
- Store icons under components/icons/.
- Export every icon through one typed index.
- Provide a shared IconProps type supporting size, strokeWidth, decorative, title, and className.
- Decorative icons render aria-hidden=true and focusable=false.
- Meaningful standalone icon buttons receive their accessible name from the button, not an SVG title alone.
- Directional icons use logical start/end components or an explicit RTL transform. Do not mirror neutral icons.
- Do not ship one giant SVG sprite that blocks tree-shaking.

Usage rules:
- Signature Apply Jet icons are mandatory for primary navigation and major product concepts.
- Generic utility icons may remain from Lucide temporarily only when a bespoke version is not listed above; document each remaining exception.
- Never place an icon beside text if it adds no recognition or state value.
- Standard icon sizes: 16px compact UI, 20px navigation, 24px default, 32px feature, 48px empty state.
- Icon-only buttons: 40 × 40 desktop and 44 × 44 touch.
- Keep 8px between a 16–20px icon and its label.

Create /en/design-system and /fa/design-system sections showing:
- construction grid;
- brand mark variants;
- all signature icons;
- all status icons with labels;
- utility icons;
- 16, 20, 24, and 32px rendering tests;
- light, dark, selected, disabled, and RTL examples;
- correct and incorrect usage.

Acceptance criteria:
- No primary Apply Jet product concept uses an off-the-shelf icon.
- Icons share visibly consistent stroke, corner, proportion, and optical weight.
- Every icon remains legible at its minimum intended size.
- Directional behavior is correct in Persian.
- No accessibility regression or duplicate SVG IDs exists.
- Add focused tests for export availability and RTL directional behavior.

Run visual and automated verification and commit the icon system separately.
```

