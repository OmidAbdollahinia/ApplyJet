#!/usr/bin/env node

import { closeDatabase, sql } from "./common.mjs";

const [counts] = await sql`
  SELECT
    (SELECT count(*)::int FROM institutions WHERE operating_status <> 'merged') AS institutions,
    (SELECT count(*)::int FROM programs) AS programs,
    (SELECT count(*)::int FROM programs p JOIN institutions i ON i.id = p.institution_id WHERE i.operating_status <> 'merged') AS linked_programs,
    (SELECT count(*)::int FROM programs p LEFT JOIN institutions i ON i.id = p.institution_id WHERE i.id IS NULL OR i.operating_status = 'merged') AS orphan_programs,
    (SELECT count(*)::int FROM source_records WHERE resolution_status LIKE 'staged%') AS staged,
    (SELECT count(*)::int FROM ingestion_runs WHERE status = 'failed') AS failed_runs
`;
const countries = await sql`
  SELECT i.country_code, count(DISTINCT i.id)::int AS institutions, count(p.id)::int AS programs
  FROM institutions i
  LEFT JOIN programs p ON p.institution_id = i.id
  WHERE i.operating_status <> 'merged'
  GROUP BY i.country_code
  ORDER BY programs DESC, institutions DESC
`;
const runs = await sql`
  SELECT s.source_key, r.release_id, r.status, r.transferred_bytes, r.raw_record_count, r.published_record_count, r.completed_at
  FROM ingestion_runs r
  JOIN source_datasets s ON s.id = r.source_dataset_id
  ORDER BY r.started_at DESC
`;
console.log(JSON.stringify({ counts, countries, runs }, null, 2));
await closeDatabase();
