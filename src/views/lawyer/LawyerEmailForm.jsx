import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'
import { emails, EMAIL_STATUSES } from '../../services/emails.js'
import { clients } from '../../services/clients.js'
import { useCollection } from '../../services/useStore.js'
import { cn } from '../../lib/format.js'

export default function LawyerEmailForm() {
  useCollection(clients)
  useCollection(emails)
  const navigate = useNavigate()

  const [to, setTo] = useState('')
  const [toName, setToName] = useState('')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')

  const clientList = clients.all()
  const clientOptions = clientList.map((c) => ({ value: c.email, label: c.name, phone: c.phone }))

  function handleSelect(e) {
    const val = e.target.value
    const client = clientOptions.find((o) => o.value === val)
    if (client) {
      setTo(client.value)
      setToName(client.label)
    }
  }

  async function sendEmail() {
    if (!to || !subject || !body.trim()) {
      alert('Please fill in all fields')
      return
    }

    const newEmail = emails.upsert({
      to, toName, subject, body: body.trim(), status: 'sent',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })

    alert('Email sent! In demo mode this is saved locally. With a real email provider, it would be delivered.')
    navigate('/lawyer')
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[24px]">Send Email</h1>
        <p className="mt-1 text-muted">Compose a message to send to one of your clients.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-ink">Client</label>
          <select value={to} onChange={handleSelect} className="w-full rounded-xl2 border border-line bg-card px-4 py-3 text-base focus:border-accent">
            <option value="">Select a client</option>
            {clientOptions.map((c) => (
              <option key={c.value} value={c.value}>{c.label} ({c.phone})</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-ink">Email</label>
          <input type="email" value={toName} onChange={(e) => setToName(e.target.value)} className="w-full rounded-xl2 border border-line bg-card px-4 py-3 text-base focus:border-accent" placeholder="name@example.com" />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-ink">Subject</label>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-xl2 border border-line bg-card px-4 py-3 text-base focus:border-accent" placeholder="Re: your case update" />
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-ink">Message</label>
        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={8} className="w-full rounded-xl2 border border-line bg-card px-4 py-3 text-base focus:border-accent" placeholder="Type your message here..." />
      </div>

      <div className="flex items-center gap-2 pt-2">
        <button onClick={sendEmail} className="btn-primary">
          <Icon name="Send" size={18} /> Send email
        </button>
        <button onClick={() => navigate('/lawyer')} className="btn-outline">
          Cancel
        </button>
      </div>
    </div>
  )
}