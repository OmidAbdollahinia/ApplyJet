# Apply Jet Icon System

## Decision

Apply Jet uses a code-native SVG icon family for brand identity, primary navigation, product concepts, evidence states, status, and utility actions. No third-party icon library remains in the application.

## Construction

- Standard grid: 24×24 with 1.75px rounded strokes.
- Compact grid: 16×16 with optically redrawn utility and status paths at 1.5px.
- Emphasized stroke: 2px only for the brand route, strategy, decision, and material-risk emphasis.
- Color: `currentColor`; fills are limited to evidence points, status dots, and the brand tile.
- Family motif: a controlled forward route passing through two evidence points, used selectively for journey, discovery, evidence, decision, and brand concepts.
- No SVG IDs or shared sprite are used. Icons remain tree-shakeable React components.

## Architecture

- `components/icons/core.tsx`: shared `IconProps`, accessibility behavior, and typed icon factory.
- `components/icons/brand-marks.tsx`: monochrome, cobalt, reversed-white, and app-tile marks.
- `components/icons/signature.tsx`: product and applicant-journey concepts.
- `components/icons/status.tsx`: evidence and decision states with compact geometry.
- `components/icons/utility.tsx`: interface actions, including logical directional icons.
- `components/icons/index.ts`: the typed public export and design-system catalogs.

## Accessibility and RTL

- Icons are decorative by default and render with `aria-hidden="true"` and `focusable="false"`.
- A meaningful non-decorative icon may receive `decorative={false}` and `title`, but icon-only buttons must still own their accessible name through the button.
- Logical start/end icons carry `data-directional="logical"` and mirror under the document's RTL direction. Neutral icons never mirror.
- Standard sizes are 16px for compact UI, 20px for navigation, 24px default, 32px feature, and 48px empty state.

## Third-party exceptions

None. The previous Lucide dependency was removed after all remaining functional uses were migrated or deleted when they added no recognition value.
