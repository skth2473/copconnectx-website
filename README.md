# CopConnectX Dashboard v2

## What's new
- Dashboard incident list and officer roster load from PostgreSQL through Next.js route handlers.
- New incidents can be persisted with `POST /api/incidents`.
- Incident workflow status can be updated with `PATCH /api/incidents/:id`.
- If the database is not configured, the UI stays usable in clearly labelled demo mode.

## Configure Neon
1. Add the Neon connection string as the server-only environment variable `DATABASE_URL` in your deployment/builder environment.
2. Never commit `.env.local`, credentials, or database URLs.
3. Run `database/schema.sql` once in the Neon SQL Editor.
4. Add real officers only through an authenticated admin workflow; the schema intentionally does not seed fictional officer identities.

## API
- `GET /api/incidents` — newest 100 incidents.
- `POST /api/incidents` — create an incident with `title`, `location`, and `priority`.
- `PATCH /api/incidents/:id` — update status to New, Dispatched, or In progress.
- `GET /api/officers` — officers currently marked on duty.

## Important
This is a development foundation, not a production emergency dispatch system. Authentication, role-based authorisation, audit logs, data retention, and operational security must be implemented and reviewed before real police or citizen data is used.
