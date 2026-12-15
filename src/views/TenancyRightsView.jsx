import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function TenancyRightsView() {
  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to home
      </Link>

      <header className="card p-5 border-t-2 border-forest">
        <div className="flex items-center gap-3 mb-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-forest/10 text-forest">
            <Icon name="Home" size={24} strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-[20px] font-bold text-ink">Tenancy & Housing Rights</h1>
            <p className="text-sm text-muted">Rent, eviction, deposits, and what makes an eviction unlawful.</p>
          </div>
        </div>

        <section className="space-y-3">
          {[
            {
              title: 'Notice before eviction',
              body: 'A landlord cannot throw you out without notice. You are typically entitled to written notice (commonly 1–6 months) before eviction.',
              key: 'Self-help eviction — changing locks or throwing out belongings — is unlawful.',
            },
            {
              title: 'Rent increase rules',
              body: 'Rent can only be increased as agreed in your tenancy agreement, usually with proper written notice. Unilateral mid-term increases may be challenged.',
              key: 'Check your signed agreement for the rent-review clause.',
            },
            {
              title: 'Security deposit',
              body: 'A deposit is refundable at the end of the tenancy, minus lawful deductions for damage beyond normal wear and tear. Get a receipt when you pay it.',
              key: 'Ask for a written move-out inspection and deposit refund timeline.',
            },
            {
              title: 'Rent receipts',
              body: 'Always collect a signed receipt for every rent payment — amount, date, period covered, landlord\'s name, and property address.',
              key: 'No receipt means no proof of payment.',
            },
            {
              title: 'Repairs and maintenance',
              body: 'The landlord is generally responsible for structural repairs (roof, walls, plumbing, electricity) unless your agreement says otherwise.',
              key: 'Report repairs in writing and keep copies.',
            },
            {
              title: 'Quiet enjoyment',
              body: 'You have the right to live in the property without the landlord entering at unreasonable times or harassing you.',
              key: 'Except in emergencies, the landlord should give notice before entering.',
            },
          ].map((r) => (
            <div key={r.title} className="card p-4 border-t-2 border-forest">
              <h3 className="font-heading text-[14px] font-bold text-ink">{r.title}</h3>
              <p className="mt-1 text-[13px] text-muted">{r.body}</p>
              <p className="mt-1.5 text-xs font-semibold text-faint uppercase tracking-wider">{r.key}</p>
            </div>
          ))}
        </section>

        <div className="card p-5 border-t-2 border-danger/40 bg-danger/5">
          <h3 className="font-heading text-[15px] font-bold text-danger">Illegal eviction warning</h3>
          <p className="mt-1 text-sm text-ink leading-relaxed">
            If your landlord evicts you without a court order, report it immediately. You can apply to court to restore your possession and possibly claim damages.
          </p>
        </div>

        <p className="mt-3 text-[11px] text-faint text-center">
          This is a general guide, not legal advice. Speak to a lawyer or a tenancy body before acting.
        </p>

        <div className="mt-4">
          <Link to="/hire" className="btn-primary inline-flex justify-center text-center w-full">
            Connect to a lawyer
          </Link>
        </div>
      </header>
    </div>
  )
}
