-- Repair institution geography created by Intl.DisplayNames accepting withdrawn
-- ISO 3166 country codes. Merge an exact canonical duplicate when one exists;
-- otherwise retain the record and replace only its country code.

CREATE TEMP TABLE legacy_country_map (
  legacy_code char(2) PRIMARY KEY,
  current_code char(2) NOT NULL
) ON COMMIT DROP;

INSERT INTO legacy_country_map (legacy_code, current_code) VALUES
  ('FX', 'FR'),
  ('HV', 'BF'),
  ('SU', 'RU'),
  ('UK', 'GB'),
  ('YU', 'RS');

CREATE TEMP TABLE institution_country_merges ON COMMIT DROP AS
SELECT DISTINCT ON (legacy.id)
  legacy.id AS old_id,
  current.id AS target_id,
  legacy.country_code AS legacy_code,
  current.country_code AS current_code
FROM institutions legacy
JOIN legacy_country_map mapping ON mapping.legacy_code = legacy.country_code
JOIN institutions current
  ON current.country_code = mapping.current_code
 AND current.normalized_name = legacy.normalized_name
 AND current.city IS NOT DISTINCT FROM legacy.city
 AND current.id <> legacy.id
WHERE legacy.operating_status <> 'merged'
  AND current.operating_status <> 'merged'
ORDER BY legacy.id, current.identity_confidence DESC, current.completeness DESC, current.id;

INSERT INTO institution_aliases (institution_id, alias, normalized_alias, language_code)
SELECT merges.target_id, aliases.alias, aliases.normalized_alias, aliases.language_code
FROM institution_country_merges merges
JOIN institution_aliases aliases ON aliases.institution_id = merges.old_id
ON CONFLICT DO NOTHING;

INSERT INTO institution_aliases (institution_id, alias, normalized_alias)
SELECT merges.target_id, institutions.canonical_name, institutions.normalized_name
FROM institution_country_merges merges
JOIN institutions ON institutions.id = merges.old_id
ON CONFLICT DO NOTHING;

UPDATE institutions target
SET domains = ARRAY(
      SELECT DISTINCT domain
      FROM unnest(target.domains || legacy.domains) AS domain
      WHERE domain <> ''
    ),
    website = COALESCE(target.website, legacy.website),
    completeness = GREATEST(target.completeness, legacy.completeness),
    last_sourced_at = GREATEST(target.last_sourced_at, legacy.last_sourced_at),
    updated_at = now()
FROM institution_country_merges merges
JOIN institutions legacy ON legacy.id = merges.old_id
WHERE target.id = merges.target_id;

-- A stable identifier value belongs to one institution. Move it unless the
-- canonical target already has that exact identifier.
DELETE FROM institution_identifiers old_identifier
USING institution_country_merges merges, institution_identifiers target_identifier
WHERE old_identifier.institution_id = merges.old_id
  AND target_identifier.institution_id = merges.target_id
  AND target_identifier.scheme = old_identifier.scheme
  AND target_identifier.value = old_identifier.value;

UPDATE institution_identifiers identifiers
SET institution_id = merges.target_id
FROM institution_country_merges merges
WHERE identifiers.institution_id = merges.old_id;

UPDATE programs programs
SET institution_id = merges.target_id,
    updated_at = now()
FROM institution_country_merges merges
WHERE programs.institution_id = merges.old_id;

UPDATE source_records records
SET institution_id = merges.target_id
FROM institution_country_merges merges
WHERE records.institution_id = merges.old_id;

INSERT INTO institution_merge_log (survivor_institution_id, merged_institution_id, reason, evidence)
SELECT target_id, old_id, 'legacy_country_code_exact_name_city',
  jsonb_build_object(
    'confidence', 0.98,
    'legacyCountryCode', legacy_code,
    'currentCountryCode', current_code
  )
FROM institution_country_merges
ON CONFLICT DO NOTHING;

UPDATE institutions legacy
SET operating_status = 'merged',
    updated_at = now()
FROM institution_country_merges merges
WHERE legacy.id = merges.old_id;

UPDATE institutions institution
SET country_code = mapping.current_code,
    updated_at = now()
FROM legacy_country_map mapping
WHERE institution.country_code = mapping.legacy_code
  AND institution.operating_status <> 'merged';
