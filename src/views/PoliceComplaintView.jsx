import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { COMPLAINT_FIELDS, COMPLAINT_AGENCIES, COMPLAINT_TIPS } from '../data/policeComplaints.js'

export default function PoliceComplaintView() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({})
  const [agency, setAgency] = useState('pcru')

  const selectedAgency = COMPLAINT_AGENCIES.find((a) => a.id === agency)

  if (submitted) {
    return (
      <div className="space-y-5">
        <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          Back to home
        </Link>

        <header className="card p-5 border-t-2 border-forest text-center">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-accent text-white mx-auto mb-4">
            <Icon name="CheckCircle" size={30} />
          </div>
          <h1 className="font-heading text-[20px] font-bold text-ink">Complaint submitted</h1>
          <p className="mt-1 text-muted">Your complaint details have been recorded on this device. Contact the agency directly to file it.</p>

          <div className="mt-5 card p-4 border-t-2 border-forest">
            <h3 className="font-heading text-[15px] font-bold text-ink mb-2">Send your complaint to:</h3>
            <div className="card p-3 border-t-2 border-accent">
              <h4 className="font-heading text-[14px] font-bold text-ink">{selectedAgency.name}</h4>
              <p className="mt-1 text-sm text-muted">{selectedAgency.description}</p>
              {selectedAgency.phone && (
                <p className="mt-1 text-sm text-ink">
                  <Icon name="Phone" size={16} className="mr-1 shrink-0" />
                  {selectedAgency.phone}
                </p>
              )}
              {selectedAgency.email && (
                <p className="mt-1 text-sm text-ink">
                  <Icon name="MessageCircle" size={16} className="mr-1 shrink-0" />
                  {selectedAgency.email}
                </p>
              )}
              {selectedAgency.website && (
                <p className="mt-1 text-sm text-ink">
                  <Icon name="ExternalLink" size={16} className="mr-1 shrink-0" />
                  {selectedAgency.website}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5">
            <button onClick={() => setSubmitted(false)} className="btn-outline inline-flex items-center gap-1">
              <Icon name="ArrowLeft" size={16} /> Start another complaint
            </button>
          </div>
        </header>
      </div>
    )
  }

  return (
    <div className="space-y-5 max-w-md mx-auto">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to home
      </Link>

      <header className="card p-5 border-t-2 border-forest">
        <div className="flex items-center gap-3 mb-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-forest/10 text-forest">
            <Icon name="FileCheck" size={24} strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-[20px] font-bold text-ink">Report Police Misconduct</h1>
            <p className="text-sm text-muted">File a complaint for extortion, brutality, or rights violations.</p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            setFormData(Object.fromEntries(new FormData(e.target)))
            setSubmitted(true)
          }}
          className="space-y-4"
        >
          {COMPLAINT_FIELDS.map((field) => (
            <div key={field.id}>
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.id}
                placeholder={field.placeholder}
                className={`tap w-full rounded-full border border-line bg-white py-3 pl-4 pr-4 text-[14px] text-ink shadow-sm placeholder:text-faint focus:border-accent focus:outline-none ${
                  field.type === 'textarea' ? 'h-32 pl-4 pr-4 pt-3 resize-none' : ''
                }`}
              />
            </div>
          ))}

          <div>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">Send complaint to</label>
            <select
              name="agency"
              value={agency}
              onChange={(e) => setAgency(e.target.value)}
              className="tap w-full rounded-full border border-line bg-white py-3 pl-4 pr-4 text-[14px] text-ink shadow-sm focus:border-accent focus:outline-none"
            >
              {COMPLAINT_AGENCIES.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-2 text-xs text-faint">
            {COMPLAINT_TIPS.map((tip, i) => (
              <p key={i} className="flex items-start gap-1 text-[11px] leading-relaxed">
                <Icon name="AlertTriangle" size={12} strokeWidth={2} className="text-accent mt-0.5 shrink-0" />
                {tip}
              </p>
            ))}
          </div>

          <button type="submit" className="tap w-full rounded-xl bg-forest text-white py-3 font-semibold hover:bg-forest-deep transition-colors">
            Record complaint
          </button>

          <p className="mt-3 text-[11px] text-faint text-center">
            Complaint details are saved on this device only. For emergencies, dial 199 immediately.
          </p>
        </form>
      </header>
    </div>
  )
}
