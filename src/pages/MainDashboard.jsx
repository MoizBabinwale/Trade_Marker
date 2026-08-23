import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock3, FilePlus2, MoreHorizontal, Plus } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { applications, hearings, notifications, tasks, trend } from '../data/mockData'
import '../styles/mainDashboard.css'

function Metric({ label, value, detail, tone = '' }) {
  return <div className="jd-metric"><span>{label}</span><strong>{value}</strong><small className={tone}>{detail}</small></div>
}

export default function MainDashboard() {
  return <div className="jd-dashboard">
    <header className="jd-dashboard-head">
      <div><span className="eyebrow">PRACTICE OVERVIEW</span><h1>Good morning, Ananya.</h1><p>Tuesday, 23 August 2026 · Mehta & Associates</p></div>
      <div className="jd-actions"><button className="jd-secondary"><Plus size={15} /> New client</button><Link to="/applications/new" className="jd-primary"><FilePlus2 size={15} /> New application</Link></div>
    </header>

    <section className="jd-metric-grid">
      <Metric label="Open matters" value="128" detail="46 clients" tone="positive" />
      <Metric label="Deadlines · 30 days" value="09" detail="3 due this week" tone="warning" />
      <Metric label="Unpaid invoices" value="₹1,84,250" detail="12 invoices" tone="warning" />
      <Metric label="New intakes" value="04" detail="Awaiting review" tone="positive" />
    </section>

    <div className="jd-main-grid">
      <section className="jd-card jd-chart-card"><div className="jd-card-head"><div><span className="eyebrow">PORTFOLIO PULSE</span><h2>Matter activity</h2></div><button className="jd-more"><MoreHorizontal size={18} /></button></div><div className="jd-chart-legend"><span><i /> Applications</span><span>Last 6 months <strong>+18.4%</strong></span></div><div className="jd-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trend}><defs><linearGradient id="jdFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b7a78" stopOpacity=".2" /><stop offset="1" stopColor="#2b7a78" stopOpacity="0" /></linearGradient></defs><CartesianGrid vertical={false} stroke="#e7ecec" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#7a888b', fontSize: 11 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#7a888b', fontSize: 11 }} /><Tooltip /><Area type="monotone" dataKey="applications" stroke="#2b7a78" fill="url(#jdFill)" strokeWidth={2.5} /></AreaChart></ResponsiveContainer></div></section>
      <section className="jd-card jd-deadlines"><div className="jd-card-head"><div><span className="eyebrow">CALENDAR</span><h2>Upcoming deadlines</h2></div><Link to="/hearings">Calendar <ArrowRight size={13} /></Link></div>{hearings.map((hearing) => <div className="jd-deadline" key={hearing.id}><div className="jd-date"><strong>{hearing.date.split(' ')[0]}</strong><small>{hearing.date.split(' ')[1].slice(0, 3)}</small></div><div><strong>{hearing.trademark}</strong><span>{hearing.mode} hearing · {hearing.time}</span></div><ArrowRight size={14} /></div>)}<Link className="jd-card-link" to="/hearings">View all deadlines <ArrowRight size={14} /></Link></section>
    </div>

    <div className="jd-bottom-grid">
      <section className="jd-card jd-matters"><div className="jd-card-head"><div><span className="eyebrow">ACTIVE WORK</span><h2>Recent matters</h2></div><Link to="/applications">View all <ArrowRight size={13} /></Link></div><div className="jd-matter-list">{applications.slice(0, 5).map((item) => <Link to={`/applications/${item.id}`} className="jd-matter" key={item.id}><span className="jd-matter-icon">{item.trademark.slice(0, 1)}</span><span><strong>{item.trademark}</strong><small>{item.applicant} · {item.id}</small></span><span className="jd-matter-status">{item.status}</span><ArrowRight size={14} /></Link>)}</div></section>
      <section className="jd-card jd-activity"><div className="jd-card-head"><div><span className="eyebrow">RECENT ACTIVITY</span><h2>Firm activity</h2></div><button className="jd-more"><MoreHorizontal size={18} /></button></div><div className="jd-activity-list">{notifications.slice(0, 4).map((item) => <div className="jd-activity-item" key={item.id}><span className={`jd-activity-icon ${item.tone}`}><CheckCircle2 size={15} /></span><span><strong>{item.title}</strong><small>{item.body}</small><em>{item.time}</em></span></div>)}</div></section>
    </div>

    <section className="jd-focus"><div className="jd-focus-copy"><span className="eyebrow">TODAY'S FOCUS</span><h2>Keep the docket moving.</h2><p>{tasks.filter((task) => task.status !== 'Completed').length} tasks need attention across your active matters.</p></div><div className="jd-focus-tasks">{tasks.slice(0, 3).map((task) => <Link to="/tasks" key={task.id}><span className={`jd-task-dot ${task.priority.toLowerCase()}`} /><span><strong>{task.title}</strong><small>{task.application} · Due {task.due}</small></span><Clock3 size={14} /></Link>)}</div></section>
  </div>
}
