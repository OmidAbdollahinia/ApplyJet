# Design System

## Direction

Apply Jet is an editorial evidence instrument: cinematic depth introduces the promise on public surfaces, while quiet precision supports reading and decisions inside the product. Midnight establishes focus, cobalt marks primary action or current position, mint marks verified progress, amber marks uncertainty or attention, coral marks material risk, and lavender marks future or exploratory capability.

## Implementation rules

- Tokens live as CSS variables in `app/globals.css`.
- Use shared `.btn`, `.card`, `.panel`, `.status`, `.notice`, and layout primitives.
- Do not use color alone to communicate meaning; pair it with text or an icon.
- Directional icons use `.rtl-flip` when their semantic direction must mirror.
- Focus is visible, tap targets are comfortable, and reduced-motion preferences disable transitions.
- Dense product screens use progressive disclosure; public pages preserve generous reading rhythm.

## Foundation

- English uses Geist Sans; Persian uses Vazirmatn; source IDs, dates, and compact numeric metadata use Geist Mono.
- Only weights 400, 500, 600, and 700 are bundled. Font license details live in `docs/FONT_LICENSES.md`.
- The spacing scale is based on 4px and exposed through CSS variables.
- Public content is constrained to 1200px, wide visuals to 1360px, reading columns to 720px, and dashboard content to 1440px.
- Persian display type is optically scaled to 92% of its paired English role, keeps normal letter spacing, and uses more generous line height.
- Routine dashboard surfaces use no shadow or level 1; level 2 is reserved for public floating compositions; overlays use the overlay depth token.

The rendered reference lives at `/en/design-system` and `/fa/design-system`.
