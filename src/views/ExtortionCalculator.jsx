import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { OFFENCES, findOffence } from '../data/extortionChecker.js'
import { cn } from '../lib/format.js'

export default function ExtortionCalculator() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)

  const matching = query ? OFFENCES.filter((o) => o.title.toLowerCase().includes(query.toLowerCase())) : []

  function handleCheck(e) {
    e.preventDefault()
    setResult(findOffence(query))
  }

  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to home
      </Link>

      <header className="card p-5 border-t-2 border-forest">
        <div className="flex items-center gap-3 mb-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-forest/10 text-forest">
            <Icon name="ShieldAlert" size={24} strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-[20px] font-bold text-ink">Fine & Extortion Checker</h1>
            <p className="text-sm text-muted">Check if a roadside demand is lawful — and what the official fine should be.</p>
          </div>
        </div>

        <form onSubmit={handleCheck} className="space-y-3">
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-ink">
            What were you accused of?
          </label>
          <input
            type="search"
            inputMode="search"
            placeholder="e.g. “no driver’s licence”, “speeding”, “seat belt”"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="tap w-full rounded-full border border-line bg-white py-3.5 pl-4 pr-4 text-[14px] text-ink shadow-sm placeholder:text-faint focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            className="tap w-full rounded-xl bg-forest text-white py-3 font-semibold hover:bg-forest-deep transition-colors"
          >
            Check the law
          </button>
          {matching.length > 0 && query && !result && (
            <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {matching.slice(0, 6).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => {
                    setQuery(o.title)
                    setResult(o)
                  }}
                  className="tap inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs text-muted hover:border-accent hover:text-accent transition-colors"
                >
                  {o.title}
                </button>
              ))}
            </div>
          )}
        </form>
      </header>

      {result && (
        <section className="space-y-4">
          <div className="card p-5 border-t-2 border-forest">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-heading text-[18px] font-bold text-ink">{result.title}</h2>
                <p className="mt-1 text-xs text-muted font-semibold uppercase tracking-wider">{result.authority}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-warn bg-warnsoft px-3 py-1 text-[11px] font-bold text-warn">
                <Icon name="AlertTriangle" size={12} strokeWidth={2} />
                Cash demand?
              </span>
            </div>

            <div className="mt-4 pt-4 border-t border-line space-y-3">
              <div className="flex items-start justify-between gap-2 text-sm">
                <span className="text-faint">Official fine (guide)</span>
                <span className="font-semibold text-ink">{result.officialFine}</span>
              </div>
              <div className="flex items-start justify-between gap-2 text-sm">
                <span className="text-faint">Pay cash on the spot?</span>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 text-[11px] font-bold uppercase',
                    result.cashOnSpot ? 'bg-danger/10 text-danger border border-danger/20' : 'bg-accent-soft text-accent border border-accent/20',
                  )}
                >
                  {result.cashOnSpot ? 'Yes' : 'No'}
                </span>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-xl bg-warnsoft border border-warn/20">
              <p className="text-[13px] text-warn leading-relaxed">
                <span className="font-bold">What to do:</span> {result.advice}
              </p>
            </div>

            <p className="mt-3 text-[11px] text-faint text-center">
              This is a general guide, not legal advice. Confirm with FRSC or speak to a lawyer before acting.
            </p>

            <div className="mt-4 flex gap-2">
              <Link to="/hire" className="flex-1 btn-primary inline-flex justify-center text-center">
                Connect to a lawyer
              </Link>
            </div>
          </div>
        </section>
      )}

      {!result && query && (
        <div className="card p-5 text-center text-sm text-muted">
          We couldn’t find an exact match for “{query}”. Try a simpler term, or speak to a lawyer.
          <Link to="/hire" className="mt-3 inline-block text-accent font-semibold underline-offset-2 hover:underline">
            Hire a lawyer →
          </Link>
        </div>
      )}
    </div>
  )
}
