"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ShieldCheck } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError("")
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Registration failed.")
      router.replace("/citizen")
      router.refresh()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Registration failed.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-shell">
        <div className="auth-brand"><div className="auth-brand-mark"><ShieldCheck size={25}/></div><div><b>CopConnectX</b><span>COMMAND & RESPONSE</span></div></div>
        <div className="auth-card">
          <div className="auth-kicker">CITIZEN ACCESS</div>
          <h1>Create your account</h1>
          <p className="auth-subtitle">Register to submit and follow up on reports.</p>
          <form onSubmit={register} className="auth-form">
            <label>Full name<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required minLength={2} maxLength={100} /></label>
            <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required maxLength={254} /></label>
            <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" required minLength={12} maxLength={128} /><small>Use at least 12 characters.</small></label>
            {error && <div className="auth-error" role="alert">{error}</div>}
            <button className="auth-submit" disabled={busy}>{busy ? "Creating account…" : "Create citizen account"}</button>
          </form>
          <div className="auth-bottom">Already registered? <Link href="/login">Sign in</Link></div>
        </div>
        <p className="auth-footnote">Public registration creates Citizen accounts only. Staff access is managed by administrators.</p>
      </section>
    </main>
  )
}
