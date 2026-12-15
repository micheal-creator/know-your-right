import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { LEGAL_AID, searchDirectory } from '../data/legalAidDirectory.js'
import { cn } from '../lib/format.js'

export default function LegalAidDirectory() {
  const [query, setQuery] = useState('')
  const results = searchDirectory(query)

  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to home
      </Link>

      <header className="card p-5 border-t-2 border-forest">
        <div className="flex items-center gap-3 mb-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-forest/10 text-forest">
            <Icon name="Users" size={24} strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-[20px] font-bold text-ink">Legal Aid & Human Rights</h1>
            <p className="text-sm text-muted">Free and low-cost help when your rights are violated.</p>
          </div>
        </div>

        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint">
            <Icon name="Search" size={18} strokeWidth={1.6} />
          </span>
          <input
            type="search"
            inputMode="search"
            placeholder="Search by name, type, or location…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="tap w-full rounded-full border border-line bg-white pl-11 pr-4 py-3 text-[14px] text-ink shadow-sm placeholder:text-faint focus:border-accent focus:outline-none"
          />
        </div>

        <p className="mt-3 text-xs text-faint">
          {results.length} organisation{results.length !== 1 ? 's' : ''} found
        </p>
      </header>

      <section className="space-y-3">
        {results.length === 0 ? (
          <div className="card p-8 text-center text-sm text-faint">
            No organisations match your search.
          </div>
        ) : (
          results.map((org) => (
            <div key={org.id} className="card p-4 border-t-2 border-forest">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="font-heading text-[16px] font-bold text-ink">{org.name}</h2>
                    {org.free && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-accent bg-accent/10 px-2 py-0.5 text-[10px] font-bold text-accent uppercase tracking-wider">
                        Free
                      </span>
                    )}
                  </div>
                  {org.contactPerson && (
                    <p className="text-[12px] text-forest font-medium mb-1">
                      {org.contactPerson}{org.rank ? ` — ${org.rank}` : ''}
                    </p>
                  )}
                  <p className="text-[13px] text-muted">{org.type}</p>
                  <p className="mt-1.5 text-sm text-ink leading-relaxed">{org.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-faint">
                    <span>📍 {org.location}</span>
                    {org.phone && <span>📞 {org.phone}</span>}
                    {org.email && <span>✉️ {org.email}</span>}
                  </div>
                </div>
                <div className="flex shrink-0 items-start gap-2">
                  {org.phone && (
                    <button
                      onClick={() => (window.location.href = `tel:${org.phone.replace(/\s/g, '').replace('+', '')}`)}
                      className="tap grid h-10 w-10 place-items-center rounded-lg border border-line bg-white/60 text-muted hover:bg-accentGreen hover:text-white transition-colors"
                      aria-label={`Call ${org.name}`}
                    >
                      <Icon name="Phone" size={18} strokeWidth={2} />
                    </button>
                  )}
                  {org.website && (
                    <a
                      href={`https://${org.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap grid h-10 w-10 place-items-center rounded-lg border border-line bg-white text-muted hover:bg-accentGreen hover:text-white transition-colors"
                      aria-label={`Visit ${org.name} website`}
                    >
                      <Icon name="ExternalLink" size={16} strokeWidth={2} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </section>

      <div className="p-4 border-t border-line text-xs text-faint text-center">
        These are public helplines and directories. In a life-threatening emergency, dial 199 or go to the nearest police division immediately.
      </div>
    </div>
  )
}
