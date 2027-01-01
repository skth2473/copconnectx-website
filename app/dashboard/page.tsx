"use client"

import { useMemo, useState } from "react"
import {
  Activity, AlertTriangle, Bell, CheckCircle2, ChevronDown, Clock3,
  Command, Headphones, LayoutDashboard, MapPin, Menu, MessageSquare,
  Moon, Radio, Search, Send, Shield, Siren, Sun, Users, X
} from "lucide-react"

type Officer = { name: string; rank: string; unit: string; status: "Available" | "Responding" | "Patrol"; initials: string }
type Incident = { id: string; title: string; location: string; priority: "Critical" | "High" | "Normal"; time: string; status: string }

const officers: Officer[] = [
  { name: "A. Sharma", rank: "Inspector", unit: "Unit 04 · North", status: "Available", initials: "AS" },
  { name: "R. Singh", rank: "Sub-Inspector", unit: "Unit 02 · Central", status: "Responding", initials: "RS" },
  { name: "P. Kumar", rank: "Head Constable", unit: "Unit 07 · East", status: "Patrol", initials: "PK" },
  { name: "N. Verma", rank: "Constable", unit: "Unit 01 · West", status: "Available", initials: "NV" },
]

const initialIncidents: Incident[] = [
  { id: "CCX-2048", title: "Road accident reported", location: "Station Road, Sector 4", priority: "Critical", time: "2 min ago", status: "Unit assigned" },
  { id: "CCX-2047", title: "Noise complaint", location: "Lake View Colony", priority: "Normal", time: "18 min ago", status: "Under review" },
  { id: "CCX-2046", title: "Suspicious activity", location: "Market Square", priority: "High", time: "31 min ago", status: "Officer responding" },
]

const statusTone: Record<Officer["status"], string> = {
  Available: "bg-emerald-500/10 text-emerald-600",
  Responding: "bg-amber-500/10 text-amber-600",
  Patrol: "bg-sky-500/10 text-sky-600",
}

export default function DashboardPage() {
  const [dark, setDark] = useState(true)
  const [activeNav, setActiveNav] = useState("Overview")
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([{ from: "dispatch", text: "Dispatch channel ready. Share an update with the team." }])
  const [query, setQuery] = useState("")
  const [mobileMenu, setMobileMenu] = useState(false)
  const incidents = useMemo(() => initialIncidents.filter(item => (item.title + item.location + item.id).toLowerCase().includes(query.toLowerCase())), [query])
  const theme = dark
    ? "bg-[#0b1220] text-slate-100 [color-scheme:dark]"
    : "bg-slate-50 text-slate-900 [color-scheme:light]"
  const panel = dark ? "bg-[#111c2e] border-slate-800" : "bg-white border-slate-200"
  const muted = dark ? "text-slate-400" : "text-slate-500"
  const field = dark ? "bg-[#0b1526] border-slate-700 text-slate-100 placeholder:text-slate-500" : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"

  function sendMessage() {
    const value = message.trim()
    if (!value) return
    setMessages(current => [...current, { from: "you", text: value }])
    setMessage("")
  }

  const navItems = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Incidents", icon: Siren },
    { label: "Officers", icon: Users },
    { label: "Dispatch chat", icon: MessageSquare },
  ]

  return (
    <div className={`min-h-screen ${theme}`}>
      <div className="flex min-h-screen">
        <aside className={`${mobileMenu ? "fixed inset-y-0 left-0 z-40 flex" : "hidden"} w-64 shrink-0 flex-col border-r lg:sticky lg:top-0 lg:flex lg:h-screen ${panel}`}>
          <div className="flex h-20 items-center gap-3 border-b border-inherit px-6">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white"><Shield size={21} /></div>
            <div><div className="font-bold tracking-tight">CopConnectX</div><div className={`text-[11px] tracking-[.18em] ${muted}`}>COMMAND CENTRE</div></div>
            <button className="ml-auto lg:hidden" onClick={() => setMobileMenu(false)} aria-label="Close menu"><X size={19}/></button>
          </div>
          <div className="px-4 pt-7">
            <p className={`mb-3 px-3 text-[10px] font-bold tracking-[.2em] ${muted}`}>WORKSPACE</p>
            <nav className="space-y-1">
              {navItems.map(({ label, icon: Icon }) => <button key={label} onClick={() => { setActiveNav(label); setMobileMenu(false) }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${activeNav === label ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30" : dark ? "text-slate-400 hover:bg-slate-800 hover:text-white" : "text-slate-600 hover:bg-slate-100"}`}><Icon size={18}/>{label}</button>)}
            </nav>
          </div>
          <div className="mt-auto border-t border-inherit p-4">
            <div className={`rounded-xl p-3 ${dark ? "bg-slate-800/70" : "bg-slate-100"}`}>
              <div className="flex items-center gap-2 text-xs font-semibold"><span className="h-2 w-2 rounded-full bg-emerald-500"/> System status</div>
              <p className={`mt-1 text-xs ${muted}`}>Demo environment · Connected</p>
            </div>
            <div className="mt-4 flex items-center gap-3 px-2"><div className="grid h-9 w-9 place-items-center rounded-full bg-blue-500/15 text-xs font-bold text-blue-500">AD</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">Admin Desk</p><p className={`text-xs ${muted}`}>Control room</p></div><ChevronDown size={16} className={muted}/></div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className={`sticky top-0 z-20 flex h-20 items-center justify-between border-b px-4 sm:px-7 ${panel}`}>
            <div className="flex items-center gap-3">
              <button className="lg:hidden" onClick={() => setMobileMenu(true)} aria-label="Open menu"><Menu size={20}/></button>
              <div><p className={`text-xs ${muted}`}>Friday, 01 January 2027</p><h1 className="text-lg font-bold sm:text-xl">{activeNav}</h1></div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <span className={`hidden items-center gap-2 rounded-full border px-3 py-2 text-xs sm:flex ${dark ? "border-slate-700" : "border-slate-200"}`}><span className="h-2 w-2 rounded-full bg-emerald-500"/> Control room online</span>
              <button onClick={() => setDark(!dark)} className={`grid h-10 w-10 place-items-center rounded-xl border ${dark ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-100"}`} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
              <button className={`relative grid h-10 w-10 place-items-center rounded-xl border ${dark ? "border-slate-700" : "border-slate-200"}`} aria-label="Notifications"><Bell size={18}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500"/></button>
            </div>
          </header>

          <div className="mx-auto max-w-[1600px] space-y-6 p-4 sm:p-7">
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-500"><Activity size={13}/> LIVE OPERATIONS</div><h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Good evening, Admin.</h2><p className={`mt-1 text-sm ${muted}`}>Here’s the operational snapshot for your command area.</p></div>
              <button onClick={() => setActiveNav("Incidents")} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/20 hover:bg-blue-500"><Siren size={17}/> View incident queue</button>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Active incidents", value: "12", note: "3 need attention", icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-500/10" },
                { label: "Officers on duty", value: "28", note: "Across 6 units", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
                { label: "Units available", value: "09", note: "Ready for dispatch", icon: Radio, color: "text-emerald-500", bg: "bg-emerald-500/10" },
                { label: "Avg. response time", value: "6.4m", note: "Demo metric · today", icon: Clock3, color: "text-amber-500", bg: "bg-amber-500/10" },
              ].map(({ label, value, note, icon: Icon, color, bg }) => <div key={label} className={`rounded-2xl border p-5 ${panel}`}><div className="flex items-center justify-between"><span className={`text-sm ${muted}`}>{label}</span><span className={`grid h-10 w-10 place-items-center rounded-xl ${bg} ${color}`}><Icon size={19}/></span></div><div className="mt-4 flex items-end justify-between"><span className="text-3xl font-bold tracking-tight">{value}</span><span className={`text-xs ${muted}`}>{note}</span></div></div>)}
            </section>

            <section className="grid items-start gap-6 2xl:grid-cols-[minmax(0,1.55fr)_minmax(340px,.85fr)]">
              <div className={`overflow-hidden rounded-2xl border ${panel}`}>
                <div className="flex flex-col gap-3 border-b border-inherit p-5 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="font-bold">Incident queue</h3><p className={`mt-1 text-xs ${muted}`}>Latest reports requiring command visibility</p></div><label className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${field}`}><Search size={15} className={muted}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search incidents" className="w-36 bg-transparent text-xs outline-none sm:w-44"/></label></div>
                <div className="divide-y divide-inherit">
                  {incidents.map(item => <div key={item.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-3"><span className={`mt-1 h-2.5 w-2.5 rounded-full ${item.priority === "Critical" ? "bg-rose-500" : item.priority === "High" ? "bg-amber-500" : "bg-sky-500"}`}/><div><div className="flex flex-wrap items-center gap-2"><p className="text-sm font-semibold">{item.title}</p><span className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${item.priority === "Critical" ? "bg-rose-500/10 text-rose-500" : item.priority === "High" ? "bg-amber-500/10 text-amber-600" : "bg-sky-500/10 text-sky-500"}`}>{item.priority}</span></div><p className={`mt-1 flex items-center gap-1 text-xs ${muted}`}><MapPin size={12}/>{item.location}</p><p className={`mt-1 text-[11px] ${muted}`}>{item.id} · {item.time}</p></div></div><div className="flex items-center gap-2 pl-5 text-xs"><span className="h-1.5 w-1.5 rounded-full bg-blue-500"/>{item.status}</div></div>)}
                  {incidents.length === 0 && <p className={`p-6 text-center text-sm ${muted}`}>No matching incidents.</p>}
                </div>
                <div className={`border-t border-inherit px-5 py-3 text-xs ${muted}`}>Showing {incidents.length} demo records · Live incident API not connected</div>
              </div>

              <div className={`overflow-hidden rounded-2xl border ${panel}`}>
                <div className="flex items-center justify-between border-b border-inherit p-5"><div><h3 className="font-bold">Officers on duty</h3><p className={`mt-1 text-xs ${muted}`}>Current unit availability · sample roster</p></div><Users size={18} className={muted}/></div>
                <div className="divide-y divide-inherit">
                  {officers.map(officer => <div key={officer.name} className="flex items-center gap-3 p-4"><div className="grid h-10 w-10 place-items-center rounded-full bg-blue-500/10 text-xs font-bold text-blue-500">{officer.initials}</div><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{officer.name}</p><p className={`mt-0.5 text-xs ${muted}`}>{officer.rank} · {officer.unit}</p></div><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusTone[officer.status]}`}>{officer.status}</span></div>)}
                </div>
                <button onClick={() => setActiveNav("Officers")} className="w-full border-t border-inherit px-5 py-3 text-left text-xs font-semibold text-blue-500 hover:bg-blue-500/5">View all officers →</button>
              </div>
            </section>

            <section className={`overflow-hidden rounded-2xl border ${panel}`}>
              <div className="flex items-center justify-between border-b border-inherit p-5"><div><h3 className="flex items-center gap-2 font-bold"><MessageSquare size={17} className="text-blue-500"/> Dispatch chat</h3><p className={`mt-1 text-xs ${muted}`}>Compact command channel · local demo only</p></div><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-600">UI preview</span></div>
              <div className="max-h-56 space-y-3 overflow-y-auto p-5">
                {messages.map((item, index) => <div key={index} className={`flex ${item.from === "you" ? "justify-end" : "justify-start"}`}><div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${item.from === "you" ? "rounded-br-sm bg-blue-600 text-white" : dark ? "rounded-bl-sm bg-slate-800 text-slate-200" : "rounded-bl-sm bg-slate-100 text-slate-700"}`}><p className="mb-1 text-[10px] font-bold uppercase tracking-wider opacity-60">{item.from === "you" ? "You · Control room" : "Dispatch system"}</p>{item.text}</div></div>)}
              </div>
              <form onSubmit={e => { e.preventDefault(); sendMessage() }} className="flex gap-2 border-t border-inherit p-4"><input value={message} onChange={e => setMessage(e.target.value)} placeholder="Send a dispatch update…" className={`min-w-0 flex-1 rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${field}`}/><button type="submit" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-600 text-white hover:bg-blue-500" aria-label="Send message"><Send size={17}/></button></form>
            </section>
            <footer className={`flex flex-col justify-between gap-2 pb-3 text-[11px] sm:flex-row ${muted}`}><span>CopConnectX · Dashboard v1</span><span>Prototype data only · Do not use for real-world dispatch</span></footer>
          </div>
        </main>
      </div>
    </div>
  )
}
