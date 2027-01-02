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
