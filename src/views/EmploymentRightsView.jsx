import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function EmploymentRightsView() {
  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to home
      </Link>

      <header className="card p-5 border-t-2 border-forest">
        <div className="flex items-center gap-3 mb-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-forest/10 text-forest">
            <Icon name="Briefcase" size={24} strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-[20px] font-bold text-ink">Employment & Workplace Rights</h1>
            <p className="text-sm text-muted">Contracts, termination, unpaid wages, and workplace protections.</p>
          </div>
        </div>

        <section className="space-y-3">
          {[
            {
              title: 'Written employment contract',
              body: 'You are entitled to a written statement of your terms — job title, duties, salary, pay day, working hours, leave, and notice period.',
              key: 'Keep a signed copy of your contract and any amendments.',
            },
            {
              title: 'Notice before termination',
              body: 'Except for serious misconduct, your employer must give reasonable notice or pay in lieu before terminating your employment.',
              key: 'What counts as "reasonable" depends on your contract and length of service.',
            },
            {
              title: 'Unpaid wages',
              body: 'Your employer must pay your salary as agreed. Withholding wages without lawful cause is actionable — you can claim unpaid salary and entitlements.',
              key: 'Keep payslips, bank alerts, and your appointment letter as evidence.',
            },
            {
              title: 'Leave entitlements',
              body: 'You are entitled to annual leave, sick leave, and public holidays as provided by your contract and applicable law.',
              key: 'Confirm your leave days in writing with HR.',
            },
            {
              title: 'Safe workplace',
              body: 'Your employer must provide a reasonably safe working environment and protective equipment where the job requires it.',
              key: 'Report unsafe conditions in writing and keep proof.',
            },
            {
              title: 'Protection from discrimination',
              body: 'You should not be unfairly treated because of your gender, ethnicity, religion, disability, or marital status.',
              key: 'Document incidents and report to HR or a human rights body.',
            },
          ].map((r) => (
            <div key={r.title} className="card p-4 border-t-2 border-forest">
              <h3 className="font-heading text-[14px] font-bold text-ink">{r.title}</h3>
              <p className="mt-1 text-[13px] text-muted">{r.body}</p>
              <p className="mt-1.5 text-xs font-semibold text-faint uppercase tracking-wider">{r.key}</p>
            </div>
          ))}
        </section>

        <p className="mt-4 text-[11px] text-faint text-center">
          This is a general guide, not legal advice. Speak to a lawyer or labour body before acting.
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
