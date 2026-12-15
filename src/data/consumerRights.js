// Consumer protection rights guide.
//
// Plain-language rules for buyers in Nigeria: refunds, faulty goods,
// warranties, and where to complain (FCCPC).

export const CONSUMER_RULES = [
  {
    id: 'faulty-goods',
    title: 'Faulty or defective goods',
    body:
      'If a product is faulty, not as described, or does not work as advertised, you may be entitled to a repair, replacement, or refund.',
    key: 'Act quickly — raise the issue with the seller within a reasonable time.',
  },
  {
    id: 'refund-policy',
    title: 'Refund and return policy',
    body:
      'A seller must honour their stated refund/return policy. If no policy was given, you can still reject goods that are defective or not as described.',
    key: 'Keep your receipt, invoice, and any warranty card.',
  },
  {
    id: 'warranty',
    title: 'Warranty and guarantee',
    body:
      'If a product comes with a warranty, the seller or manufacturer must honour it for the stated period.',
    key: 'Check what the warranty covers and how long it lasts before buying.',
  },
  {
    id: 'false-advertising',
    title: 'False or misleading advertising',
    body:
      'Sellers must not make false claims about price, quality, origin, or performance of a product or service.',
    key: 'Screenshots, ads, and receipts are useful evidence.',
  },
  {
    id: 'substandard-service',
    title: 'Substandard service',
    body:
      'If you pay for a service (repair, installation, construction) and it is poorly done, you can ask for it to be redone or refunded.',
    key: 'Put your complaint in writing and give the provider a chance to fix it.',
  },
  {
    id: 'fccpc',
    title: 'Where to complain (FCCPC)',
    body:
      'The Federal Competition and Consumer Protection Commission (FCCPC) handles consumer complaints in Nigeria. You can lodge a complaint online or at their offices.',
    key: 'Keep all evidence — receipts, chats, photos of the faulty item.',
  },
]

export function getRule(id) {
  return CONSUMER_RULES.find((r) => r.id === id)
}

export const COMPLAINT_BODY = {
  title: 'How to file a consumer complaint',
  steps: [
    'Complain to the seller or service provider first, in writing.',
    'If unresolved, gather evidence: receipts, invoices, photos, chats.',
    'Lodge a complaint with the FCCPC (fccpc.gov.ng) or your state consumer protection agency.',
    'For small claims, you can also approach a Magistrate Court.',
  ],
}
