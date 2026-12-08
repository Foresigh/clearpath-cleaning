-- Clear Path — database schema.
-- Idempotent: safe to run on every deploy (scripts/migrate.mjs does exactly that).
-- Requires PostgreSQL 13+ for the built-in gen_random_uuid().

-- ── Jobs ─────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS jobs (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             text NOT NULL UNIQUE,
  title            text NOT NULL,
  location         text NOT NULL DEFAULT '',
  employment_type  text NOT NULL DEFAULT 'part-time'
                   CHECK (employment_type IN ('full-time', 'part-time', 'contract', 'seasonal')),
  schedule         text NOT NULL DEFAULT '',
  pay_range        text,
  summary          text NOT NULL DEFAULT '',
  description      text NOT NULL DEFAULT '',
  responsibilities text[] NOT NULL DEFAULT '{}',
  requirements     text[] NOT NULL DEFAULT '{}',
  status           text NOT NULL DEFAULT 'draft'
                   CHECK (status IN ('draft', 'open', 'closed')),
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  published_at     timestamptz
);

CREATE INDEX IF NOT EXISTS jobs_status_idx ON jobs (status);

-- ── Applications ─────────────────────────────────────────────────────────────
-- job_id NULL = general application (or the job was later deleted).
CREATE TABLE IF NOT EXISTS applications (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id              uuid REFERENCES jobs (id) ON DELETE SET NULL,
  first_name          text NOT NULL,
  last_name           text NOT NULL,
  email               text NOT NULL,
  phone               text NOT NULL,
  city                text NOT NULL DEFAULT '',
  availability        text[] NOT NULL DEFAULT '{}',
  desired_hours       text NOT NULL DEFAULT '',
  start_date          date,
  has_transportation  boolean NOT NULL DEFAULT false,
  authorized_to_work  boolean NOT NULL DEFAULT false,
  background_check_ok boolean NOT NULL DEFAULT false,
  years_experience    integer NOT NULL DEFAULT 0 CHECK (years_experience >= 0),
  experience_summary  text NOT NULL DEFAULT '',
  referral_source     text NOT NULL DEFAULT '',
  cover_note          text NOT NULL DEFAULT '',
  status              text NOT NULL DEFAULT 'new'
                      CHECK (status IN ('new', 'reviewing', 'interview', 'offer', 'hired', 'rejected')),
  admin_notes         text NOT NULL DEFAULT '',
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS applications_job_id_idx ON applications (job_id);
CREATE INDEX IF NOT EXISTS applications_status_idx ON applications (status);
CREATE INDEX IF NOT EXISTS applications_created_at_idx ON applications (created_at DESC);

-- ── Resumes ──────────────────────────────────────────────────────────────────
-- Stored in Postgres (bytea) because Railway has no object storage by default.
-- The application enforces a 5 MB cap and PDF/DOC/DOCX only (checked by magic bytes).
CREATE TABLE IF NOT EXISTS resumes (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES applications (id) ON DELETE CASCADE,
  filename       text NOT NULL,
  mime_type      text NOT NULL,
  size_bytes     integer NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 5242880),
  data           bytea NOT NULL,
  created_at     timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS resumes_application_id_idx ON resumes (application_id);

-- ── Estimate requests (the /contact quote form) ──────────────────────────────
CREATE TABLE IF NOT EXISTS estimate_requests (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_type text NOT NULL,
  size          text NOT NULL,
  frequency     text NOT NULL,
  services      text[] NOT NULL DEFAULT '{}',
  name          text NOT NULL,
  email         text NOT NULL,
  phone         text NOT NULL,
  address       text NOT NULL,
  notes         text NOT NULL DEFAULT '',
  status        text NOT NULL DEFAULT 'new'
                CHECK (status IN ('new', 'contacted', 'closed')),
  admin_notes   text NOT NULL DEFAULT '',
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS estimate_requests_status_idx ON estimate_requests (status);
CREATE INDEX IF NOT EXISTS estimate_requests_created_at_idx ON estimate_requests (created_at DESC);
