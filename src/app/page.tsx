"use client";

import {
  Activity, Bell, CalendarDays, ChevronDown, ChevronRight, Clock3,
  FileText, HeartPulse, Home, LogOut, Menu, MessageCircle, Pill,
  Plus, Search, Settings, ShieldCheck, Stethoscope, UserRound, X,
  ArrowUpRight, Download, Video, CheckCircle2, AlertCircle
} from "lucide-react";
import { useState } from "react";

type Appointment = {
  id: number; title: string; clinician: string; date: string; time: string;
  kind: string; status: "Confirmed" | "Pending";
};

const appointments: Appointment[] = [
  { id: 1, title: "General consultation", clinician: "Dr. Olivia Bennett", date: "Tue, Dec 8, 2026", time: "10:30 AM", kind: "Video visit", status: "Confirmed" },
  { id: 2, title: "Follow-up appointment", clinician: "Dr. James Wilson", date: "Fri, Dec 18, 2026", time: "2:00 PM", kind: "In-person", status: "Pending" },
];

const records = [
  { name: "Annual health assessment", detail: "Nov 18, 2026 · PDF document", tag: "Visit summary" },
  { name: "Blood test results", detail: "Oct 29, 2026 · PDF document", tag: "Lab results" },
  { name: "Prescription summary", detail: "Oct 12, 2026 · PDF document", tag: "Prescription" },
];

export default function PatientPortal() {
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [notice, setNotice] = useState("");

  const nav = [
    { label: "Overview", icon: Home },
    { label: "Appointments", icon: CalendarDays },
    { label: "Medical records", icon: FileText },
    { label: "Prescriptions", icon: Pill },
    { label: "Messages", icon: MessageCircle, count: "2" },
  ];

  function choose(label: string) {
    setActive(label);
    setMobileOpen(false);
    if (label !== "Overview") setNotice(`${label} section selected. Connect this section to your backend to load real data.`);
    else setNotice("");
  }

  return (
    <main className="app-shell">
      {mobileOpen && <button aria-label="Close navigation" className="mobile-scrim" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><HeartPulse size={22} /></div>
          <div><strong>carewell</strong><span> PATIENT PORTAL</span></div>
          <button className="mobile-close" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X size={19}/></button>
        </div>

        <div className="workspace-label">MENU</div>
        <nav className="nav-list">
          {nav.map(({ label, icon: Icon, count }) => (
            <button key={label} onClick={() => choose(label)} className={`nav-item ${active === label ? "active" : ""}`}>
              <Icon size={18} strokeWidth={1.8}/><span>{label}</span>{count && <small>{count}</small>}
            </button>
          ))}
        </nav>

        <div className="workspace-label tools-label">ACCOUNT</div>
        <nav className="nav-list">
          <button className={`nav-item ${active === "Profile" ? "active" : ""}`} onClick={() => choose("Profile")}><UserRound size={18}/><span>My profile</span></button>
          <button className={`nav-item ${active === "Settings" ? "active" : ""}`} onClick={() => choose("Settings")}><Settings size={18}/><span>Settings</span></button>
        </nav>

        <div className="sidebar-help">
          <div className="help-icon"><ShieldCheck size={19}/></div>
          <strong>Your health, protected</strong>
          <p>Your information should only be accessible to you and authorized care providers.</p>
          <button onClick={() => setNotice("Security information: this starter UI is a demo and is not connected to a secure patient database.")}>Learn about privacy <ArrowUpRight size={14}/></button>
        </div>

        <button className="profile-mini" onClick={() => choose("Profile")}>
          <div className="avatar">JD</div>
          <div className="profile-mini-text"><strong>Jordan Davis</strong><span>Patient account</span></div>
          <ChevronDown size={16}/>
        </button>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="top-left">
            <button className="menu-toggle" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={21}/></button>
            <div className="breadcrumb">Portal <ChevronRight size={14}/> <strong>{active}</strong></div>
          </div>
          <div className="top-actions">
            <label className="search-box"><Search size={17}/><input placeholder="Search portal..." aria-label="Search portal"/></label>
            <button className="icon-button notification" aria-label="Notifications" onClick={() => setNotice("You are all caught up on notifications.")}><Bell size={19}/><i/></button>
            <div className="top-avatar">JD</div>
          </div>
        </header>

        <div className="content">
          {notice && <div className="notice"><AlertCircle size={17}/><span>{notice}</span><button aria-label="Dismiss" onClick={() => setNotice("")}><X size={16}/></button></div>}
          <div className="welcome-row">
            <div>
              <div className="eyebrow">TUESDAY, DECEMBER 1, 2026</div>
              <h1>{active === "Overview" ? "Good morning, Jordan" : active}</h1>
              <p className="subtitle">{active === "Overview" ? "Here’s an overview of your health and upcoming care." : `Manage your ${active.toLowerCase()} information.`}</p>
            </div>
            <button className="primary-button" onClick={() => setShowBooking(true)}><Plus size={17}/> Book an appointment</button>
          </div>

          <div className="privacy-banner">
            <div className="privacy-symbol"><ShieldCheck size={20}/></div>
            <div><strong>Your care, all in one place</strong><p>View appointments, keep track of your health records, and stay connected with your care team.</p></div>
            <button onClick={() => setNotice("This is a visual demo. No real medical information is stored or transmitted.")}>Learn more <ArrowUpRight size={14}/></button>
          </div>

          <div className="section-heading"><div><h2>Your health snapshot</h2><p>A quick look at your care activity</p></div><button className="text-button" onClick={() => choose("Medical records")}>View health records <ChevronRight size={15}/></button></div>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Upcoming appointments</span><div className="stat-icon blue"><CalendarDays size={19}/></div></div><strong className="stat-number">2</strong><span className="stat-foot"><span className="dot green-dot"/> Next visit in 7 days</span></div>
            <div className="stat-card"><div className="stat-top"><span>Medical records</span><div className="stat-icon purple"><FileText size={19}/></div></div><strong className="stat-number">8</strong><span className="stat-foot">Across 4 categories</span></div>
            <div className="stat-card"><div className="stat-top"><span>Active prescriptions</span><div className="stat-icon orange"><Pill size={19}/></div></div><strong className="stat-number">1</strong><span className="stat-foot">Last updated Nov 18</span></div>
            <div className="stat-card"><div className="stat-top"><span>Care team</span><div className="stat-icon teal"><Stethoscope size={19}/></div></div><strong className="stat-number">3</strong><span className="stat-foot">Your connected providers</span></div>
          </div>

          <div className="dashboard-grid">
            <section className="panel appointments-panel">
              <div className="panel-heading"><div><h2>Upcoming appointments</h2><p>Your scheduled visits</p></div><button className="subtle-button" onClick={() => choose("Appointments")}>See all <ChevronRight size={15}/></button></div>
              <div className="appointment-list">
                {appointments.map((a) => (
                  <div className="appointment" key={a.id}>
                    <div className="date-tile"><span>{a.date.split(" ")[0].replace(",", "").toUpperCase()}</span><strong>{a.date.split(" ")[2].replace(",", "")}</strong></div>
                    <div className="appointment-info"><strong>{a.title}</strong><span>{a.clinician}</span><div className="appointment-meta"><span><Clock3 size={13}/>{a.time}</span><span>{a.kind === "Video visit" ? <Video size={13}/> : <UserRound size={13}/ >}{a.kind}</span></div></div>
                    <span className={`status ${a.status === "Confirmed" ? "confirmed" : "pending"}`}>{a.status}</span>
                  </div>
                ))}
              </div>
              <button className="outline-button full-button" onClick={() => setShowBooking(true)}><Plus size={16}/> Schedule a new appointment</button>
            </section>

            <section className="panel care-panel">
              <div className="panel-heading"><div><h2>Your care team</h2><p>People supporting your health</p></div><button className="more-button" aria-label="More care team options">•••</button></div>
              <div className="doctor-row"><div className="doctor-avatar doctor-one">OB</div><div className="doctor-info"><strong>Dr. Olivia Bennett</strong><span>General Practitioner</span><small><span className="online-dot"/> Available for messages</small></div><button className="round-arrow" aria-label="Message Dr. Bennett" onClick={() => choose("Messages")}><MessageCircle size={17}/></button></div>
              <div className="doctor-row"><div className="doctor-avatar doctor-two">JW</div><div className="doctor-info"><strong>Dr. James Wilson</strong><span>Cardiology</span><small>Care team member</small></div><button className="round-arrow" aria-label="Message Dr. Wilson" onClick={() => choose("Messages")}><MessageCircle size={17}/></button></div>
              <button className="text-button team-link" onClick={() => setNotice("Your care team directory will be available when connected to your backend.")}>View care team <ChevronRight size={15}/></button>
            </section>

            <section className="panel records-panel">
              <div className="panel-heading"><div><h2>Recent medical records</h2><p>Your latest health documents</p></div><button className="subtle-button" onClick={() => choose("Medical records")}>View all <ChevronRight size={15}/></button></div>
              <div className="record-list">
                {records.map((r) => <div className="record-row" key={r.name}><div className="record-icon"><FileText size={18}/></div><div className="record-info"><strong>{r.name}</strong><span>{r.detail}</span></div><span className="record-tag">{r.tag}</span><button className="download-button" aria-label={`Download ${r.name}`} onClick={() => setNotice("Demo only: connect secure document storage before enabling downloads.")}><Download size={17}/></button></div>)}
              </div>
            </section>

            <section className="wellness-card">
              <div className="wellness-icon"><Activity size={20}/></div>
              <span className="wellness-label">A LITTLE REMINDER</span>
              <h2>Your health journey<br/>is a partnership.</h2>
              <p>Have a question before your next visit? Send a message to your care team.</p>
              <button onClick={() => choose("Messages")}>Message your care team <ArrowUpRight size={15}/></button>
              <div className="wellness-decoration"><HeartPulse size={104}/></div>
            </section>
          </div>
          <footer className="footer"><span>© 2026 Carewell Health Portal · Demo interface</span><span><ShieldCheck size={14}/> Privacy-first care experience</span></footer>
        </div>
      </section>

      {showBooking && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowBooking(false); }}>
        <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <div className="modal-heading"><div><span className="eyebrow">APPOINTMENTS</span><h2 id="booking-title">Request an appointment</h2><p>Choose a visit type and preferred date.</p></div><button className="icon-button" aria-label="Close" onClick={() => setShowBooking(false)}><X size={19}/></button></div>
          <form onSubmit={(e) => { e.preventDefault(); setShowBooking(false); setNotice("Appointment request captured in this demo. Connect the booking API to submit real requests."); }}>
            <label>Appointment type<select required defaultValue=""><option value="" disabled>Select a visit type</option><option>General consultation</option><option>Follow-up appointment</option><option>Specialist consultation</option></select></label>
            <label>Preferred date<input required type="date" min="2026-12-01"/></label>
            <label>Preferred time<select required defaultValue=""><option value="" disabled>Select a time</option><option>Morning (9 AM – 12 PM)</option><option>Afternoon (1 PM – 5 PM)</option></select></label>
            <label>Additional notes<textarea rows={3} placeholder="Share anything you'd like your care team to know (optional)."/></label>
            <div className="modal-actions"><button type="button" className="outline-button" onClick={() => setShowBooking(false)}>Cancel</button><button type="submit" className="primary-button">Submit request <ArrowUpRight size={15}/></button></div>
          </form>
          <p className="modal-disclaimer"><ShieldCheck size={14}/> Demo only. Do not enter real medical or personal information.</p>
        </div>
      </div>}
    </main>
  );
}
