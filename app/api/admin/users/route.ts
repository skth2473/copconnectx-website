import { NextResponse } from "next/server"
import { getCurrentUser, hashPassword, writeAuditLog, type UserRole } from "@/lib/auth"
import { getSql } from "@/lib/db"

export const runtime = "nodejs"
const staffRoles: UserRole[] = ["Admin", "Dispatcher", "Police Officer"]

export async function GET() {
  try {
    const actor = await getCurrentUser()
    if (!actor) return NextResponse.json({ error: "Authentication required." }, { status: 401 })
    if (actor.role !== "Admin") return NextResponse.json({ error: "Administrator access required." }, { status: 403 })
    const sql = getSql()
    const users = await sql`
      SELECT id, full_name AS name, email, role, is_active, created_at
      FROM app_users
      ORDER BY created_at DESC
      LIMIT 200
    `
    return NextResponse.json({ users })
  } catch (error) {
    console.error("GET /api/admin/users failed", error)
    return NextResponse.json({ error: "Could not load user accounts." }, { status: 503 })
  }
}

export async function POST(request: Request) {
  try {
    const actor = await getCurrentUser()
    if (!actor) return NextResponse.json({ error: "Authentication required." }, { status: 401 })
    if (actor.role !== "Admin") return NextResponse.json({ error: "Administrator access required." }, { status: 403 })
    const body = await request.json()
    const name = typeof body.name === "string" ? body.name.trim() : ""
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
    const password = typeof body.password === "string" ? body.password : ""
    const role = body.role as UserRole
    if (!staffRoles.includes(role) || name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return NextResponse.json({ error: "Provide a name, valid email and staff role." }, { status: 400 })
    }
    if (password.length < 12 || password.length > 128) {
      return NextResponse.json({ error: "Temporary password must be between 12 and 128 characters." }, { status: 400 })
    }
    const sql = getSql()
    const rows = await sql`
      INSERT INTO app_users (full_name, email, password_hash, role)
      VALUES (${name}, ${email}, ${hashPassword(password)}, ${role})
      RETURNING id, full_name AS name, email, role, is_active, created_at
    `
    const user = rows[0] as Record<string, unknown>
    await writeAuditLog(actor.id, "account.staff_created", "user", String(user.id), { role })
    return NextResponse.json({ user }, { status: 201 })
  } catch (error) {
    const message = String(error)
    if (message.includes("unique") || message.includes("duplicate")) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 })
    }
    console.error("POST /api/admin/users failed", error)
    return NextResponse.json({ error: "Could not create the staff account." }, { status: 503 })
  }
}
