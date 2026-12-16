import { useSyncExternalStore } from 'react'
import { load, save } from './local.js'
import { lawyers } from './lawyers.js'

const KEY = 'kyr:lawyer:session:v1'

let session = load(KEY, null)
const listeners = new Set()

export function emit() {
  listeners.forEach((l) => l())
}

export function setLawyerSession(s) {
  session = s
  if (s) save(KEY, s)
  else {
    try { localStorage.removeItem(KEY) } catch { }
  }
  emit()
}

export function useLawyerAuth() {
  return useSyncExternalStore(
    (l) => listeners.add(l) && ( () => listeners.delete(l) ),
    () => session,
    () => session,
  )
}

export async function signInWithLawyerNumber(phoneOrEmail, password) {
  // In demo mode, any login works
  // In production, verify against a lawyer's profile
  const allLawyers = lawyers.all()
  const found = allLawyers.find((l) => l.phone === phoneOrEmail || l.email === phoneOrEmail)

  if (found) {
    setLawyerSession({
      phoneOrEmail,
      name: found.name || found.businessName || 'Lawyer',
      isLawyer: true,
      lawyerId: found.id,
      demo: true,
    })
    return { ok: true }
  }

  // Demo fallback - treat any input as valid
  setLawyerSession({
    phoneOrEmail,
    name: (phoneOrEmail || '').split('@')[0] || 'Lawyer',
    isLawyer: true,
    lawyerId: null,
    demo: true,
  })
  return { ok: true }
}

export async function signOut() {
  setLawyerSession(null)
}

// Restore session on load
let loaded = false
if (!loaded) {
  const saved = load(KEY, null)
  if (saved) {
    session = saved
    loaded = true
  }
}