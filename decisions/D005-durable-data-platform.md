# D005: Activate the durable catalog data platform

**Status:** Accepted  
**Date:** 2026-08-31  
**Owner:** Omid

## Decision

Proceed beyond the illustrative catalog slice into a durable PostgreSQL-backed data platform and real-source ingestion, while preserving bandwidth, legal-reuse, provenance, and reversible-import controls.

## Previous assumption

Production architecture and live integrations were deferred, and D004 authorized only an illustrative technical slice.

## New evidence and instruction

Omid explicitly instructed the team to continue through the accepted catalog-and-estimator plan until completion. Source inspection also established that the current ROR dump is below the agreed download gate, DEQAR institutions are small, and MUR exposes course-level Italian data through a targeted API.

## Consequences

- PostgreSQL becomes the active canonical store rather than a future boundary.
- Real source records may replace illustrative records after passing publication checks.
- Raw source data remains private and outside Git.
- The 50 MB single-download and 200 MB acquisition-session approval gates remain in force.
- Hosted infrastructure, external identity providers, encrypted object storage, and malware scanning remain deployment decisions rather than assumptions.

## Affected artifacts

- Miro: mark Intelligence Layer catalog ingestion as active implementation.
- Notion: create the data-platform epic and source-by-source ingestion tasks.
- GitHub: database service, migrations, source registry, ingestion scripts, repositories, API routes, data-quality reports, and tests.
