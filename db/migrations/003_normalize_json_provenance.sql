UPDATE source_records
SET raw_payload = (raw_payload #>> '{}')::jsonb
WHERE jsonb_typeof(raw_payload) = 'string';

UPDATE institution_merge_log
SET evidence = (evidence #>> '{}')::jsonb
WHERE jsonb_typeof(evidence) = 'string';
