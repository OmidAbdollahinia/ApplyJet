CREATE TABLE institution_merge_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  survivor_institution_id uuid NOT NULL REFERENCES institutions(id),
  merged_institution_id uuid NOT NULL,
  reason text NOT NULL,
  evidence jsonb NOT NULL,
  merged_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (survivor_institution_id, merged_institution_id)
);

CREATE INDEX institution_merge_log_survivor_idx ON institution_merge_log (survivor_institution_id);
