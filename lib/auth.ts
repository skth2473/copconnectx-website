import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto"
import { getSql } from "@/lib/db"

export const SESSION_COOKIE = "ccx_session"
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7

export type UserRole = "Admin" | "Dispatcher" | "Police Officer" | "Citizen"
export type CurrentUser = {
  id: string
  name: string
  email: string
  role: UserRole
}

type SessionClaims = {
  sub: string
  sidHash: string
  role: UserRole
  exp: number
}

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be configured with at least 32 characters.")
  }
  return secret
}

function hashSessionId(sessionId: string) {
  return createHash("sha256").update(sessionId).digest("hex")
}

function signClaims(claims: SessionClaims) {
  const payload = Buffer.from(JSON.stringify(claims)).toString("base64url")
  const signature = createHmac("sha256", getSessionSecret()).update(payload).digest("base64url")
  return payload + "." + signature
}

export function verifySignedSession(token: string): SessionClaims | null {
  try {
    const [payload, signature] = token.split(".")
    if (!payload || !signature) return null
    const expected = createHmac("sha256", getSessionSecret()).update(payload).digest()
    const actual = Buffer.from(signature, "base64url")
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionClaims
    const roles: UserRole[] = ["Admin", "Dispatcher", "Police Officer", "Citizen"]
    if (!claims.sub || !claims.sidHash || !roles.includes(claims.role) || !Number.isFinite(claims.exp)) return null
    if (claims.exp <= Math.floor(Date.now() / 1000)) return null
    return claims
  } catch {
    return null
  }
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("base64url")
  const derived = scryptSync(password, salt, 64).toString("hex")
  return "scrypt$" + salt + "$" + derived
}

export function verifyPassword(password: string, storedHash: string) {
  try {
    const [scheme, salt, expectedHex] = storedHash.split("$")
    if (scheme !== "scrypt" || !salt || !expectedHex) return false
    const expected = Buffer.from(expectedHex, "hex")
    const actual = scryptSync(password, salt, expected.length)
    return actual.length === expected.length && timingSafeEqual(actual, expected)
  } catch {
    return false
  }
}

export async function createSession(user: CurrentUser) {
  const sessionId = randomBytes(32).toString("hex")
  const sidHash = hashSessionId(sessionId)
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000)
  const claims: SessionClaims = {
    sub: user.id,
    sidHash,
    role: user.role,
    exp: Math.floor(expiresAt.getTime() / 1000),
  }
  const sql = getSql()
  await sql`
    INSERT INTO auth_sessions (session_hash, user_id, expires_at)
    VALUES (${sidHash}, ${user.id}, ${expiresAt.toISOString()})
  `
  return { token: signClaims(claims), expiresAt }
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token) return null
  const claims = verifySignedSession(token)
  if (!claims) return null

  const sql = getSql()
  const rows = await sql`
    SELECT u.id, u.full_name AS name, u.email, u.role
    FROM auth_sessions s
    INNER JOIN app_users u ON u.id = s.user_id
    WHERE s.session_hash = ${claims.sidHash}
      AND s.user_id = ${claims.sub}
      AND s.expires_at > NOW()
      AND u.is_active = TRUE
    LIMIT 1
  `
  if (!rows.length) return null
  const row = rows[0] as Record<string, unknown>
  if (String(row.role) !== claims.role) return null
  return {
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    role: row.role as UserRole,
  }
}

export async function revokeSession(token: string | undefined) {
  if (!token) return
  const claims = verifySignedSession(token)
  if (!claims) return
  const sql = getSql()
  await sql`DELETE FROM auth_sessions WHERE session_hash = ${claims.sidHash}`
}

export function setSessionCookie(response: NextResponse, token: string, expiresAt: Date) {
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  })
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(0),
  })
}

export async function writeAuditLog(actorId: string | null, action: string, targetType: string, targetId: string | null, metadata: Record<string, unknown> = {}) {
  const sql = getSql()
  await sql`
    INSERT INTO audit_logs (actor_user_id, action, target_type, target_id, metadata)
    VALUES (${actorId}, ${action}, ${targetType}, ${targetId}, ${JSON.stringify(metadata)}::jsonb)
  `
}
