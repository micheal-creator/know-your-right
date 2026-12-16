import { Link } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import { clients } from '../../services/clients.js'
import { files } from '../../services/files.js'
import { complaints } from '../../services/complaints.js'
import { useCollection } from '../../services/useStore.js'
import { useSettings } from '../../services/settings.js'

function Stat({ icon, label, value, to }) {
  return (
    <Link to={to} className="card block p-4 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent">
          <Icon name={icon} size={18} />
        </span>
        <Icon name="ChevronRight" size={16} className="text-faint" />
      </div>
      <p className="mt-2 font-heading text-[22px] font-bold leading-none text-ink">{value}</p>
      <p className="mt-1 text-[12px] text-muted">{label}</p>
    </Link>
  )
}

export default function LawyerDashboard() {
  useCollection(clients)
  useCollection(files)
  useCollection(complaints)
  const settings = useSettings()

  const myClients = clients.all().length
  const myFiles = files.all().length
  const openComplaints = complaints.all().filter((c) => c.status === 'open').length

  return (
    <div className="space-y-6">
      <header>
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">{settings.name}</p>
        <h1 className="mt-1 font-heading text-[26px] font-bold">Welcome back</h1>
        <p className="mt-1 text-muted">Manage your practice, clients, and cases all in one place.</p>
      </header>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <Stat icon="User" label="My Clients" value={myClients} to="/lawyer/clients" />
        <Stat icon="FileText" label="My Files" value={myFiles} to="/lawyer/files" />
        <Stat icon="AlertTriangle" label="Open Complaints" value={openComplaints} to="/lawyer/cases" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link to="/lawyer/clients" className="card flex items-center gap-4 p-5 hover:-translate-y-0.5 transition-transform">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent"><Icon name="User" size={20} /></span>
          <div><p className="font-heading text-[17px] font-bold">My Clients</p><p className="text-[13px] text-muted">View, contact, and manage client cases</p></div>
        </Link>
        <Link to="/lawyer/messages" className="card flex items-center gap-4 p-5 hover:-translate-y-0.5 transition-transform">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent"><Icon name="MessageSquare" size={20} /></span>
          <div><p className="font-heading text-[17px] font-bold">Messages</p><p className="text-[13px] text-muted">Communicate directly with clients</p></div>
        </Link>
        <Link to="/lawyer/email" className="card flex items-center gap-4 p-5 hover:-translate-y-0.5 transition-transform">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent"><Icon name="Mail" size={20} /></span>
          <div><p className="font-heading text-[17px] font-bold">Send Email</p><p className="text-[13px] text-muted">Compose and send professional emails</p></div>
        </Link>
      </div>
    </div>
  )
}