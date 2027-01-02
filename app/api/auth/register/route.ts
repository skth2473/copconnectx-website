import { NextResponse } from "next/server"
import { createSession, hashPassword, setSessionCookie, type CurrentUser } from "@/lib/auth"
import { getSql } from "@/lib/db"

export const runtime = "nodejs"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = typeof body.name === "string" ? body.name.trim() : ""
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
    const password = typeof body.password === "string" ? body.password : ""
    if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return NextResponse.json({ error: "Enter your name and a valid email address." }, { status: 400 })
    }
    if (password.length < 12 || password.length > 128) {
      return NextResponse.json({ error: "Use a password between 12 and 128 characters." }, { status: 400 })
    }

    const sql = getSql()
    const rows = await sql`
      INSERT INTO app_users (full_name, email, password_hash, role)
      VALUES (${name}, ${email}, ${hashPassword(password)}, 'Citizen')
      RETURNING id, full_name AS name, email, role
    `
    const row = rows[0] as Record<string, unknown>
    const user: CurrentUser = { id: String(row.id), name: String(row.name), email: String(row.email), role: "Citizen" }
    await sql`
      INSERT INTO audit_logs (actor_user_id, action, target_type, target_id, metadata)
      VALUES (${user.id}, 'account.registered', 'user', ${user.id}, '{}'::jsonb)
    `
    const session = await createSession(user)
    const response = NextResponse.json({ user }, { status: 201 })
    setSessionCookie(response, session.token, session.expiresAt)
    return response
  } catch (error) {
    const message = String(error)
    if (message.includes("unique") || message.includes("duplicate")) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 })
    }
    console.error("POST /api/auth/register failed", error)
    return NextResponse.json({ error: "Registration is temporarily unavailable. Check the database configuration." }, { status: 503 })
  }
}
