import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation"

export const runtime = "nodejs"

export default async function CitizenPortal() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")
  if (user.role !== "Citizen") redirect("/login")
  return (
    <main className="role-portal">
      <div className="role-portal-card">
        <div className="auth-brand-mark"><span>CCX</span></div>
        <div className="auth-kicker">CITIZEN PORTAL</div>
        <h1>Welcome, {user?.name}</h1>
        <p>Your citizen account is active. Incident reporting, complaint tracking and secure updates are planned for the next release.</p>
        <div className="portal-role">Signed in as {user?.role} · {user?.email}</div>
        <form action="/api/auth/logout" method="post"><button className="auth-submit">Sign out</button></form>
      </div>
    </main>
  )
}
