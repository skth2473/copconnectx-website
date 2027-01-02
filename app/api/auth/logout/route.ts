import { NextResponse } from "next/server"
import { clearSessionCookie, revokeSession, SESSION_COOKIE } from "@/lib/auth"
import { cookies } from "next/headers"

export const runtime = "nodejs"

export async function POST() {
  try {
    const cookieStore = await cookies()
    await revokeSession(cookieStore.get(SESSION_COOKIE)?.value)
    const response = NextResponse.json({ success: true })
    clearSessionCookie(response)
    return response
  } catch (error) {
    console.error("POST /api/auth/logout failed", error)
    const response = NextResponse.json({ error: "Could not complete sign-out." }, { status: 503 })
    clearSessionCookie(response)
    return response
  }
}
