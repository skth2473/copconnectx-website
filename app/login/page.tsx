"use client"

import { FormEvent, useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ShieldCheck } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    fetch("/api/auth/session", { cache: "no-store" })
      .then(async (response) => response.ok ? response.json() : null)
      .then((data) => {
        if (!data?.user) return
        const destination = data.user.role === "Citizen" ? "/citizen" : data.user.role === "Police Officer" ? "/officer" : "/"
        router.replace(destination)
      })
      .catch(() => undefined)
  }, [router])

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError("")
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Sign-in failed.")
      router.replace(data.user.role === "Citizen" ? "/citizen" : data.user.role === "Police Officer" ? "/officer" : "/")
      router.refresh()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Sign-in failed.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-shell">
        <div className="auth-brand"><div className="auth-brand-mark"><ShieldCheck size={25}/></div><div><b>CopConnectX</b><span>COMMAND & RESPONSE</span></div></div>
        <div className="auth-card">
          <div className="auth-kicker">SECURE ACCESS</div>
          <h1>Welcome back</h1>
          <p className="auth-subtitle">Sign in to continue to your CopConnectX workspace.</p>
          <form onSubmit={signIn} className="auth-form">
            <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required maxLength={254} /></label>
            <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required /></label>
            {error && <div className="auth-error" role="alert">{error}</div>}
            <button className="auth-submit" disabled={busy}>{busy ? "Signing in…" : "Sign in securely"}</button>
          </form>
          <div className="auth-bottom">Citizen account? <Link href="/register">Create an account</Link></div>
        </div>
        <p className="auth-footnote">Access is role-controlled. Operational accounts are issued by a CopConnectX administrator.</p>
      </section>
    </main>
  )
}
