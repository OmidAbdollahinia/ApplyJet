# Catalog source coverage

Updated: 2026-08-31

## One-screen status

The durable catalog currently publishes **30,509 institutions** and **5,207 linked programs** across **225 country or territory codes**. Global institution discovery is sourced from ROR. Italy is the first country with government-sourced program coverage. DEQAR adds European quality-assurance identity evidence. Records that cannot yet meet the publication minimum remain staged rather than being deleted.

| Source | State | Transfer | Useful result |
| --- | --- | ---: | --- |
| ROR v2.12 | Imported | 36,246,232 bytes | 27,055 active educational institutions |
| MUR USTAT 2023/2024 | Imported | 2,295,389 bytes | 5,207 linked Italian programs after exact identifier reconciliation; 1,118 unknown-level candidates staged |
| DEQAR institutions | Imported | 2,931,558 bytes | 7,770 linked QA records; 1,201 missing-geography records staged |
| Europass QDR DCAT | Manifest + three slices inspected | 102,120 bytes | Italy is absent; sampled Malta, Slovenia, and Sweden ZIP members are all empty |
| Discover Uni | Metadata inspected | No bulk transfer | Current downloadable artifact still needs a size check |

## Current coverage by mandatory field

- University name: global, with 30,509 published canonical records after ROR and DEQAR enrichment and legacy-country duplicate repair.
- Program name linked to a university: 5,207 records, currently Italy-first.
- Study level: bachelor and master coverage from MUR class codes; 1,118 ambiguous or older class codes are staged.
- Requirements, tuition, deadlines, languages, and official program URLs: not broadly available yet and never manufactured.

## Acquisition constraints

- No single source over 50 MB has been downloaded.
- Known source transfer in this acquisition session is approximately 41.7 MB, excluding small metadata requests.
- The 103,064,497-byte DEQAR reports CSV was intentionally not downloaded.
- Raw releases and cached responses live under `var/raw/`, are excluded from Git, and are not returned to browsers.

## Quality observations

- MUR's package metadata implies newer coverage than the API currently contains. The latest populated year found is 2023/2024, so the product labels its freshness accordingly.
- DEQAR repeats some institution IDs for multiple campus locations. The importer groups these source rows and retains all locations in provenance.
- DEQAR rows without a country are useful evidence but cannot be published as institutions under the current mandatory geography rule. They remain staged.
- QDR's sampled country archives currently contain zero-byte JSON-LD members. Empty source artifacts are registered as a source-quality failure rather than interpreted as countries having no programs.
- Entity resolution is conservative: stable ROR/DEQAR identifiers are preferred, and lower-confidence records remain provisional.
- Withdrawn codes `FX`, `HV`, `SU`, `UK`, and `YU` initially prevented valid name/city resolution. A replay-safe migration merged 34 exact duplicates and normalized remaining records to current codes; the DEQAR parser now excludes withdrawn codes.

The machine-readable inspection ledger is [`data/source-registry.json`](../data/source-registry.json).
