import { timingSafeEqual } from "node:crypto"
import { NextResponse } from "next/server"
import { createSession, hashPassword, setSessionCookie, type CurrentUser } from "@/lib/auth"
import { getSql } from "@/lib/db"

export const runtime = "nodejs"

function secretMatches(provided: string, expected: string) {
  const providedBytes = Buffer.from(provided)
  const expectedBytes = Buffer.from(expected)
  return providedBytes.length === expectedBytes.length && timingSafeEqual(providedBytes, expectedBytes)
}

export async function POST(request: Request) {
  try {
    const bootstrapSecret = process.env.BOOTSTRAP_ADMIN_SECRET
    if (!bootstrapSecret || bootstrapSecret.length < 32) {
      return NextResponse.json({ error: "Initial admin setup is disabled. Configure BOOTSTRAP_ADMIN_SECRET first." }, { status: 403 })
    }
    const providedSecret = request.headers.get("x-bootstrap-secret") ?? ""
    if (!secretMatches(providedSecret, bootstrapSecret)) {
      return NextResponse.json({ error: "Invalid setup secret." }, { status: 403 })
    }

    const body = await request.json()
    const name = typeof body.name === "string" ? body.name.trim() : ""
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
    const password = typeof body.password === "string" ? body.password : ""
    if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return NextResponse.json({ error: "Enter an admin name and valid email address." }, { status: 400 })
    }
    if (password.length < 12 || password.length > 128) {
      return NextResponse.json({ error: "Admin password must be between 12 and 128 characters." }, { status: 400 })
    }

    const sql = getSql()
    const existing = await sql`SELECT id FROM app_users WHERE role = 'Admin' LIMIT 1`
    if (existing.length) {
      return NextResponse.json({ error: "An administrator already exists. Use the normal sign-in page." }, { status: 409 })
    }

    const rows = await sql`
      INSERT INTO app_users (full_name, email, password_hash, role, is_initial_admin)
      VALUES (${name}, ${email}, ${hashPassword(password)}, 'Admin', TRUE)
      RETURNING id, full_name AS name, email, role
    `
    const row = rows[0] as Record<string, unknown>
    const user: CurrentUser = { id: String(row.id), name: String(row.name), email: String(row.email), role: "Admin" }
    await sql`
      INSERT INTO audit_logs (actor_user_id, action, target_type, target_id, metadata)
      VALUES (${user.id}, 'account.bootstrap_admin_created', 'user', ${user.id}, '{}'::jsonb)
    `
    const session = await createSession(user)
    const response = NextResponse.json({ user, message: "Initial administrator created. Remove BOOTSTRAP_ADMIN_SECRET from the environment now." }, { status: 201 })
    setSessionCookie(response, session.token, session.expiresAt)
    return response
  } catch (error) {
    const message = String(error)
    if (message.includes("unique") || message.includes("duplicate")) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 })
    }
    console.error("POST /api/auth/bootstrap failed", error)
    return NextResponse.json({ error: "Initial setup failed. Check the database and environment variables." }, { status: 503 })
  }
}
