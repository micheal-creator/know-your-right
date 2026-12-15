// Extortion / roadside fine checker.
//
// Every entry lists the offence, the legal authority (Constitution / FRSC Act),
// whether cash-on-the-spot payment is lawful, and what the user should do.
// Keep official-sounding but plain-language. Add a visible disclaimer that this
// is a guide — confirm with FRSC / a lawyer.

export const OFFENCES = [
  {
    id: 'frsc-no-license',
    title: 'No valid driver\'s licence',
    authority: 'FRSC Act / National Road Traffic Regulations',
    officialFine: '₦10,000 – ₦50,000 (court-determined)',
    cashOnSpot: false,
    advice: 'Officers may impound the vehicle or issue a ticket, but they cannot lawfully collect cash on the spot. Insist on a written ticket and pay at a designated bank or FRSC office.',
  },
  {
    id: 'frsc-expired-license',
    title: 'Expired driver\'s licence',
    authority: 'FRSC Act / NRTR',
    officialFine: '₦5,000 – ₦10,000',
    cashOnSpot: false,
    advice: 'Renew your licence online or at an FRSC office. Do not pay cash to officers on the road.',
  },
  {
    id: 'frsc-over-speeding',
    title: 'Over-speeding',
    authority: 'FRSC Act',
    officialFine: '₦3,000 – ₦20,000 depending on speed',
    cashOnSpot: false,
    advice: 'A speeding offence attracts a fine determined by a court. Request a ticket and contest if you believe the reading was wrong.',
  },
  {
    id: 'frsc-no-insurance',
    title: 'No valid insurance certificate',
    authority: 'Insurance Act / FRSC Act',
    officialFine: '₦5,000 – ₦25,000',
    cashOnSpot: false,
    advice: 'Insurance must be valid. Officers may issue a ticket but not collect cash roadside.',
  },
  {
    id: 'frsc-no-road-worthy',
    title: 'No road-worthiness certificate',
    authority: 'FRSC Act',
    officialFine: '₦5,000 – ₦10,000',
    cashOnSpot: false,
    advice: 'Take the vehicle to an approved inspection centre. Pay official fees there — not cash to officers.',
  },
  {
    id: 'frsc-wrong-overtaking',
    title: 'Dangerous / wrongful overtaking',
    authority: 'FRSC Act / NRTR',
    officialFine: '₦5,000 – ₦10,000',
    cashOnSpot: false,
    advice: 'A moving violation handled through the ticket/court system. Refuse roadside cash demands.',
  },
  {
    id: 'frsc-seat-belt',
    title: 'Not wearing seat belt',
    authority: 'FRSC Act',
    officialFine: '₦2,000 – ₦5,000',
    cashOnSpot: false,
    advice: 'Buckle up. If stopped, request a ticket rather than paying cash on the spot.',
  },
  {
    id: 'frsc-phone-driving',
    title: 'Using phone while driving',
    authority: 'FRSC Act',
    officialFine: '₦4,000 – ₦20,000',
    cashOnSpot: false,
    advice: 'Hands-free only. Officers may ticket you but cannot lawfully collect cash roadside.',
  },
  {
    id: 'frsc-tinted-glass',
    title: 'Unauthorised tinted glass',
    authority: 'FRSC Act / NRTR',
    officialFine: '₦20,000 – ₦50,000',
    cashOnSpot: false,
    advice: 'You need a permit for tinted glass. Refuse roadside cash and demand a ticket.',
  },
  {
    id: 'frsc-no-number-plate',
    title: 'No / obscured number plate',
    authority: 'FRSC Act',
    officialFine: '₦10,000 – ₦50,000',
    cashOnSpot: false,
    advice: 'Register your vehicle properly. No lawful officer collects cash on the road for this.',
  },
]

export function findOffence(q) {
  const query = (q || '').toLowerCase().trim()
  if (!query) return null
  return OFFENCES.find(
    (o) =>
      o.title.toLowerCase().includes(query) ||
      o.authority.toLowerCase().includes(query) ||
      o.id.includes(query.replace(/\s/g, '-'))
  )
}
