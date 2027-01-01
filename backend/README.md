# CopConnectX API — authentication foundation

Spring Boot 3 / Java 21 API. This is a backend foundation, not a production deployment.

## Included
- Email/password authentication with BCrypt (cost 12).
- Signed short-lived JWT access tokens (15 minutes by default).
- Opaque refresh tokens stored only as SHA-256 hashes; refresh rotates and revokes the previous token.
- Stateless Spring Security and role authorities: ADMIN, DISPATCHER, OFFICER.
- Flyway-managed PostgreSQL schema.
- First administrator provisioned only from environment variables; public registration is intentionally disabled.

## Local setup
1. Install Java 21, Maven 3.9+, and Docker.
2. Start PostgreSQL: `docker compose -f backend/docker-compose.yml up -d`.
3. Copy `backend/.env.example` to a private local environment file and set a strong database password, a Base64 JWT secret (32 random bytes or more), and bootstrap administrator credentials. Do not commit the real file or credentials.
4. From `backend/`, export those variables and run `mvn spring-boot:run`.

The API listens on port 8080. The frontend origin defaults to `http://localhost:3000`.

## Endpoints
- `POST /api/auth/login` — `{"email":"...","password":"..."}`
- `POST /api/auth/refresh` — `{"refreshToken":"..."}`
- `POST /api/auth/logout` — `{"refreshToken":"..."}`
- `GET /api/auth/me` — requires `Authorization: Bearer <access-token>`
- `GET /actuator/health` — health probe

## Security notes / next work
- No public signup endpoint. Admins and officer accounts must be provisioned through a controlled admin workflow, which is not implemented yet.
- Keep secrets in a deployment secret manager; never put them in Git or frontend code.
- Configure HTTPS, strict CORS, rate limiting, audit events, account lockout policy, password reset, MFA, and security monitoring before real deployment.
- The current refresh-token rotation should be extended with reuse detection and family revocation before production.
- Real police records and operational use require a formal security/privacy review and authorization.
