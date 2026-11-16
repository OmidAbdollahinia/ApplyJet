CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TABLE IF NOT EXISTS schema_migrations (
  version text PRIMARY KEY,
  applied_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE source_datasets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_key text NOT NULL UNIQUE,
  name text NOT NULL,
  canonical_url text NOT NULL,
  license text,
  attribution text,
  access_method text NOT NULL,
  country_scope text[] NOT NULL DEFAULT '{}',
  level_scope text[] NOT NULL DEFAULT '{}',
  expected_bytes bigint,
  actual_bytes bigint,
  release_id text,
  etag text,
  checksum text,
  last_modified_at timestamptz,
  last_inspected_at timestamptz,
  last_imported_at timestamptz,
  parser_version text,
  terms_status text NOT NULL DEFAULT 'unreviewed',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE ingestion_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_dataset_id uuid NOT NULL REFERENCES source_datasets(id),
  release_id text,
  status text NOT NULL,
  transferred_bytes bigint NOT NULL DEFAULT 0,
  raw_record_count bigint NOT NULL DEFAULT 0,
  published_record_count bigint NOT NULL DEFAULT 0,
  parser_version text NOT NULL,
  schema_fingerprint text,
  error_summary text,
  started_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  UNIQUE (source_dataset_id, release_id, parser_version)
);

CREATE TABLE institutions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canonical_name text NOT NULL CHECK (length(trim(canonical_name)) > 0),
  normalized_name text NOT NULL,
  country_code char(2) NOT NULL,
  city text,
  website text,
  domains text[] NOT NULL DEFAULT '{}',
  institution_type text,
  operating_status text NOT NULL DEFAULT 'unknown',
  completeness numeric(4,3) NOT NULL DEFAULT 0,
  identity_confidence numeric(4,3) NOT NULL DEFAULT 0,
  last_sourced_at timestamptz,
  last_verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (normalized_name, country_code, city)
);

CREATE INDEX institutions_name_trgm_idx ON institutions USING gin (normalized_name gin_trgm_ops);
CREATE INDEX institutions_country_idx ON institutions (country_code);

CREATE TABLE institution_aliases (
  institution_id uuid NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
  alias text NOT NULL,
  normalized_alias text NOT NULL,
  language_code text,
  PRIMARY KEY (institution_id, normalized_alias)
);

CREATE INDEX institution_aliases_trgm_idx ON institution_aliases USING gin (normalized_alias gin_trgm_ops);

CREATE TABLE institution_identifiers (
  institution_id uuid NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
  scheme text NOT NULL,
  value text NOT NULL,
  source_dataset_id uuid REFERENCES source_datasets(id),
  PRIMARY KEY (scheme, value)
);

CREATE TABLE programs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id uuid NOT NULL REFERENCES institutions(id),
  canonical_title text NOT NULL CHECK (length(trim(canonical_title)) > 0),
  normalized_title text NOT NULL,
  original_title text,
  study_level text NOT NULL CHECK (study_level IN ('short_cycle', 'bachelor', 'master', 'doctorate')),
  credential text,
  field_code text,
  field_label text,
  city text,
  delivery_mode text,
  languages text[] NOT NULL DEFAULT '{}',
  duration_months integer,
  credits numeric,
  tuition_annual_eur numeric,
  official_url text,
  operating_status text NOT NULL DEFAULT 'unknown',
  completeness numeric(4,3) NOT NULL DEFAULT 0,
  freshness numeric(4,3) NOT NULL DEFAULT 0,
  resolution_confidence numeric(4,3) NOT NULL DEFAULT 0,
  last_sourced_at timestamptz,
  last_verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (institution_id, normalized_title, study_level, city)
);

CREATE INDEX programs_title_trgm_idx ON programs USING gin (normalized_title gin_trgm_ops);
CREATE INDEX programs_filters_idx ON programs (study_level, field_code, delivery_mode);
CREATE UNIQUE INDEX programs_identity_idx ON programs (institution_id, normalized_title, study_level, COALESCE(city, ''));

CREATE TABLE qualifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  study_level text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE program_qualifications (
  program_id uuid NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  qualification_id uuid NOT NULL REFERENCES qualifications(id) ON DELETE CASCADE,
  PRIMARY KEY (program_id, qualification_id)
);

CREATE TABLE program_requirements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id uuid NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  requirement_type text NOT NULL,
  label text NOT NULL,
  is_hard boolean NOT NULL DEFAULT false,
  operator text,
  value jsonb,
  scale numeric,
  unit text,
  applicable_to text NOT NULL DEFAULT 'all',
  effective_intake text,
  evidence_strength numeric(4,3) NOT NULL DEFAULT 0,
  source_record_id uuid,
  last_verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE source_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_dataset_id uuid NOT NULL REFERENCES source_datasets(id),
  ingestion_run_id uuid REFERENCES ingestion_runs(id),
  source_record_key text NOT NULL,
  record_kind text NOT NULL,
  raw_payload jsonb NOT NULL,
  institution_id uuid REFERENCES institutions(id),
  program_id uuid REFERENCES programs(id),
  qualification_id uuid REFERENCES qualifications(id),
  resolution_status text NOT NULL DEFAULT 'unresolved',
  resolution_confidence numeric(4,3) NOT NULL DEFAULT 0,
  retrieved_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (source_dataset_id, source_record_key, ingestion_run_id)
);

ALTER TABLE program_requirements ADD CONSTRAINT program_requirements_source_fk FOREIGN KEY (source_record_id) REFERENCES source_records(id);

CREATE TABLE user_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  normalized_email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  display_name text NOT NULL,
  email_verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz
);

CREATE TABLE user_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES user_accounts(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX user_sessions_account_idx ON user_sessions (account_id);
CREATE INDEX user_sessions_expiry_idx ON user_sessions (expires_at);

CREATE TABLE applicant_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES user_accounts(id) ON DELETE CASCADE,
  display_name text NOT NULL,
  target_levels text[] NOT NULL DEFAULT '{}',
  target_fields text[] NOT NULL DEFAULT '{}',
  destination_country_codes text[] NOT NULL DEFAULT '{}',
  preferred_languages text[] NOT NULL DEFAULT '{}',
  citizenship_country_code char(2),
  residency_country_code char(2),
  education jsonb NOT NULL DEFAULT '[]',
  tests jsonb NOT NULL DEFAULT '[]',
  experience jsonb NOT NULL DEFAULT '{}',
  preferences jsonb NOT NULL DEFAULT '{}',
  completeness numeric(4,3) NOT NULL DEFAULT 0,
  confirmed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (account_id)
);

CREATE TABLE resume_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES user_accounts(id) ON DELETE CASCADE,
  storage_key text NOT NULL UNIQUE,
  original_filename text NOT NULL,
  media_type text NOT NULL,
  byte_size bigint NOT NULL CHECK (byte_size >= 0 AND byte_size <= 10485760),
  sha256 text NOT NULL,
  malware_scan_status text NOT NULL DEFAULT 'pending',
  retention_mode text NOT NULL DEFAULT 'delete_after_extraction',
  extracted_fields jsonb,
  deleted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE estimate_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_profile_id uuid NOT NULL REFERENCES applicant_profiles(id) ON DELETE CASCADE,
  profile_snapshot jsonb NOT NULL,
  scoring_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE estimate_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  estimate_run_id uuid NOT NULL REFERENCES estimate_runs(id) ON DELETE CASCADE,
  program_id uuid NOT NULL REFERENCES programs(id),
  program_snapshot jsonb NOT NULL,
  fit_band text NOT NULL,
  match_score numeric,
  confidence text NOT NULL,
  confidence_score numeric(4,3) NOT NULL,
  evidence_coverage numeric(4,3) NOT NULL,
  explanation jsonb NOT NULL,
  evidence_snapshot jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE application_outcomes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_profile_id uuid NOT NULL REFERENCES applicant_profiles(id) ON DELETE CASCADE,
  program_id uuid NOT NULL REFERENCES programs(id),
  intake text NOT NULL,
  application_date date,
  status text NOT NULL,
  funding_result text,
  consent_to_anonymized_analysis boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE correction_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid,
  institution_id uuid REFERENCES institutions(id),
  program_id uuid REFERENCES programs(id),
  description text NOT NULL,
  status text NOT NULL DEFAULT 'pending_review',
  created_at timestamptz NOT NULL DEFAULT now()
);
