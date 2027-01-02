import { NextResponse } from "next/server"
import { getSql } from "@/lib/db"

export const runtime = "nodejs"

const allowedStatuses = ["New", "Dispatched", "In progress"]

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params
    const body = await request.json()
    if (!allowedStatuses.includes(body.status)) {
      return NextResponse.json({ error: "Invalid incident status." }, { status: 400 })
    }
    const sql = getSql()
    const rows = await sql`
      UPDATE incidents
      SET status = ${body.status}, updated_at = NOW()
      WHERE incident_code = ${id}
      RETURNING incident_code AS id, title, location, priority, status,
                COALESCE(officer_name, 'Unassigned') AS officer, created_at
    `
    if (rows.length === 0) {
      return NextResponse.json({ error: "Incident not found." }, { status: 404 })
    }
    const row = rows[0] as Record<string, unknown>
    return NextResponse.json({ incident: { ...row, time: new Date(String(row.created_at)).toLocaleString() } })
  } catch (error) {
    console.error("PATCH /api/incidents/[id] failed", error)
    return NextResponse.json({ error: "Could not update the incident." }, { status: 503 })
  }
}
