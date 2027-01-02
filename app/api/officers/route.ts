import { NextResponse } from "next/server"
import { getSql } from "@/lib/db"

export const runtime = "nodejs"

export async function GET() {
  try {
    const sql = getSql()
    const officers = await sql`
      SELECT full_name AS name, badge_number AS badge, unit_name AS unit,
             duty_status AS status
      FROM officers
      WHERE is_on_duty = TRUE
      ORDER BY full_name
    `
    const roster = officers.map((officer: { status: string }) => ({
      ...officer,
      color: officer.status === "Available" ? "green" : officer.status === "Responding" ? "amber" : "blue",
    }))
    return NextResponse.json({ officers: roster })
  } catch (error) {
    console.error("GET /api/officers failed", error)
    return NextResponse.json({ error: "Officer roster is unavailable. Check DATABASE_URL and run database/schema.sql." }, { status: 503 })
  }
}
