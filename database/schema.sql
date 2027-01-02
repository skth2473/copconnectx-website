-- CopConnectX PostgreSQL foundation
-- Run this file once in the Neon SQL Editor before using the dashboard APIs.

CREATE TABLE IF NOT EXISTS officers (
  badge_number TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  unit_name TEXT NOT NULL,
  duty_status TEXT NOT NULL DEFAULT 'Available'
    CHECK (duty_status IN ('Available', 'On patrol', 'Responding', 'Off duty')),
  is_on_duty BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS incidents (
  incident_code TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 160),
  location TEXT NOT NULL CHECK (char_length(location) BETWEEN 1 AND 240),
  priority TEXT NOT NULL CHECK (priority IN ('Critical', 'High', 'Medium')),
  status TEXT NOT NULL DEFAULT 'New'
    CHECK (status IN ('New', 'Dispatched', 'In progress', 'Resolved')),
  officer_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS incidents_created_at_idx ON incidents (created_at DESC);
CREATE INDEX IF NOT EXISTS incidents_priority_status_idx ON incidents (priority, status);
CREATE INDEX IF NOT EXISTS officers_duty_status_idx ON officers (is_on_duty, duty_status);

-- Add real, authorised personnel through the protected admin workflow.
-- Do not insert real officer personal data into a public demo database.


  
-- CopConnectX v3 authentication, role-based access and audit foundation.
CREATE TABLE IF NOT EXISTS app_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
  email TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('Admin', 'Dispatcher', 'Police Officer', 'Citizen')),
  is_initial_admin BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE app_users ADD COLUMN IF NOT EXISTS is_initial_admin BOOLEAN NOT NULL DEFAULT FALSE;

CREATE UNIQUE INDEX IF NOT EXISTS app_users_email_lower_unique_idx
  ON app_users (lower(email));

CREATE UNIQUE INDEX IF NOT EXISTS app_users_single_initial_admin_idx
  ON app_users (is_initial_admin) WHERE is_initial_admin = TRUE;

CREATE TABLE IF NOT EXISTS auth_sessions (
  session_hash CHAR(64) PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS auth_sessions_user_id_idx ON auth_sessions (user_id);
CREATE INDEX IF NOT EXISTS auth_sessions_expires_at_idx ON auth_sessions (expires_at);

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id UUID REFERENCES app_users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS audit_logs_created_at_idx ON audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS audit_logs_actor_user_id_idx ON audit_logs (actor_user_id);
