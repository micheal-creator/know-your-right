import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import PanicButton from './PanicButton.jsx'
import MenuButton from './MenuButton.jsx'
import EmergencyQuickCard from './EmergencyQuickCard.jsx'
import { emergencyContacts, callContact } from '../services/emergencyContacts.js'
import { cn } from '../lib/format.js'

const LOGO = `${import.meta.env.BASE_URL}icons/icon-192.png`

const NAV = [
  { to: '/', label: 'Home', icon: 'Home', end: true },
  { to: '/traffic', label: 'Traffic', icon: 'Car' },
  { to: '/hire', label: 'Hire', icon: 'Gavel', primary: true },
  { to: '/bookmarks', label: 'Saved', icon: 'Bookmark' },
  { to: '/about', label: 'About', icon: 'Info' },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}

function NavItem({ item }) {
  if (item.primary) {
    return (
      <NavLink to={item.to} aria-label="Hire a lawyer" className="relative -mt-7 flex flex-col items-center">
        {({ isActive }) => (
          <>
            <span
              className={cn(
                'grid h-14 w-14 place-items-center rounded-full border-2 bg-card text-accent shadow-lift transition-colors',
                isActive ? 'border-accent' : 'border-accent/50',
              )}
            >
              <Icon name={item.icon} size={24} strokeWidth={2} />
            </span>
            <span className="mt-1 text-[11px] font-semibold text-accent">{item.label}</span>
          </>
        )}
      </NavLink>
    )
  }

  return (
    <NavLink
      to={item.to}
      end={item.end}
      className="tap flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium"
    >
      {({ isActive }) => {
        const solid = isActive && item.icon !== 'Info'
        return (
          <>
            <Icon
              name={item.icon}
              size={22}
              strokeWidth={isActive ? 1.75 : 1.6}
              className={cn(isActive ? 'text-accent' : 'text-faint', solid && 'fill-current')}
            />
            <span className={isActive ? 'text-accent' : 'text-faint'}>{item.label}</span>
          </>
        )
      }}
    </NavLink>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [emergencyOpen, setEmergencyOpen] = useState(false)
  const [sosOpen, setSosOpen] = useState(false)

  // Live subscription to assigned emergency contacts.
  const contacts = emergencyContacts.getSnapshot()
  const [contactTick, setContactTick] = useState(0)
  useEffect(() => {
    const unsub = emergencyContacts.subscribe(() => setContactTick((t) => t + 1))
    return unsub
  }, [])
  const assigned = contacts.filter((c) => c.assigned && c.phone)

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />

      {!isHome && (
        <header className="sticky top-0 z-30 rounded-b-2xl bg-forest text-white shadow-lift">
          <div className="container-app flex h-14 items-center justify-between">
            <Link to="/" className="flex items-center gap-2" aria-label="Know Your Right — home">
              <img src={LOGO} alt="" width="32" height="32" className="h-8 w-8 rounded-lg" />
              <span className="font-heading text-[17px] font-bold">Know Your Right</span>
            </Link>
            <MenuButton tone="light" />
          </div>
        </header>
      )}

      <main className="container-app w-full flex-1 pb-28 pt-5">
        <Outlet />
      </main>

      <PanicButton />

      {/* Emergency Quick Card — "Rights on the Spot" */}
      <EmergencyQuickCard isOpen={emergencyOpen} onClose={() => setEmergencyOpen(false)} />

      {/* SOS Button — to the LEFT of Panic Button, same height row, calls assigned family/friends */}
      <div className="fixed right-4 z-40" style={{ bottom: 'calc(10px + env(safe-area-inset-bottom))' }}>
        <div className="relative flex items-end gap-3">
          {/* SOS Button */}
          <button
            type="button"
            onClick={() => setSosOpen((v) => !v)}
            aria-label={assigned.length > 0 ? 'Call emergency contacts' : 'Emergency contacts (none assigned)'}
            aria-expanded={sosOpen}
            className="grid h-14 w-14 place-items-center rounded-full bg-forest text-white shadow-fab ring-1 ring-accent/30 transition-transform active:scale-95"
          >
            <span className="text-[12px] font-bold leading-none text-center">SOS</span>
          </button>

          {sosOpen && assigned.length > 0 && (
            <div
              className="absolute right-0 bottom-full mb-2 w-56 rounded-xl2 border border-line bg-card shadow-lift overflow-hidden"
              role="menu"
            >
              {assigned.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    callContact(c.phone)
                    setSosOpen(false)
                  }}
                  className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-ink hover:bg-accent-soft hover:text-accentGreen"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{c.name}</p>
                    <p className="text-[12px] text-muted capitalize">{c.relation}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {sosOpen && assigned.length === 0 && (
            <div
              className="absolute right-0 bottom-full mb-2 w-64 rounded-xl2 border border-line bg-card shadow-lift p-3"
              role="menu"
            >
              <p className="text-sm text-muted text-center">
                No emergency contacts assigned yet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSosOpen(false)
                  window.location.href = '/recordings'
                }}
                className="mt-2 btn-outline w-full text-xs"
              >
                Set up contacts →
              </button>
            </div>
          )}
        </div>
      </div>

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="container-app grid grid-cols-5 items-end py-2">
          {NAV.map((item) => (
            <NavItem key={item.to} item={item} />
          ))}
        </div>
      </nav>
    </div>
  )
}
