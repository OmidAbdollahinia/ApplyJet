# D006: Keep resume processing ephemeral until file security exists

**Status:** Accepted  
**Date:** 2026-08-31  
**Owner:** Omid

## Decision

Accept PDF and DOCX files up to 10 MB for server-side text extraction, but delete the temporary raw file immediately after extraction. Persist only metadata, the checksum, extraction status, and user-reviewed structured fields. Do not offer raw-file retention yet.

## Previous assumption

The accepted plan allowed default deletion with optional retention, provided private storage, encryption, validation, and malware scanning protected retained files.

## New evidence and reasoning

The local environment provides deterministic PDF/DOCX extraction and file-type validation but no malware scanner or production private object store. Retaining unscanned resumes would expand risk without improving the estimator, because the confirmed structured profile remains the source of truth.

## Consequences

- PDF and DOCX prefill works without durable raw-file storage.
- Low-confidence suggestions cannot overwrite confirmed profile values.
- Optional retention stays disabled until malware scanning and private encrypted object storage are implemented and reviewed.
- Account export includes resume-processing metadata, not the deleted binary.

## Affected artifacts

- Resume parsing API and profile review interface.
- Privacy copy, account export, and deletion behavior.
- Deployment checklist in `docs/NEXT_STEPS.md`.
