// Business & CAC registration guide.
//
// Step-by-step plain-language guide to registering a business with the Corporate
// Affairs Commission (CAC) in Nigeria. Costs and timelines are indicative —
// confirm current fees on cac.gov.ng before acting.

export const BUSINESS_STEPS = [
  {
    id: 1,
    title: 'Choose and reserve a business name',
    body:
      'Pick a unique name that is not already registered. Reserve it on the CAC portal — if approved, it is held for 60 days while you complete registration.',
    time: '1–3 days',
    cost: '₦500 (name reservation)',
  },
  {
    id: 2,
    title: 'Register your business structure',
    body:
      'Choose Business Name (enterprise/partnership) or Limited Liability Company. File the CAC forms (CAC 1.1 for a company) with your proposed business details.',
    time: '2–5 days',
    cost: 'Varies by structure (approx. ₦10,000–₦30,000)',
  },
  {
    id: 3,
    title: 'Upload required documents',
    body:
      'Provide valid ID (NIN, driver\'s licence, international passport, or voters card) for each proprietor/director, plus a registered business address.',
    time: 'Same day',
    cost: 'Free (your own documents)',
  },
  {
    id: 4,
    title: 'Pay CAC filing fees and stamp duty',
    body:
      'Pay the CAC registration fee and stamp duty through the portal. Keep the receipt — you will need it to collect your certificate.',
    time: 'Same day',
    cost: 'Set by CAC (structure-dependent)',
  },
  {
    id: 5,
    title: 'Collect your Certificate of Registration',
    body:
      'Once approved, download your certificate and Certified True Copy (CTC) of your registration documents from the CAC portal.',
    time: 'A few days to 2 weeks',
    cost: 'Included in filing fees',
  },
  {
    id: 6,
    title: 'Open a corporate bank account & get tax IDs',
    body:
      'With your CAC certificate, open a business bank account and register for TIN (Tax Identification Number) with FIRS if you will charge VAT.',
    time: '1–2 weeks',
    cost: 'Bank-dependent',
  },
]

export const REQUIREMENTS = [
  'Valid ID for each owner/director (NIN, driver\'s licence, international passport, or voters card)',
  'A registered business address',
  'Proposed business name(s)',
  'Nature of business / objects of the company',
  'CAC filing fee payment receipt',
]

export const STRUCTURES = [
  {
    name: 'Business Name (Enterprise)',
    bestFor: 'Sole proprietor or partnership',
    notes: 'Cheaper and simpler to register. Owner is personally liable for business debts.',
  },
  {
    name: 'Limited Liability Company (Ltd)',
    bestFor: 'Scalable business with shareholders',
    notes: 'Separate legal entity; liability limited to shares owned. More paperwork and higher cost.',
  },
  {
    name: 'Incorporated Trustees',
    bestFor: 'NGO, church, mosque, or association',
    notes: 'For non-profit / religious organisations. Appointed trustees manage it.',
  },
]

export function getStep(id) {
  return BUSINESS_STEPS.find((s) => s.id === id)
}
