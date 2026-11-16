# Apply Jet Product-Vision Demo — Implementation Plan

## One-screen decision

Build a bilingual, static-first product-vision prototype inside this repository while preserving the current venture-building stage and its open decisions. The prototype is an **exploratory artifact**, not production architecture, an MVP selection, or a committed roadmap.

The first coherent release will make the complete applicant journey visible, with the deepest interactions around applicant phases 0–2: profile, readiness, discovery, eligibility, funding, portfolio, documents, and application planning. Later applicant phases remain navigable product-vision surfaces with deterministic sample states.

## Current assumption and scope status

- **Current decision:** preserve broad exploration before selecting an MVP.
- **Reason for this build:** create a credible, reusable product-vision reference that makes the whole service system tangible.
- **Status:** exploratory demo requested by the founders; not a new strategic decision.
- **Non-goals:** live admissions data, real AI agents, scraping, university integrations, submissions, legal advice, fabricated probabilities, production infrastructure, or promises that a shown workflow will ship in year one.

## Product architecture

```text
Localized public site
  → applicant journey and four product systems
  → topic and audience pages
  → guides and trust content

Interactive local demo
  → onboarding and canonical applicant profile
  → dashboard and journey navigation
  → strategy, funding, studio, manager, decision modules
  → explainability through a shared evidence drawer

Founder vision mode
  → user problem ↔ input ↔ output ↔ AI/human/data/risk mapping
  → explicit demo/real boundary
```

## Technical approach

- Next.js App Router, React, TypeScript, and Tailwind CSS.
- Locale-prefixed routes for exactly `en` and `fa`, with server-rendered dictionaries and correct `lang`/`dir`.
- CSS-variable design tokens and a small reusable component layer.
- Deterministic TypeScript mock data with `dataMode: "illustrative-demo"`.
- Client state only for onboarding, filtering, saved items, comparisons, drawers, tours, and command palette; persisted locally where useful.
- Metadata helpers, sitemap, robots, structured data, canonical links, and language alternates.
- Vitest for logic/components and Playwright smoke coverage where practical.

## Delivery sequence

1. Establish the application shell, localization, tokens, mock data, and core UI.
2. Build the public homepage and reusable public-page system, then the required route set.
3. Build onboarding and the dashboard shell; deepen the strategy, funding, studio, and manager interactions.
4. Add design-system and founder-vision references.
5. Add SEO, accessibility, responsive behavior, reduced motion, tests, and documentation.
6. Run lint, typecheck, tests, production build, and visual route checks in both directions.

## Attention-safe implementation boundaries

- Keep one primary navigation model across the product.
- Surface current position, next action, risk, pending decision, and evidence before secondary detail.
- Use progressive disclosure for long requirements and provenance.
- Never show a numeric admission probability.
- Mark simulated analysis and illustrative records at the point of use.
- Keep visa and housing absent from workflows and comparisons.

## Affected repository artifacts

- New application code and assets at the repository root.
- New stable implementation documentation under `docs/`.
- `README.md` gains run and verification instructions without removing venture context.
- `AGENTS.md` gains demo-specific implementation constraints while retaining existing operating instructions.

## Source-of-truth note

This GitHub implementation is the canonical code and agent-readable product reference. It does not replace Miro as the visual brainstorming front door or Notion as the sprint/backlog system. Any product decision discovered through the prototype should be proposed in Notion and recorded in `decisions/` only after founder acceptance.

## 2026-08-31 founder-directed data-platform implementation

Omid first accepted the reversible slice in `decisions/D004-catalog-estimator-technical-slice.md`, then explicitly authorized the durable implementation in `decisions/D005-durable-data-platform.md`. PostgreSQL is now active locally; ROR, MUR, and DEQAR records are imported with immutable provenance; catalog search is source-backed; and account profiles, estimate snapshots, corrections, and outcomes persist in PostgreSQL. The build remains an exploratory product-vision artifact rather than an MVP choice or production rollout. Hosted identity, object storage, malware-scanned file retention, calibrated admission probabilities, and automated university integrations remain outside the current commitment.
