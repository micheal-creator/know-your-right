import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function BusinessRegistrationView() {
  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to home
      </Link>

      <header className="card p-5 border-t-2 border-forest">
        <div className="flex items-center gap-3 mb-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-forest/10 text-forest">
            <Icon name="Building2" size={24} strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-[20px] font-bold text-ink">Register Your Business (CAC)</h1>
            <p className="text-sm text-muted">Step-by-step guide to registering with the Corporate Affairs Commission.</p>
          </div>
        </div>

        <section>
          <h2 className="font-heading text-[17px] font-semibold text-ink mb-3">Registration steps</h2>
          <div className="space-y-3">
            {[
              { n: 1, title: 'Choose and reserve a business name', body: 'Pick a unique name on the CAC portal. If approved, it is held for 60 days.', time: '1–3 days', cost: '₦500 (reservation)' },
              { n: 2, title: 'Register your business structure', body: 'Choose Business Name or Limited Liability Company. File CAC forms with your details.', time: '2–5 days', cost: 'Varies by structure' },
              { n: 3, title: 'Upload required documents', body: 'Valid ID (NIN, driver\'s licence, passport, or voters card) and a registered business address.', time: 'Same day', cost: 'Free' },
              { n: 4, title: 'Pay CAC filing fees and stamp duty', body: 'Pay through the portal and keep the receipt to collect your certificate.', time: 'Same day', cost: 'Set by CAC' },
              { n: 5, title: 'Collect your Certificate of Registration', body: 'Download your certificate and Certified True Copy from the CAC portal.', time: 'A few days to 2 weeks', cost: 'Included' },
              { n: 6, title: 'Open corporate account & get tax IDs', body: 'Open a business bank account and register for TIN with FIRS if you will charge VAT.', time: '1–2 weeks', cost: 'Bank-dependent' },
            ].map((s) => (
              <div key={s.n} className="card p-4 border-t-2 border-forest flex gap-3">
                <span className="shrink-0 grid h-10 w-10 place-items-center rounded-full bg-forest text-white font-bold text-lg">{s.n}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-[14px] font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-[13px] text-muted">{s.body}</p>
                  <div className="mt-2 flex gap-3 text-xs text-faint">
                    <span>{s.time}</span>
                    <span>·</span>
                    <span>{s.cost}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-heading text-[17px] font-semibold text-ink mb-3">Choose a structure</h2>
          <div className="space-y-2">
            {[
              { name: 'Business Name (Enterprise)', bestFor: 'Sole proprietor or partnership', note: 'Cheaper and simpler. Owner is personally liable for business debts.' },
              { name: 'Limited Liability Company (Ltd)', bestFor: 'Scalable business with shareholders', note: 'Separate legal entity; liability limited to shares. More paperwork and higher cost.' },
              { name: 'Incorporated Trustees', bestFor: 'NGO, church, mosque, or association', note: 'For non-profit / religious organisations. Appointed trustees manage it.' },
            ].map((s) => (
              <div key={s.name} className="card p-4 border-t-2 border-forest">
                <h3 className="font-heading text-[14px] font-bold text-ink">{s.name}</h3>
                <p className="mt-1 text-xs text-faint">{s.bestFor}</p>
                <p className="mt-1 text-[13px] text-muted">{s.note}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-4 text-[11px] text-faint text-center">
          This is a general guide, not legal advice. Confirm current fees on cac.gov.ng or speak to a lawyer before acting.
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
