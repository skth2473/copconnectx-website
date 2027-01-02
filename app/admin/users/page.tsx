import Link from "next/link"
import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import AdminUserManager from "@/components/admin-user-manager"

export const runtime = "nodejs"

export default async function AdminUsersPage() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")
  if (user.role !== "Admin") redirect("/login")
  return (
    <main className="admin-page">
      <header className="admin-page-header">
        <div><div className="auth-kicker">SYSTEM ADMINISTRATION</div><h1>Account management</h1><p>Signed in as {user?.name ?? "Administrator"} · <Link href="/">Return to command dashboard</Link></p></div>
        <form action="/api/auth/logout" method="post"><button className="admin-back-button" formAction="/api/auth/logout">Sign out</button></form>
      </header>
      <AdminUserManager />
    </main>
  )
}
