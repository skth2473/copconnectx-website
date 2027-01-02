import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"

export const runtime = "nodejs"

export default async function OfficerPortal() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")
  if (user.role !== "Police Officer") redirect("/login")
  return (
    <main className="role-portal">
      <div className="role-portal-card">
        <div className="auth-brand-mark"><span>CCX</span></div>
        <div className="auth-kicker">POLICE OFFICER PORTAL</div>
        <h1>Welcome, {user?.name}</h1>
        <p>Your authenticated officer workspace is ready. Assignment inbox, incident updates and live location tools will be delivered in the next operational release.</p>
        <div className="portal-role">Signed in as {user?.role} · {user?.email}</div>
        <form action="/api/auth/logout" method="post"><button className="auth-submit">Sign out</button></form>
      </div>
    </main>
  )
}
