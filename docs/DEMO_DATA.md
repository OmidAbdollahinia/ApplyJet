# Demo Data

`data/demo.ts` is the canonical local sample dataset. It exports `dataMode: "illustrative-demo"`, 15 fictionalized program records, 10 illustrative funding records, and Sara Mohammadi’s editable sample profile.

`data/catalog.ts` is the canonical fixture dataset for isolated catalog, profile, and estimator tests. It contains fictional universities, programs across all four supported higher-education levels, structured requirements, provenance, and an editable profile. Every consequential record carries `dataMode: "illustrative-demo"`. Runtime catalog routes now use PostgreSQL source records; these fixtures must never be presented as live catalog data.

No date, tuition value, requirement, eligibility result, source, or funding benefit should be treated as current. Avoid accidentally making fictional institutions appear operational by always retaining nearby demo disclosure.

New mock records must include varied outcomes, provenance state, uncertainty, and a concrete next action. Never add an admission probability.
