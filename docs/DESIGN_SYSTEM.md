# Design System

## Direction

Apply Jet combines a midnight foundation, cobalt action color, mint success signal, restrained amber/coral warnings, off-white product surfaces, and lavender future states. The tone is precise, calm, ambitious, and warm.

## Implementation rules

- Tokens live as CSS variables in `app/globals.css`.
- Use shared `.btn`, `.card`, `.panel`, `.status`, `.notice`, and layout primitives.
- Do not use color alone to communicate meaning; pair it with text or an icon.
- Directional icons use `.rtl-flip` when their semantic direction must mirror.
- Focus is visible, tap targets are comfortable, and reduced-motion preferences disable transitions.
- Dense product screens use progressive disclosure; public pages preserve generous reading rhythm.

The rendered reference lives at `/en/design-system` and `/fa/design-system`.
