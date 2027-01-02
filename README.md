# CopConnectX v3 — Authentication & Role-Based Access

CopConnectX is a Next.js 15 application backed by Neon PostgreSQL. v3 adds signed sessions, role-based routing and protected API endpoints on top of the v2 incident dashboard.

## What's included

- Secure sign-in with scrypt password hashing and HTTP-only, SameSite cookies.
- Database-backed sessions with a seven-day expiry and server-side revocation on sign-out.
- Public self-registration for **Citizen** accounts only.
- First-administrator bootstrap endpoint, then administrator-managed **Admin**, **Dispatcher** and **Police Officer** accounts.
- Role-based route protection and server-side authorization for incident, officer and user-management APIs.
- Audit records for citizen registration, administrator bootstrap and staff-account creation.
- Role-specific landing pages for the dispatcher/admin dashboard, officer portal and citizen portal.

## Required environment variables

Set these in the deployment/builder environment as server-side secrets. Do not put real values in GitHub or expose them to the browser.

- `DATABASE_URL` — Neon PostgreSQL connection string.
- `SESSION_SECRET` — at least 32 random characters; generate with `openssl rand -base64 48`.
- `BOOTSTRAP_ADMIN_SECRET` — a separate one-time secret used only to create the first administrator; generate with `openssl rand -base64 48`.

## Database setup

Run the complete `database/schema.sql` file in the Neon SQL Editor. It creates the existing `officers` and `incidents` tables plus `app_users`, `auth_sessions` and `audit_logs`.

## Create the first administrator

After configuring all three environment variables and running the SQL schema, send a POST request to `/api/auth/bootstrap` with a JSON body containing the administrator's name, email and a strong password. Supply the one-time secret in the `x-bootstrap-secret` request header.

Example (replace the URL and values locally; do not paste secrets into chat or commit them):

```bash
curl -i -X POST "https://YOUR-APP-DOMAIN/api/auth/bootstrap" \
  -H "Content-Type: application/json" \
  -H "x-bootstrap-secret: YOUR_BOOTSTRAP_ADMIN_SECRET" \
  --data '{"name":"System Administrator","email":"admin@example.com","password":"Use-a-unique-password-of-12+-characters"}'
```

The first successful request creates one Admin account and opens a session. The endpoint refuses further bootstrap attempts once an Admin exists. **Remove `BOOTSTRAP_ADMIN_SECRET` from the deployment environment immediately after creating the first administrator.** Staff accounts should then be created from the Admin dashboard's Users link.

## Roles

| Role | Access |
|---|---|
| Admin | Command dashboard, officer roster, account management |
| Dispatcher | Command dashboard, incident and officer APIs |
| Police Officer | Officer portal and on-duty roster API |
| Citizen | Citizen portal; public registration creates this role only |

Staff accounts cannot be self-registered. An administrator assigns staff roles and provides a temporary password securely.

## API

### Authentication
- `POST /api/auth/login` — authenticate with email and password.
- `POST /api/auth/register` — create a Citizen account.
- `POST /api/auth/logout` — revoke the current session and clear the cookie.
- `GET /api/auth/session` — return the currently authenticated user.
- `POST /api/auth/bootstrap` — one-time first-admin setup, gated by `BOOTSTRAP_ADMIN_SECRET`.

### Administration
- `GET /api/admin/users` — list accounts (Admin only).
- `POST /api/admin/users` — create Admin, Dispatcher or Police Officer accounts (Admin only).

### Operations
- `GET /api/incidents` — newest 100 incidents (Admin/Dispatcher).
- `POST /api/incidents` — create an incident (Admin/Dispatcher).
- `PATCH /api/incidents/:id` — update incident status (Admin/Dispatcher).
- `GET /api/officers` — on-duty roster (Admin/Dispatcher/Police Officer).

## v2 database APIs

- New incidents can be persisted with `POST /api/incidents`.
- Incident workflow status can be updated with `PATCH /api/incidents/:id`.
- Officer roster is read from PostgreSQL.
- The old unauthenticated demo fallback is no longer a substitute for an authenticated operational session.

## Security and deployment notes

- Session cookies are HTTP-only, SameSite=Lax and Secure in production.
- Passwords are stored as salted scrypt hashes, never plaintext.
- The signed session token is also checked against the database, so sign-out revokes the active session.
- The middleware verifies signed claims for protected page routing; API handlers independently verify the live database session and current role.
- Do not use real emergency-service or personal data until the deployment has been reviewed, TLS and database access are correctly configured, backups/retention are defined, rate limiting and recovery flows are implemented, and the operational workflow has been tested end to end.
- v3 does not yet implement incident submission for citizens, officer assignment inboxes, password reset, MFA, rate limiting or a live dispatch assistant.
