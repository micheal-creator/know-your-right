import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function ConsumerRightsView() {
  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to home
      </Link>

      <header className="card p-5 border-t-2 border-forest">
        <div className="flex items-center gap-3 mb-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-forest/10 text-forest">
            <Icon name="ShoppingBag" size={24} strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-[20px] font-bold text-ink">Consumer Protection Rights</h1>
            <p className="text-sm text-muted">Refunds, faulty goods, warranties, and where to complain.</p>
          </div>
        </div>

        <section className="space-y-3">
          {[
            {
              title: 'Faulty or defective goods',
              body: 'If a product is faulty, not as described, or does not work as advertised, you may be entitled to a repair, replacement, or refund.',
              key: 'Act quickly — raise the issue with the seller within a reasonable time.',
            },
            {
              title: 'Refund and return policy',
              body: 'A seller must honour their stated refund/return policy. If no policy was given, you can still reject goods that are defective or not as described.',
              key: 'Keep your receipt, invoice, and any warranty card.',
            },
            {
              title: 'Warranty and guarantee',
              body: 'If a product comes with a warranty, the seller or manufacturer must honour it for the stated period.',
              key: 'Check what the warranty covers and how long it lasts before buying.',
            },
            {
              title: 'False or misleading advertising',
              body: 'Sellers must not make false claims about price, quality, origin, or performance of a product or service.',
              key: 'Screenshots, ads, and receipts are useful evidence.',
            },
            {
              title: 'Substandard service',
              body: 'If you pay for a service (repair, installation, construction) and it is poorly done, you can ask for it to be redone or refunded.',
              key: 'Put your complaint in writing and give the provider a chance to fix it.',
            },
            {
              title: 'Where to complain (FCCPC)',
              body: 'The Federal Competition and Consumer Protection Commission handles consumer complaints in Nigeria. Lodge a complaint online or at their offices.',
              key: 'Keep all evidence — receipts, chats, photos of the faulty item.',
            },
          ].map((r) => (
            <div key={r.title} className="card p-4 border-t-2 border-forest">
              <h3 className="font-heading text-[14px] font-bold text-ink">{r.title}</h3>
              <p className="mt-1 text-[13px] text-muted">{r.body}</p>
              <p className="mt-1.5 text-xs font-semibold text-faint uppercase tracking-wider">{r.key}</p>
            </div>
          ))}
        </section>

        <div className="card p-5 border-t-2 border-accent bg-accent/5">
          <h3 className="font-heading text-[15px] font-bold text-forest">How to file a consumer complaint</h3>
          <ol className="mt-2 space-y-1 text-sm text-ink list-disc list-inside leading-relaxed">
            <li>Complain to the seller or service provider first, in writing.</li>
            <li>If unresolved, gather evidence: receipts, invoices, photos, chats.</li>
            <li>Lodge a complaint with the FCCPC (fccpc.gov.ng) or your state consumer protection agency.</li>
            <li>For small claims, you can also approach a Magistrate Court.</li>
          </ol>
        </div>

        <p className="mt-3 text-[11px] text-faint text-center">
          This is a general guide, not legal advice. Speak to a lawyer or consumer body before acting.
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
