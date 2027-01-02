import { NextResponse } from "next/server"
import { getSql } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export const runtime = "nodejs"

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user) return NextResponse.json({ error: "Authentication required." }, { status: 401 })
    if (user.role !== "Admin" && user.role !== "Dispatcher") return NextResponse.json({ error: "Dispatch access required." }, { status: 403 })
    const sql = getSql()
    const rows = await sql`
      SELECT incident_code AS id, title, location, priority, status,
             COALESCE(officer_name, 'Unassigned') AS officer, created_at
      FROM incidents
      ORDER BY created_at DESC
      LIMIT 100
    `
    const incidents = rows.map((row: Record<string, unknown>) => ({
      ...row,
      time: new Date(String(row.created_at)).toLocaleString(),
    }))
    return NextResponse.json({ incidents })
  } catch (error) {
    console.error("GET /api/incidents failed", error)
    return NextResponse.json({ error: "Incident data is unavailable. Check DATABASE_URL and run database/schema.sql." }, { status: 503 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user) return NextResponse.json({ error: "Authentication required." }, { status: 401 })
    if (user.role !== "Admin" && user.role !== "Dispatcher") return NextResponse.json({ error: "Dispatch access required." }, { status: 403 })
    const body = await request.json()
    const title = typeof body.title === "string" ? body.title.trim() : ""
    const location = typeof body.location === "string" ? body.location.trim() : ""
    const priority = body.priority
    if (!title || title.length > 160 || !location || location.length > 240 || !["Critical", "High", "Medium"].includes(priority)) {
      return NextResponse.json({ error: "Provide a title, location, and valid priority." }, { status: 400 })
    }
    const id = `CCX-${Date.now()}`
    const sql = getSql()
    const rows = await sql`
      INSERT INTO incidents (incident_code, title, location, priority, status)
      VALUES (${id}, ${title}, ${location}, ${priority}, 'New')
      RETURNING incident_code AS id, title, location, priority, status,
                COALESCE(officer_name, 'Unassigned') AS officer, created_at
    `
    const row = rows[0] as Record<string, unknown>
    return NextResponse.json({ incident: { ...row, time: new Date(String(row.created_at)).toLocaleString() } }, { status: 201 })
  } catch (error) {
    console.error("POST /api/incidents failed", error)
    return NextResponse.json({ error: "Could not save the incident. Check the database connection." }, { status: 503 })
  }
}
