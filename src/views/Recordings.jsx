import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Trash2, FolderOpen, FolderCheck, Info, Mic, ArrowLeft, Phone, UserPlus, UserMinus, UserCheck } from 'lucide-react'
import {
  listRecordings,
  deleteRecording,
  downloadBlob,
  formatDuration,
  formatBytes,
} from '../lib/recordings.js'
import { supportsFS, pickDirectory, getDirName, clearDirectory } from '../lib/fsAccess.js'
import { emergencyContacts } from '../services/emergencyContacts.js'
import { cn } from '../lib/format.js'

function EmergencyContactsManager() {
  const contacts = emergencyContacts.getSnapshot()
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const unsub = emergencyContacts.subscribe(() => setTick((t) => t + 1))
    return unsub
  }, [])

  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editPhone, setEditPhone] = useState('')
  const [editRelation, setEditRelation] = useState('Family')

  function startEdit(c) {
    setEditingId(c.id)
    setEditName(c.name)
    setEditPhone(c.phone)
    setEditRelation(c.relation)
  }

  function saveEdit(id) {
    emergencyContacts.upsert({
      id,
      name: editName.trim() || 'Contact',
      phone: editPhone.trim(),
      relation: editRelation,
      assigned: !!editPhone.trim(),
    })
    setEditingId(null)
  }

  function cancelEdit() {
    setEditingId(null)
  }

  function toggleAssigned(c) {
    emergencyContacts.upsert({
      ...c,
      assigned: !c.assigned,
    })
  }

  return (
    <section className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-heading text-[17px] font-semibold">Emergency SOS Contacts</h2>
        <span className="text-xs text-muted">
          {contacts.filter((c) => c.assigned).length} of {contacts.length} assigned
        </span>
      </div>
      <p className="mb-3 text-sm text-muted">
        Assign up to 3 people the SOS button can call instantly. These contacts are private and stored only on your device.
      </p>
      <div className="space-y-2">
        {contacts.map((c) => (
          <div key={c.id} className={cn('p-3 rounded-xl border', editingId === c.id ? 'border-accent bg-accent/5' : 'border-line')}>
            {editingId === c.id ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Name"
                  className="tap w-full rounded-xl border border-line bg-card px-3 py-2 text-sm focus:border-accent"
                />
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="Phone number (e.g. +234 801 234 5678)"
                  className="tap w-full rounded-xl border border-line bg-card px-3 py-2 text-sm focus:border-accent"
                />
                <select
                  value={editRelation}
                  onChange={(e) => setEditRelation(e.target.value)}
                  className="tap w-full rounded-xl border border-line bg-card px-3 py-2 text-sm focus:border-accent"
                >
                  <option value="Family">Family</option>
                  <option value="Friend">Friend</option>
                  <option value="Colleague">Colleague</option>
                  <option value="Other">Other</option>
                </select>
                <div className="flex gap-2">
                  <button onClick={() => saveEdit(c.id)} className="btn-primary text-xs flex-1">Save</button>
                  <button onClick={cancelEdit} className="btn-outline text-xs flex-1">Cancel</button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-full text-white', c.relation === 'Family' ? 'bg-forest' : c.relation === 'Friend' ? 'bg-sage' : 'bg-flame')}>
                  <UserCheck size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink truncate">{c.name}</p>
                  <p className="text-[12px] text-muted capitalize">{c.relation}</p>
                  {c.phone && <p className="text-[12px] text-faint">{c.phone}</p>}
                </div>
                {c.assigned ? (
                  <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-semibold text-accent">Assigned</span>
                ) : (
                  <span className="rounded-full bg-line px-2 py-0.5 text-[11px] font-semibold text-faint">Not assigned</span>
                )}
                <button
                  onClick={() => startEdit(c)}
                  className="tap grid place-items-center text-muted hover:text-accent"
                  aria-label={`Edit ${c.name}`}
                >
                  <UserPlus size={18} />
                </button>
                <button
                  onClick={() => toggleAssigned(c)}
                  className="tap grid place-items-center text-muted hover:text-accent"
                  aria-label={c.assigned ? `Unassign ${c.name}` : `Assign ${c.name}`}
                >
                  <UserCheck size={18} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function RecordingItem({ rec, onDelete }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const u = URL.createObjectURL(rec.blob)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [rec.id, rec.blob])

  return (
    <div className="card p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold text-ink">
            {new Date(rec.createdAt).toLocaleString()}
          </p>
          <p className="text-[12px] text-faint">
            {formatDuration(rec.duration)} · {formatBytes(rec.size)}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => downloadBlob(rec.blob, rec.filename)}
            aria-label="Download recording"
            className="tap grid place-items-center rounded-lg text-muted hover:text-accent"
          >
            <Download size={18} />
          </button>
          <button
            onClick={() => onDelete(rec.id)}
            aria-label="Delete recording"
            className="tap grid place-items-center rounded-lg text-muted hover:text-danger"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      {url && <audio controls src={url} className="mt-2 w-full" />}
    </div>
  )
}

export default function Recordings() {
  const [items, setItems] = useState([])
  const [dir, setDir] = useState('')
  const [err, setErr] = useState('')

  function refresh() {
    listRecordings().then(setItems).catch(() => setItems([]))
  }

  useEffect(() => {
    refresh()
    getDirName().then(setDir)
  }, [])

  async function chooseFolder() {
    setErr('')
    try {
      const handle = await pickDirectory()
      setDir(handle.name)
    } catch (e) {
      if (e && e.name !== 'AbortError') setErr('Could not set the folder.')
    }
  }

  async function useAppOnly() {
    await clearDirectory()
    setDir('')
  }

  async function onDelete(id) {
    await deleteRecording(id)
    refresh()
  }

  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <ArrowLeft size={16} /> Home
      </Link>

      <header>
        <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-danger/10 text-danger">
          <Mic size={22} />
        </div>
        <h1 className="text-[24px]">Recordings</h1>
        <p className="mt-1 text-muted">
          Audio captured by the panic button is saved on this device. Only you can see it here.
        </p>
      </header>

      {/* Save location */}
      <section className="card p-4">
        <h2 className="font-heading text-[17px] font-semibold">Save location</h2>
        {supportsFS() ? (
          dir ? (
            <>
              <p className="mt-1 inline-flex items-center gap-2 text-sm text-ink">
                <FolderCheck size={18} className="text-accent" />
                Saving to folder: <span className="font-semibold">{dir}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={chooseFolder} className="btn-outline px-3 py-2 text-sm">
                  <FolderOpen size={16} /> Change folder
                </button>
                <button onClick={useAppOnly} className="btn-outline px-3 py-2 text-sm">
                  Use app storage only
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="mt-1 text-sm text-muted">
                Choose a folder and new recordings will be written straight there — silently.
              </p>
              <button onClick={chooseFolder} className="btn-primary mt-3">
                <FolderOpen size={18} /> Choose folder
              </button>
            </>
          )
        ) : (
          <p className="mt-1 flex items-start gap-2 text-sm text-muted">
            <Info size={18} className="mt-0.5 shrink-0 text-accent" />
            This browser can’t write directly to a folder, so recordings are kept in the app. Use the
            download button on any recording to export it where you want.
          </p>
        )}
        {err && <p className="mt-2 text-sm font-semibold text-danger">{err}</p>}
      </section>

      {/* Emergency SOS Contacts */}
      <EmergencyContactsManager />

      {/* List */}
      <section className="space-y-3">
        <h2 className="font-heading text-[17px] font-semibold">Saved recordings</h2>
        {items.length === 0 ? (
          <div className="card p-6 text-center text-sm text-faint">No recordings yet.</div>
        ) : (
          items.map((rec) => <RecordingItem key={rec.id} rec={rec} onDelete={onDelete} />)
        )}
      </section>
    </div>
  )
}
