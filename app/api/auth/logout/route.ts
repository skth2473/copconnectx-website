import { NextRequest, NextResponse } from "next/server"
import { clearSessionCookie, revokeSession, SESSION_COOKIE } from "@/lib/auth"
import { cookies } from "next/headers"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    await revokeSession(cookieStore.get(SESSION_COOKIE)?.value)
    const acceptsHtml = request.headers.get("accept")?.includes("text/html")
    const response = acceptsHtml
      ? NextResponse.redirect(new URL("/login", request.url), { status: 303 })
      : NextResponse.json({ success: true })
    clearSessionCookie(response)
    return response
  } catch (error) {
    console.error("POST /api/auth/logout failed", error)
    const response = NextResponse.redirect(new URL("/login", request.url), { status: 303 })
    clearSessionCookie(response)
    return response
  }
}
