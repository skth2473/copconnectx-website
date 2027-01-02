import { NextResponse } from "next/server"
import { createSession, setSessionCookie, verifyPassword, type CurrentUser } from "@/lib/auth"
import { getSql } from "@/lib/db"

export const runtime = "nodejs"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
    const password = typeof body.password === "string" ? body.password : ""
    if (!email || !password || email.length > 254) {
      return NextResponse.json({ error: "Enter a valid email address and password." }, { status: 400 })
    }

    const sql = getSql()
    const rows = await sql`
      SELECT id, full_name AS name, email, role, password_hash
      FROM app_users
      WHERE lower(email) = ${email} AND is_active = TRUE
      LIMIT 1
    `
    if (!rows.length) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 })
    }
    const row = rows[0] as Record<string, unknown>
    if (!verifyPassword(password, String(row.password_hash))) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 })
    }

    const user: CurrentUser = {
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      role: row.role as CurrentUser["role"],
    }
    const session = await createSession(user)
    await sql`UPDATE app_users SET last_login_at = NOW() WHERE id = ${user.id}`
    const response = NextResponse.json({ user })
    setSessionCookie(response, session.token, session.expiresAt)
    return response
  } catch (error) {
    console.error("POST /api/auth/login failed", error)
    return NextResponse.json({ error: "Sign-in is temporarily unavailable. Check the database and SESSION_SECRET configuration." }, { status: 503 })
  }
}
