import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"

export const runtime = "nodejs"

export async function GET() {
  try {
    const user = await getCurrentUser()
    return user
      ? NextResponse.json({ user })
      : NextResponse.json({ user: null }, { status: 401 })
  } catch (error) {
    console.error("GET /api/auth/session failed", error)
    return NextResponse.json({ error: "Could not verify the current session." }, { status: 503 })
  }
}
