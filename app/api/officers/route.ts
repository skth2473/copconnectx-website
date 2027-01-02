import { NextResponse } from "next/server"
import { getSql } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

export const runtime = "nodejs"

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user) return NextResponse.json({ error: "Authentication required." }, { status: 401 })
    if (!["Admin", "Dispatcher", "Police Officer"].includes(user.role)) return NextResponse.json({ error: "Officer roster access required." }, { status: 403 })
    const sql = getSql()
    const officers = await sql`
      SELECT full_name AS name, badge_number AS badge, unit_name AS unit,
             duty_status AS status
      FROM officers
      WHERE is_on_duty = TRUE
      ORDER BY full_name
    `
    const roster = officers.map((officer) => {
      const status = String(officer.status)
      return {
        ...officer,
        color: status === "Available" ? "green" : status === "Responding" ? "amber" : "blue",
      }
    })
    return NextResponse.json({ officers: roster })
  } catch (error) {
    console.error("GET /api/officers failed", error)
    return NextResponse.json({ error: "Officer roster is unavailable. Check DATABASE_URL and run database/schema.sql." }, { status: 503 })
  }
}
