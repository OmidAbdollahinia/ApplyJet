# D004: Build a reversible catalog and estimator technical slice

**Status:** Accepted  
**Date:** 2026-08-31  
**Owners:** Omid

## Decision

Implement a production-shaped but illustrative university catalog, applicant profile, and transparent admissions-estimator slice without treating it as an MVP selection or authorizing live data integrations.

## Context

The prior repository decision deferred production architecture and kept the website as a static product-vision demo. Omid subsequently accepted a detailed plan for a global university directory, Europe-first program catalog, saved profile contract, and transparent estimator, then explicitly requested implementation.

The new instruction is sufficient to build and test the technical seams. It is not evidence that the founders have selected the launch country, segment, degree level, business model, or final production stack.

## Alternatives

1. Reject implementation until the complete venture-building stage changes.
2. Build live integrations, authentication, and production persistence immediately.
3. Build a reversible vertical slice with representative data, APIs, schema, UI, and tests.

## Rationale

The third option exposes the hidden labor and data contracts early without fabricating live coverage or forcing a premature production commitment. It provides a concrete artifact for the technical-feasibility matrix and founder review.

## Consequences

- Positive: university and program search, profile intake, provenance, scoring, and API contracts can now be inspected end to end.
- Positive: the PostgreSQL schema and repository seams make later live adapters replaceable.
- Negative: records, persistence, resume extraction, and outcomes remain illustrative rather than operational.
- New risk: the polished vertical slice may be mistaken for current university data or a chosen MVP; all consequential surfaces must retain the sample disclosure.

## Reversal conditions

Reverse or supersede this decision if founder review rejects the catalog/estimator direction, if operational evidence indicates a different first system, or if the final infrastructure cannot preserve provenance and deterministic scoring history.

## Affected artifacts

- Miro: add the catalog → profile → transparent estimate flow to the Intelligence Layer map.
- Notion: create one technical-spike record linking this decision and the implementation; do not create a production-launch project yet.
- GitHub: `docs/CATALOG_ESTIMATOR.md`, `db/schema.sql`, catalog APIs, bilingual catalog/profile/estimator routes, and focused tests.

