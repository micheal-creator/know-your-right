// Police complaint & misconduct reporter.
//
// Template and guidance for filing a complaint against police misconduct,
// extortion, or rights violations — to PCRU, NHRC, or the police complaints channel.

export const COMPLAINT_FIELDS = [
  {
    id: 'complainantName',
    label: 'Your full name',
    type: 'text',
    placeholder: 'e.g. Adeola Samuel',
  },
  {
    id: 'phone',
    label: 'Phone number',
    type: 'tel',
    placeholder: '08012345678',
  },
  {
    id: 'email',
    label: 'Email address',
    type: 'email',
    placeholder: 'optional',
  },
  {
    id: 'incidentDate',
    label: 'Date of incident',
    type: 'date',
  },
  {
    id: 'location',
    label: 'Location (state / city / area)',
    type: 'text',
    placeholder: 'e.g. Ikeja, Lagos',
  },
  {
    id: 'officerDetails',
    label: 'Officer details (badge number, station, unit)',
    type: 'text',
    placeholder: 'e.g. Badge #1234, Area Command X',
  },
  {
    id: 'incidentDescription',
    label: 'What happened (describe in detail)',
    type: 'textarea',
    placeholder: 'Describe the incident: date, time, who was involved, what was said or done...',
  },
  {
    id: 'evidence',
    label: 'Evidence you have',
    type: 'text',
    placeholder: 'e.g. recording, photo, receipt, witness names',
  },
]

export const COMPLAINT_AGENCIES = [
  {
    id: 'pcru',
    name: 'Police Complaint Response Unit (PCRU)',
    description: 'Receives complaints against police misconduct, extortion, and rights abuses within the Nigeria Police Force.',
    phone: '08057000002',
    email: 'info@npf.gov.ng',
    website: 'npf.gov.ng',
  },
  {
    id: 'nhrc',
    name: 'National Human Rights Commission (NHRC)',
    description: 'Investigates fundamental rights violations including unlawful detention, torture, and police brutality.',
    phone: '+234 708 063 1815',
    email: 'info@nhrc.gov.ng',
    website: 'nhrc.gov.ng',
  },
  {
    id: 'police-emergency',
    name: 'Nigeria Police Force — Emergency',
    description: 'For life-threatening emergencies and crimes in progress.',
    phone: '199',
    email: '',
    website: '',
  },
]

export const COMPLAINT_TIPS = [
  'Write down the date, time, and exact location of the incident.',
  'Note the officer\'s badge number, station, and vehicle number if visible.',
  'Keep any recording, photo, receipt, or witness contact as evidence.',
  'Do not pay a bribe to "make it go away" — document the demand instead.',
  'You can file a complaint anonymously, but providing contact details helps the agency follow up.',
]
