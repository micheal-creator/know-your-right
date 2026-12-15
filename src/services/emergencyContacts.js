// Assigned emergency contacts — family / friends the user designates to call
// from the SOS button in times of need. Persisted in localStorage.
import { createCollection } from './local.js'

const KEY = 'kyr:emergency-contacts:v1'

export const emergencyContacts = createCollection(KEY, () => [
  // Seeded with empty slots so the user can fill them in.
  { id: 'c1', name: 'Emergency Contact 1', phone: '', relation: 'Family', assigned: false },
  { id: 'c2', name: 'Emergency Contact 2', phone: '', relation: 'Friend', assigned: false },
  { id: 'c3', name: 'Emergency Contact 3', phone: '', relation: 'Family', assigned: false },
])

export function getAssignedContacts() {
  return emergencyContacts.all().filter((c) => c.assigned && c.phone)
}

export function callContact(phone) {
  window.location.href = `tel:${phone.replace(/\s/g, '').replace('+', '')}`
}
