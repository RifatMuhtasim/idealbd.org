-- Admission applications for Ideal Kindergarten School.
-- Apply locally:  npm run db:migrate:local
-- Apply remotely: npx wrangler d1 migrations apply ADMISSIONS_DB --remote  (CI does this before deploy)

CREATE TABLE applications (
  id                TEXT PRIMARY KEY,               -- crypto.randomUUID(); also the media key
  reference_no      TEXT UNIQUE,                    -- IKS-YYYY-NNNNN, set on final submit
  created_at        TEXT NOT NULL,
  updated_at        TEXT NOT NULL,
  status            TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'tested', 'requested')),

  -- Step 1
  student_name      TEXT NOT NULL,
  class_id          TEXT NOT NULL,
  phone             TEXT NOT NULL,                  -- normalized 01XXXXXXXXX
  language          TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'bn')),
  user_agent        TEXT,
  ip_hash           TEXT,                           -- salted SHA-256, never the raw IP
  photo_key         TEXT,                           -- photos/{id}.jpg in R2, or NULL
  photo_uploads     INTEGER NOT NULL DEFAULT 0,

  -- Step 3–4
  test_results      TEXT,                           -- JSON (shared/schemas.ts testResultsSchema)
  roadmap           TEXT,                           -- JSON (shared/schemas.ts roadmapSchema)
  roadmap_lang      TEXT,
  roadmap_source    TEXT CHECK (roadmap_source IN ('ai', 'template')),
  roadmap_attempts  INTEGER NOT NULL DEFAULT 0,
  profession        TEXT,                           -- worker/config/professions.ts id
  profession_reason TEXT,                           -- JSON { en, bn }
  poster_status     TEXT NOT NULL DEFAULT 'none' CHECK (poster_status IN ('none', 'pending', 'ready', 'failed')),
  poster_key        TEXT,                           -- posters/{id}.jpg in R2
  poster_attempts   INTEGER NOT NULL DEFAULT 0,
  poster_error      TEXT,                           -- short error code only
  poster_started_at INTEGER,                        -- epoch ms

  -- Step 5
  date_of_birth     TEXT,
  gender            TEXT,
  father_name       TEXT,
  mother_name       TEXT,
  applicant         TEXT,                           -- father | mother | other
  guardian_relation TEXT,
  address_area      TEXT,
  address_district  TEXT,
  alt_phone         TEXT,
  previous_school   TEXT,
  notes             TEXT,
  idempotency_key   TEXT UNIQUE,
  submitted_at      TEXT
);

CREATE INDEX idx_applications_status_created ON applications (status, created_at);
CREATE INDEX idx_applications_submitted ON applications (submitted_at);

-- Fixed-window rate-limit counters (key includes the window bucket).
CREATE TABLE rate_limits (
  key        TEXT PRIMARY KEY,
  count      INTEGER NOT NULL,
  expires_at INTEGER NOT NULL                       -- epoch seconds
);
CREATE INDEX idx_rate_limits_expires ON rate_limits (expires_at);

-- Sequential counters, e.g. reference-2026 → 123.
CREATE TABLE counters (
  name  TEXT PRIMARY KEY,
  value INTEGER NOT NULL
);
