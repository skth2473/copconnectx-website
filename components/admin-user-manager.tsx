"use client"

import { FormEvent, useEffect, useState } from "react"
import { UserPlus, RefreshCw } from "lucide-react"

type Account = { id: string; name: string; email: string; role: string; is_active: boolean }

export default function AdminUserManager() {
  const [users, setUsers] = useState<Account[]>([])
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("Dispatcher")
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")
  const [busy, setBusy] = useState(false)

  async function loadUsers() {
    const response = await fetch("/api/admin/users", { cache: "no-store" })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error || "Could not load accounts.")
    setUsers(data.users)
  }

  useEffect(() => {
    loadUsers().catch((reason: Error) => setError(reason.message))
  }, [])

  async function createUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError("")
    setNotice("")
    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Could not create account.")
      setUsers((current) => [data.user, ...current])
      setName("")
      setEmail("")
      setPassword("")
      setNotice("Staff account created. Share the temporary password securely with the staff member.")
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not create account.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-users-layout">
      <section className="auth-card admin-create-card">
        <div className="admin-section-title"><UserPlus size={18}/> Create staff account</div>
        <p>Only administrators can create operational staff accounts. Citizens register independently.</p>
        <form onSubmit={createUser} className="auth-form">
          <label>Full name<input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={100} /></label>
          <label>Work email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} /></label>
          <label>Temporary password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={12} maxLength={128} autoComplete="new-password" /></label>
          <label>Role<select value={role} onChange={(event) => setRole(event.target.value)}><option>Dispatcher</option><option>Police Officer</option><option>Admin</option></select></label>
          {error && <div className="auth-error" role="alert">{error}</div>}
          {notice && <div className="auth-notice" role="status">{notice}</div>}
          <button className="auth-submit" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
        </form>
      </section>
      <section className="auth-card admin-list-card">
        <div className="admin-list-heading"><div><div className="admin-section-title">Accounts</div><p>Latest registered and staff accounts</p></div><button className="refresh-button" onClick={() => loadUsers().catch((reason: Error) => setError(reason.message))} aria-label="Refresh accounts"><RefreshCw size={15}/></button></div>
        <div className="account-list">
          {users.map((user) => <div className="account-row" key={user.id}><div className="account-avatar">{user.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</div><div className="account-details"><b>{user.name}</b><span>{user.email}</span></div><div className="account-role"><b>{user.role}</b><span>{user.is_active ? "Active" : "Disabled"}</span></div></div>)}
          {!users.length && <div className="account-empty">No accounts have been created yet.</div>}
        </div>
      </section>
    </div>
  )
}
