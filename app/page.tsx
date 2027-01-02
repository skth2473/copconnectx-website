"use client"

import { useEffect, useMemo, useState } from "react"
import { Activity, AlertTriangle, Bell, Check, ChevronDown, Clock3, Command, MapPin, MessageSquare, Moon, Plus, Search, Send, Shield, ShieldCheck, Siren, Sun, Users, Wifi, X, LogOut } from "lucide-react"

type Incident = { id: string; title: string; location: string; priority: "Critical" | "High" | "Medium"; time: string; status: "New" | "Dispatched" | "In progress"; officer: string }
const initialIncidents: Incident[] = [
  { id: "CCX-2048", title: "Road accident", location: "MG Road, Sector 14", priority: "Critical", time: "2 min ago", status: "Dispatched", officer: "A. Sharma" },
  { id: "CCX-2047", title: "Suspicious activity", location: "City Park, North Gate", priority: "High", time: "8 min ago", status: "In progress", officer: "R. Kumar" },
  { id: "CCX-2046", title: "Noise complaint", location: "Lake View Colony", priority: "Medium", time: "18 min ago", status: "New", officer: "Unassigned" },
  { id: "CCX-2045", title: "Medical assistance", location: "Station Road, Block B", priority: "High", time: "26 min ago", status: "Dispatched", officer: "P. Singh" },
]
const initialOfficers = [
  { name: "Aarav Sharma", badge: "POL-1042", unit: "Patrol Unit 01", status: "On patrol", color: "blue" },
  { name: "Riya Kumar", badge: "POL-1088", unit: "Patrol Unit 03", status: "Responding", color: "amber" },
  { name: "Priya Singh", badge: "POL-1021", unit: "Patrol Unit 05", status: "Available", color: "green" },
  { name: "Kabir Verma", badge: "POL-1106", unit: "Traffic Unit 02", status: "On patrol", color: "blue" },
]
export default function DashboardPage() {
  const [dark, setDark] = useState(true)
  const [incidents, setIncidents] = useState(initialIncidents)
  const [officers, setOfficers] = useState(initialOfficers)
  const [databaseStatus, setDatabaseStatus] = useState<"connecting" | "connected" | "demo">("connecting")
  const [filter, setFilter] = useState("All")
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([{ from: "assistant", text: "Good evening, Control Room. I'm your CopConnectX assistant. How can I help you coordinate today's operations?" }])
  const [search, setSearch] = useState("")
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role: string } | null>(null)

  useEffect(() => {
    fetch("/api/auth/session", { cache: "no-store" })
      .then(async response => {
        if (!response.ok) {
          window.location.assign("/login")
          return
        }
        const data = await response.json()
        setCurrentUser(data.user)
      })
      .catch(() => window.location.assign("/login"))
  }, [])

  const signOut = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    window.location.assign("/login")
  }

  useEffect(() => {
    let active = true
    async function loadDashboardData() {
      try {
        const [incidentResponse, officerResponse] = await Promise.all([
          fetch("/api/incidents", { cache: "no-store" }),
          fetch("/api/officers", { cache: "no-store" }),
        ])
        if (!incidentResponse.ok || !officerResponse.ok) throw new Error("Database is not configured")
        const [incidentData, officerData] = await Promise.all([
          incidentResponse.json(),
          officerResponse.json(),
        ])
        if (!active) return
        setIncidents(incidentData.incidents)
        setOfficers(officerData.officers)
        setDatabaseStatus("connected")
      } catch {
        if (active) setDatabaseStatus("demo")
      }
    }
    loadDashboardData()
    return () => { active = false }
  }, [])
  const visible = useMemo(() => incidents.filter(i => (filter === "All" || i.priority === filter) && (i.title + i.location + i.id).toLowerCase().includes(search.toLowerCase())), [incidents, filter, search])
  const sendMessage = () => { if (!message.trim()) return; setMessages(m => [...m, { from: "user", text: message.trim() }, { from: "assistant", text: "Message received. This demo assistant is not connected to live dispatch data yet." }]); setMessage("") }
  const addIncident = async () => {
    const draft = { title: "New incident report", location: "Location pending verification", priority: "High" as const }
    try {
      const response = await fetch("/api/incidents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      })
      if (!response.ok) throw new Error("Incident API unavailable")
      const data = await response.json()
      setIncidents(items => [data.incident, ...items])
      setDatabaseStatus("connected")
    } catch {
      setIncidents(items => [{
        id: "DEMO-" + Date.now(),
        ...draft,
        time: "Just now",
        status: "New",
        officer: "Unassigned",
      }, ...items])
      setDatabaseStatus("demo")
    }
  }

  const updateIncidentStatus = async (item: Incident) => {
    const nextStatus = item.status === "New" ? "Dispatched" : item.status === "Dispatched" ? "In progress" : "New"
    try {
      const response = await fetch("/api/incidents/" + encodeURIComponent(item.id), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      })
      if (!response.ok) throw new Error("Incident API unavailable")
      const data = await response.json()
      setIncidents(items => items.map(current => current.id === item.id ? data.incident : current))
    } catch {
      setIncidents(items => items.map(current => current.id === item.id ? { ...current, status: nextStatus } : current))
      setDatabaseStatus("demo")
    }
  }
  return (
    <div className={dark ? "dashboard dark" : "dashboard light"}>
      <header className="topbar">
        <div className="brand"><div className="brand-mark"><ShieldCheck size={21}/></div><div><strong>CopConnectX</strong><span>COMMAND & RESPONSE</span></div></div>
        <div className="topbar-center"><span className="live-dot"/><span>CONTROL ROOM</span><span className="topbar-divider"/> <span className="muted">District Operations</span></div>
        <div className="top-actions"><span className="system-status"><Wifi size={14}/> {databaseStatus === "connected" ? "Database connected" : databaseStatus === "connecting" ? "Connecting database" : "Demo data · DB not configured"}</span><button className="icon-button" aria-label="Toggle theme" onClick={() => setDark(v => !v)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="icon-button notification" aria-label="Notifications"><Bell size={18}/><i/></button><div className="profile"><div className="avatar">{currentUser?.name?.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase() || "CC"}</div><div><b>{currentUser?.name || "Control Room"}</b><small>{currentUser?.role || "Authorised user"}</small></div>{currentUser?.role === "Admin" && <a href="/admin/users" className="profile-link">Users</a>}<button className="profile-signout" onClick={signOut} aria-label="Sign out" title="Sign out"><LogOut size={15}/></button></div></div>
      </header>
      <main className="workspace">
        <section className="welcome-row"><div><div className="eyebrow">FRIDAY, JANUARY 01, 2027 <span>•</span> SHIFT A</div><h1>Good evening, Control Room</h1><p>Here's what's happening across your district right now.</p></div><button className="primary-button" onClick={addIncident}><Plus size={17}/> Log incident</button></section>
        <section className="metric-grid">
          <div className="metric-card"><div className="metric-top"><span>Active incidents</span><span className="metric-icon red"><Siren size={18}/></span></div><strong>{incidents.length.toString().padStart(2,"0")}</strong><small className="metric-note"><b className="red-text">2 high priority</b> need attention</small></div>
          <div className="metric-card"><div className="metric-top"><span>Officers on duty</span><span className="metric-icon blue"><Users size={18}/></span></div><strong>{officers.length.toString().padStart(2, "0")}</strong><small className="metric-note"><b className="green-text">{officers.filter(o => o.status === "Available").length} available</b> in current roster</small></div>
          <div className="metric-card"><div className="metric-top"><span>Avg. response time</span><span className="metric-icon violet"><Clock3 size={18}/></span></div><strong>06:42 <em>min</em></strong><small className="metric-note"><b className="green-text">↓ 12%</b> vs. previous shift</small></div>
          <div className="metric-card"><div className="metric-top"><span>Resolved today</span><span className="metric-icon green"><Check size={18}/></span></div><strong>37</strong><small className="metric-note"><b className="green-text">+8</b> since last shift</small></div>
        </section>
        <section className="main-grid">
          <div className="panel incidents-panel"><div className="panel-heading"><div><div className="panel-title"><Activity size={18}/> Incident command</div><p>Monitor and coordinate incoming reports</p></div><span className="live-label"><i/> {databaseStatus === "connected" ? "DATABASE FEED" : "DEMO FEED"}</span></div>
            <div className="incident-toolbar"><div className="search-box"><Search size={15}/><input placeholder="Search incidents..." value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="filter-tabs">{["All","Critical","High","Medium"].map(f=><button key={f} className={filter===f?"selected":""} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
            <div className="incident-list">{visible.map(item=><article className="incident-item" key={item.id}><div className={"priority-rail "+item.priority.toLowerCase()}/><div className="incident-content"><div className="incident-line"><b>{item.title}</b><span className={"priority-pill "+item.priority.toLowerCase()}>{item.priority}</span></div><div className="incident-meta"><span>{item.id}</span><span><MapPin size={12}/>{item.location}</span><span><Clock3 size={12}/>{item.time}</span></div><div className="incident-bottom"><span className="assigned">Assigned: <b>{item.officer}</b></span><span className={"status "+item.status.toLowerCase().replace(" ","-")}>{item.status}</span></div></div><button className="more-button" aria-label={"Update "+item.id} onClick={()=>updateIncidentStatus(item)}><ChevronDown size={16}/></button></article>)}
              {visible.length===0&&<div className="empty-state">No incidents match this filter.</div>}</div>
            <div className="panel-footer">Showing {visible.length} of {incidents.length} incidents <button onClick={()=>{setFilter("All");setSearch("")}}>Clear filters</button></div>
          </div>
          <div className="panel officers-panel"><div className="panel-heading"><div><div className="panel-title"><Users size={18}/> Officers on duty</div><p>Field personnel and unit status</p></div><span className="count-badge">{officers.length} ACTIVE</span></div><div className="officer-list">{officers.map(o=><div className="officer-item" key={o.badge}><div className={"officer-avatar "+o.color}>{o.name.split(" ").map(n=>n[0]).join("")}</div><div className="officer-info"><b>{o.name}</b><small>{o.badge} · {o.unit}</small></div><span className={"officer-status "+o.status.toLowerCase().replace(" ","-")}><i/>{o.status}</span></div>)}</div><button className="text-action">View all officers <ChevronDown size={14}/></button>
            <div className="unit-summary"><div className="unit-heading">UNIT AVAILABILITY <span>6 units</span></div><div className="unit-bars"><div><span>Patrol</span><b>12/16</b><i><em style={{width:"75%"}}/></i></div><div><span>Traffic</span><b>4/5</b><i><em style={{width:"80%"}}/></i></div><div><span>Rapid response</span><b>2/3</b><i><em style={{width:"67%"}}/></i></div></div></div>
          </div>
        </section>
        <section className="bottom-grid">
          <div className="panel map-panel"><div className="panel-heading"><div><div className="panel-title"><MapPin size={18}/> District overview</div><p>Illustrative unit locations · live map integration pending</p></div><span className="map-legend"><i/> Patrol units</span></div><div className="map-placeholder"><div className="map-grid-lines"/><div className="map-road road-a"/><div className="map-road road-b"/><div className="map-road road-c"/><span className="map-area area-a">NORTH DISTRICT</span><span className="map-area area-b">CENTRAL DISTRICT</span><span className="map-area area-c">SOUTH DISTRICT</span>{[[23,35],[46,53],[70,27],[79,68],[36,76]].map(([x,y],i)=><span key={i} className="map-pin" style={{left:x+"%",top:y+"%"}}><MapPin size={16}/></span>)}<div className="map-caption"><MapPin size={13}/> Map preview · Connect a maps provider to enable live GPS</div></div></div>
          <div className="panel chat-panel"><div className="panel-heading"><div><div className="panel-title"><MessageSquare size={18}/> Dispatch assistant</div><p>Quick operational support</p></div><span className="assistant-tag">BETA</span></div><div className="chat-messages">{messages.map((m,i)=><div key={i} className={"chat-bubble "+m.from}>{m.text}</div>)}</div><form className="chat-compose" onSubmit={e=>{e.preventDefault();sendMessage()}}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ask the assistant..."/><button aria-label="Send message" type="submit"><Send size={16}/></button></form><div className="chat-disclaimer">Demo assistant · Not connected to emergency services</div></div>
        </section>
        <footer className="dashboard-footer"><span><Shield size={13}/> COPCONNECTX · COMMAND & RESPONSE PLATFORM</span><span>Dashboard v2.0 <i/> {databaseStatus === "connected" ? "PostgreSQL connected" : "Demo mode"}</span></footer>
      </main>
    </div>
  )
}
