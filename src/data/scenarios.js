// Interactive "Know Your Rights" scenario simulator.
//
// Each scenario places the user in a real-world encounter and asks what they
// should do. The correct answer teaches a constitutional right in plain language.

export const SCENARIOS = [
  {
    id: 'stop-and-search',
    title: 'The roadside stop',
    situation:
      'You are driving home and police officers flag you down. They demand to search your phone and car without a warrant, and ask for a “small something” to let you go.',
    options: [
      {
        id: 'a',
        text: 'Unlock your phone and hand it over so they can leave you alone.',
        correct: false,
        feedback: 'You are not obliged to unlock your phone or consent to a search without a warrant. Politely decline.',
      },
      {
        id: 'b',
        text: 'Ask “Am I free to go?” and decline the search unless they show a warrant.',
        correct: true,
        feedback: 'Correct. You may ask why you are being detained, whether you are free to go, and decline a warrantless search.',
      },
      {
        id: 'c',
        text: 'Argue loudly and refuse to show your licence.',
        correct: false,
        feedback: 'Stay calm. You should still show your licence if asked, but you do not have to consent to a search or pay a bribe.',
      },
    ],
    right: 'Right to dignity and privacy — Section 37 of the 1999 Constitution protects citizens’ privacy, homes, correspondence, and telephone conversations.',
  },
  {
    id: 'arrest',
    title: 'Arrest without charge',
    situation:
      'You are picked up by security agents and held at a station for two days without being told why, without charge, and without access to a lawyer.',
    options: [
      {
        id: 'a',
        text: 'Wait quietly; they must have a reason.',
        correct: false,
        feedback: 'You have the right to be informed of the reason for your arrest and to be brought before a court within a reasonable time.',
      },
      {
        id: 'b',
        text: 'Demand to know the reason, ask for a lawyer, and contact family or a human rights body.',
        correct: true,
        feedback: 'Correct. You have the right to remain silent, to legal counsel, and to be brought before a court promptly.',
      },
      {
        id: 'c',
        text: 'Pay the officers to release you immediately.',
        correct: false,
        feedback: 'Do not pay bribes. Demand your constitutional rights and contact a lawyer or the National Human Rights Commission.',
      },
    ],
    right: 'Right to personal liberty and fair hearing — Sections 35 and 36 of the 1999 Constitution.',
  },
  {
    id: 'eviction',
    title: 'Sudden eviction',
    situation:
      'Your landlord shows up with men and throws your belongings out at midnight, claiming you owe rent, without any court notice.',
    options: [
      {
        id: 'a',
        text: 'Accept it and find somewhere else to sleep.',
        correct: false,
        feedback: 'Illegal self-help eviction is unlawful. A landlord must follow due process and obtain a court order.',
      },
      {
        id: 'b',
        text: 'Call the police to arrest the landlord immediately.',
        correct: false,
        feedback: 'Report it, but the main remedy is a court application to restore your possession and possibly claim damages.',
      },
      {
        id: 'c',
        text: 'Treat it as an illegal eviction — seek legal help and report to a tenancy or human rights body.',
        correct: true,
        feedback: 'Correct. You can challenge an unlawful eviction in court and seek redress.',
      },
    ],
    right: 'Right to dignity of human person and protection of property — Sections 34 and 43 of the 1999 Constitution.',
  },
  {
    id: 'traffic-bribe',
    title: 'Roadside cash demand',
    situation:
      'FRSC officers stop you for a minor offence and demand cash on the spot instead of issuing a ticket.',
    options: [
      {
        id: 'a',
        text: 'Pay the cash so they will let you go.',
        correct: false,
        feedback: 'Officers cannot lawfully collect cash on the spot for most traffic offences. Demand a written ticket.',
      },
      {
        id: 'b',
        text: 'Ask for a written ticket and pay at a designated bank or FRSC office.',
        correct: true,
        feedback: 'Correct. Insist on due process — ticket first, official payment second.',
      },
      {
        id: 'c',
        text: 'Drive away without stopping.',
        correct: false,
        feedback: 'Do not flee. Stop calmly, ask for the ticket, and note the officers’ details.',
      },
    ],
    right: 'Right to fair hearing and freedom from arbitrary deprivation — Sections 35 and 36 of the 1999 Constitution; FRSC Act procedures.',
  },
  {
    id: 'phone-recording',
    title: 'Recording an encounter',
    situation:
      'An officer sees you recording their conduct on your phone and demands you delete the video or hand over the phone.',
    options: [
      {
        id: 'a',
        text: 'Delete the video to avoid trouble.',
        correct: false,
        feedback: 'You may lawfully record officers in public as long as you do not obstruct their lawful duties.',
      },
      {
        id: 'b',
        text: 'Refuse to delete it and keep recording calmly without obstructing them.',
        correct: true,
        feedback: 'Correct. Recording public officials in public spaces is protected so long as it does not interfere with their duties.',
      },
      {
        id: 'c',
        text: 'Argue and snatch the officer’s phone.',
        correct: false,
        feedback: 'Never snatch or assault an officer. Record calmly and note badge numbers or station details.',
      },
    ],
    right: 'Right to freedom of expression and the press — Section 39 of the 1999 Constitution.',
  },
]

export function getScenario(id) {
  return SCENARIOS.find((s) => s.id === id)
}
