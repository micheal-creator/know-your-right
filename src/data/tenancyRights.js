// Tenancy & housing rights guide.
//
// Plain-language rules for renters and landlords in Nigeria: notice periods,
// rent increases, deposits, and what makes an eviction unlawful.

export const TENANCY_RULES = [
  {
    id: 'eviction-notice',
    title: 'Notice before eviction',
    body:
      'A landlord cannot throw you out without notice. Depending on your tenancy type and state law, you are typically entitled to written notice (commonly 1–6 months) before eviction.',
    key: 'Self-help eviction — changing locks or throwing out belongings — is unlawful.',
  },
  {
    id: 'rent-increase',
    title: 'Rent increase rules',
    body:
      'Rent can only be increased as agreed in your tenancy agreement, and usually with proper written notice. Unilateral mid-term increases may be challenged.',
    key: 'Check your signed agreement for the rent-review clause.',
  },
  {
    id: 'security-deposit',
    title: 'Security deposit',
    body:
      'A deposit is refundable at the end of the tenancy, minus lawful deductions for damage beyond normal wear and tear. Get a receipt when you pay it.',
    key: 'Ask for a written move-out inspection and deposit refund timeline.',
  },
  {
    id: 'receipt',
    title: 'Rent receipts',
    body:
      'Always collect a signed receipt for every rent payment — amount, date, period covered, landlord\'s name, and property address.',
    key: 'No receipt means no proof of payment.',
  },
  {
    id: 'repairs',
    title: 'Repairs and maintenance',
    body:
      'The landlord is generally responsible for structural repairs (roof, walls, plumbing, electricity) unless your agreement says otherwise.',
    key: 'Report repairs in writing and keep copies.',
  },
  {
    id: 'quiet-enjoyment',
    title: 'Quiet enjoyment',
    body:
      'You have the right to live in the property without the landlord entering at unreasonable times or harassing you.',
    key: 'Except in emergencies, the landlord should give notice before entering.',
  },
]

export function getRule(id) {
  return TENANCY_RULES.find((r) => r.id === id)
}

export const EVICTION_WARNING = {
  title: 'Illegal eviction warning',
  body:
    'If your landlord evicts you without a court order, report it immediately. You can apply to court to restore your possession and possibly claim damages.',
}
