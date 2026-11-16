# Catalog and transparent estimator

## One-screen status

**Decision:** the accepted local catalog-and-estimator plan is implemented end to end.  
**Catalog:** PostgreSQL publishes 30,509 source-backed institutions and 5,207 linked Italian programs.  
**Applicant workflow:** accounts, sessions, structured profiles, PDF/DOCX prefill, saved estimates, outcome reporting, export, deletion, and corrections persist locally.  
**Estimator:** deterministic fit bands, confidence, unknowns, reasons, and evidence snapshots; never admission probabilities.  
**Still external:** public hosting, production identity/email, malware-scanned resume retention, more country-program sources, broadly verified requirements, and enough consented outcomes for calibration.

Illustrative workflows elsewhere in the product remain separate and keep `dataMode: "illustrative-demo"`.

## Runtime routes

| Route | Purpose |
|---|---|
| `/en/catalog`, `/fa/catalog` | Live university/program search, filters, coverage, and cursor pagination |
| `/[locale]/catalog/universities/[id]` | University identity, provenance, and every linked program |
| `/[locale]/catalog/programs/[id]` | Program fields, missing-data state, source links, requirements, and next action |
| `/en/account`, `/fa/account` | Register, sign in/out, export, and account deletion |
| `/en/profile`, `/fa/profile` | Confirmed structured profile and review-first resume prefill |
| `/en/estimator`, `/fa/estimator` | Source-backed candidate matching with fit band and separate confidence |
| `/en/history`, `/fa/history` | Saved estimate runs and consented application outcomes |

All routes remain noindexed while this is a local product-vision build.

## Persistence and provenance

PostgreSQL is the canonical store. `db/schema.sql` plus ordered files in `db/migrations/` create and evolve:

- source datasets, ingestion runs, immutable source records, institutions, aliases, identifiers, programs, qualifications, and structured requirements;
- accounts, hashed sessions, applicant profiles, resume-processing metadata, estimate runs/results, outcomes, corrections, and merge audit records.

Imports are idempotent by source, release, and parser version. Raw releases remain under private, Git-ignored `var/raw/`; raw payloads are never sent to the browser. Published fields retain source evidence and alternatives are not destroyed by canonicalization.

## API surface

Catalog:

- `GET /api/v1/universities`
- `GET /api/v1/universities/{id}`
- `GET /api/v1/universities/{id}/programs`
- `GET /api/v1/programs`
- `GET /api/v1/programs/{id}`
- `GET /api/v1/catalog/coverage`

Account and applicant data:

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/session`
- `GET/POST/PATCH/DELETE /api/v1/applicant-profile`
- `POST /api/v1/resumes/parse`
- `GET /api/v1/account/export`
- `DELETE /api/v1/account`

Estimation and feedback:

- `GET/POST /api/v1/estimates`
- `GET /api/v1/estimates/{id}`
- `GET/POST /api/v1/application-outcomes`
- `POST /api/v1/corrections`

Catalog lists use cursor pagination. Account-owned endpoints require the opaque HTTP-only session cookie and enforce ownership.

## Resume and privacy behavior

- Binary upload accepts PDF and DOCX up to 10 MB.
- PDF signatures and DOCX ZIP structure are validated; DOCX traversal paths are rejected.
- Extraction runs in an isolated temporary directory.
- Suggested values include confidence and require review.
- Confirmed profile values are never silently replaced.
- Because no malware scanner or private production object store is configured, the raw file is deleted immediately and only processing metadata is retained.
- Complete account deletion cascades through profile, estimate, outcome, correction, session, and resume metadata.
- Account export returns all account-owned structured data.

Decision record: `decisions/D006-ephemeral-resume-processing.md`.

## Scoring behavior

1. Select requirements applicable to the program and applicant category.
2. Evaluate known hard requirements first; a confirmed hard failure returns `ineligible`.
3. Missing applicant or program evidence returns `unknown`, never `failed`.
4. Calculate level-specific match from academic, subject, language, tests, experience/research, and doctoral-supervisor components.
5. Return `insufficient_data` below 40% relevant evidence coverage or when no scored component exists.
6. Calculate confidence separately from evidence coverage, source authority, freshness, and resolution certainty.
7. Persist profile, program, source, evidence, result, and scoring-version snapshots for reproducibility.

The optional numeric value is a **match score**, not an admission probability. Sparse current MUR records correctly return `insufficient_data` with the missing requirements named.

## Local setup

```bash
npm install
npm run db:up
npm run db:migrate
npm run dev
```

The local database URL is documented in `.env.example`. Imported raw source files are intentionally not committed. Source-specific import commands are:

```bash
npm run data:ingest:ror -- --file=/absolute/path/to/ror-data.zip
npm run data:ingest:mur
npm run data:ingest:deqar -- --file=/absolute/path/to/deqar-institutions.csv
npm run data:reconcile:italy -- --file=/absolute/path/to/deqar-institutions.csv
npm run data:report
```

Inspect every new direct distribution before download:

```bash
npm run source:inspect -- https://example.org/direct-distribution.csv
```

The inspector uses metadata first, falls back to a one-byte range request, caps validation samples at 5 MB, and requires approval for unknown sizes or files above 50 MB. Cumulative session transfer above 200 MB also requires approval. Current measured coverage and blockers are in `docs/SOURCE_COVERAGE.md`.

## Verification

```bash
npm run lint
npm run typecheck
npm test -- --maxWorkers=1 --testTimeout=20000
npm run build
```

The serialized test command is the deterministic local gate on resource-constrained machines. The standard parallel suite contains the same tests but may hit environmental timeouts when other development processes are active.

Browser QA covers live search ranking, geography filters, source disclosure, full university program lists, sparse requirement states, Persian RTL, and account entry points. API QA covers an authenticated profile → estimate → export → deletion lifecycle against imported data.

## Known external blockers—not hidden TODOs

- QDR sampled country archives contain zero-byte members upstream; publishing zero records would be false evidence.
- Discover Uni’s current direct artifact and byte size remain unresolved, so the bandwidth policy forbids starting the bulk transfer.
- Current detailed programs are Italy-first and only bachelor/master because that is what the usable MUR slice supports.
- Requirements, tuition, deadlines, languages, and official program URLs are sparse. The UI says “Not available,” and the estimator treats them as unknown.
- A public beta still needs hosted secrets, managed PostgreSQL, production identity/email, rate limits, monitoring, backups, malware scanning, and private object storage.
