// Employment & workplace rights guide.
//
// Plain-language rules for employees in Nigeria: contracts, termination,
// unpaid wages, and workplace protections.

export const EMPLOYMENT_RULES = [
  {
    id: 'written-contract',
    title: 'Written employment contract',
    body:
      'You are entitled to a written statement of your terms — job title, duties, salary, pay day, working hours, leave, and notice period.',
    key: 'Keep a signed copy of your contract and any amendments.',
  },
  {
    id: 'termination-notice',
    title: 'Notice before termination',
    body:
      'Except for serious misconduct, your employer must give reasonable notice or pay in lieu before terminating your employment.',
    key: 'What counts as "reasonable" depends on your contract and length of service.',
  },
  {
    id: 'unpaid-wages',
    title: 'Unpaid wages',
    body:
      'Your employer must pay your salary as agreed. Withholding wages without lawful cause is actionable — you can claim unpaid salary and entitlements.',
    key: 'Keep payslips, bank alerts, and your appointment letter as evidence.',
  },
  {
    id: 'leave',
    title: 'Leave entitlements',
    body:
      'You are entitled to annual leave, sick leave, and public holidays as provided by your contract and applicable law.',
    key: 'Confirm your leave days in writing with HR.',
  },
  {
    id: 'safe-workplace',
    title: 'Safe workplace',
    body:
      'Your employer must provide a reasonably safe working environment and protective equipment where the job requires it.',
    key: 'Report unsafe conditions in writing and keep proof.',
  },
  {
    id: 'discrimination',
    title: 'Protection from discrimination',
    body:
      'You should not be unfairly treated because of your gender, ethnicity, religion, disability, or marital status.',
    key: 'Document incidents and report to HR or a human rights body.',
  },
]

export function getRule(id) {
  return EMPLOYMENT_RULES.find((r) => r.id === id)
}
