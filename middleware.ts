import { NextRequest, NextResponse } from "next/server"

type Claims = { sub: string; role: string; exp: number }

function decodeBase64Url(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/")
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4)
  return Uint8Array.from(atob(padded), (character) => character.charCodeAt(0))
}

async function readClaims(token: string): Promise<Claims | null> {
  try {
    const secret = process.env.SESSION_SECRET
    if (!secret || secret.length < 32) return null
    const [payload, signature] = token.split(".")
    if (!payload || !signature) return null
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    )
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      decodeBase64Url(signature),
      new TextEncoder().encode(payload),
    )
    if (!valid) return null
    const claims = JSON.parse(new TextDecoder().decode(decodeBase64Url(payload))) as Claims
    if (!claims.sub || !Number.isFinite(claims.exp) || claims.exp <= Math.floor(Date.now() / 1000)) return null
    if (!["Admin", "Dispatcher", "Police Officer", "Citizen"].includes(claims.role)) return null
    return claims
  } catch {
    return null
  }
}

function homeForRole(role: string) {
  if (role === "Police Officer") return "/officer"
  if (role === "Citizen") return "/citizen"
  return "/"
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const token = request.cookies.get("ccx_session")?.value
  const claims = token ? await readClaims(token) : null
  const isAuthPage = pathname === "/login" || pathname === "/register"

  if (isAuthPage) {
    // Keep sign-in reachable even when a signed cookie points to a revoked DB session.
    return NextResponse.next()
  }

  if (!claims) {
    const loginUrl = new URL("/login", request.url)
    return NextResponse.redirect(loginUrl)
  }

  let allowed = false
  if (pathname === "/" || pathname.startsWith("/dashboard")) {
    allowed = claims.role === "Admin" || claims.role === "Dispatcher"
  } else if (pathname.startsWith("/admin")) {
    allowed = claims.role === "Admin"
  } else if (pathname.startsWith("/officer")) {
    allowed = claims.role === "Police Officer"
  } else if (pathname.startsWith("/citizen")) {
    allowed = claims.role === "Citizen"
  }

  return allowed
    ? NextResponse.next()
    : NextResponse.redirect(new URL(homeForRole(claims.role), request.url))
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/admin/:path*", "/officer/:path*", "/citizen/:path*", "/login", "/register"],
}
