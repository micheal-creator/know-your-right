import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { cn } from '../lib/format.js'

// Emergency rights card — "Rights on the Spot" modal that anyone can pull up
// in seconds during a live encounter with law enforcement or officials.
const EMERGENCY_TIPS = [
  {
    title: 'Right to remain silent',
    text: 'You do not have to answer questions beyond your name and address. Anything you say can be used against you.',
  },
  {
    title: 'Right to a lawyer',
    text: 'You can ask for a lawyer before making any statement. Do not sign anything until you speak with counsel.',
  },
  {
    title: 'Right to know why',
    text: 'If you are being stopped or detained, you may ask the officer: “Why am I being detained? Am I free to go?”',
  },
  {
    title: 'No unlawful search',
    text: 'You can decline a search of your person, phone, or vehicle unless the officer has a warrant or lawful cause.',
  },
  {
    title: 'Record legally',
    text: 'You may record officers in public spaces in Nigeria so long as you do not obstruct their duties.',
  },
]

const QUICK_CONTACTS = [
  { label: 'National Human Rights Commission', tel: '+234 708 063 1815' },
  { label: 'Legal Aid Council of Nigeria', tel: '+234 809 838 7477' },
  { label: 'Police Complaint Response Unit', tel: '08057000002' },
  { label: 'Emergency (Police)', tel: '199' },
]

export default function EmergencyQuickCard({ isOpen, onClose }) {
  if (!isOpen) return null

  const [tab, setTab] = useState('rights')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Emergency rights card">
      {/* Close on backdrop */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-lg max-h-[90vh] rounded-xl3 bg-card border border-line shadow-lift overflow-hidden flex flex-col">
        <div className="bg-forest p-4 flex items-center justify-between">
          <button onClick={onClose} className="tap text-white/70 hover:text-white" aria-label="Close">
            <X size={22} strokeWidth={2} />
          </button>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
              <ShieldAlert size={20} strokeWidth={2} />
            </span>
            <h2 className="font-heading text-[18px] font-bold text-white">Rights on the Spot</h2>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Tab list */}
          <div className="hidden md:flex flex-col border-r border-line w-48 bg-paper/50">
            <button
              onClick={() => setTab('rights')}
              className={cn(
                'tap w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors border-b border-line',
                tab === 'rights' ? 'bg-accent text-white' : 'text-muted hover:text-forest hover:bg-accent/10',
              )}
              role="tab"
              aria-selected={tab === 'rights'}
            >
              <Shield size={18} className="shrink-0" />
              Your Rights
            </button>
            <button
              onClick={() => setTab('contacts')}
              className={cn(
                'tap w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors border-b border-line',
                tab === 'contacts' ? 'bg-accent text-white' : 'text-muted hover:text-forest hover:bg-accent/10',
              )}
              role="tab"
              aria-selected={tab === 'contacts'}
            >
              <Phone size={18} className="shrink-0" />
              Emergency Contacts
            </button>
            <button
              onClick={() => setTab('record')}
              className={cn(
                'tap w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors border-b border-line',
                tab === 'record' ? 'bg-accent text-white' : 'text-muted hover:text-forest hover:bg-accent/10',
              )}
              role="tab"
              aria-selected={tab === 'record'}
            >
              <Mic size={18} className="shrink-0" />
              Record Incident
            </button>
          </div>

          {/* Tab panels */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {tab === 'rights' && (
              <div className="space-y-3">
                <p className="text-sm text-muted">Stay calm. Know your rights. You are not alone.</p>
                {EMERGENCY_TIPS.map((tip, i) => (
                  <div key={i} className="card p-4 border-t-2 border-forest">
                    <div className="flex gap-2">
                      <span className="shrink-0 grid h-8 w-8 place-items-center rounded-lg bg-accent/10 text-accent">
                        <span className="text-[12px] font-bold">{i + 1}</span>
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-ink">{tip.title}</p>
                        <p className="mt-1 text-sm text-muted leading-snug">{tip.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <Link to="/hire" className="btn-primary w-full mt-3 inline-flex justify-center">
                  Connect to a real lawyer <Icon name="ChevronRight" size={16} />
                </Link>
              </div>
            )}

            {tab === 'contacts' && (
              <div className="space-y-3">
                <p className="text-sm text-muted">Call or WhatsApp these numbers immediately if you need help.</p>
                {QUICK_CONTACTS.map((c, i) => (
                  <div key={i} className="card p-4 border-t-2 border-forest flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-ink">{c.label}</p>
                      <p className="mt-1 text-sm text-faint" aria-label={c.label}>
                        {c.tel}
                      </p>
                    </div>
                    <button
                      onClick={() => window.location.href = `tel:${c.tel.replace(/\s/g, '')}`}
                      className="tap grid h-10 w-10 place-items-center rounded-lg border border-line bg-white/60 text-muted hover:bg-accentGreen hover:text-white transition-colors"
                      aria-label={`Call ${c.label}`}
                    >
                      <Phone size={18} strokeWidth={2} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {tab === 'record' && (
              <div className="space-y-3 text-center">
                <div className="grid h-20 w-20 mx-auto place-items-center rounded-full bg-accent/10 text-accent mb-3">
                  <Mic size={32} strokeWidth={1.5} />
                </div>
                <p className="font-heading text-[18px] font-bold text-ink">Record this incident</p>
                <p className="mt-1 text-muted max-w-sm mx-auto leading-relaxed">
                  Securely record audio and save a timestamped copy on your device. You can share it later with a lawyer or human rights body.
                </p>
                <button onClick={onClose} className="btn-primary mt-6 w-full inline-flex justify-center">
                  Open Evidence Vault <Icon name="ArrowRight" size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="p-3 border-t border-line text-xs text-faint text-center">
          Not legal advice. For emergencies, dial 199 or go to the nearest police division immediately.
        </div>
      </div>
    </div>
  )
}
