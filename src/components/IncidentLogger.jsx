import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  listRecordings,
  deleteRecording,
  downloadBlob,
  formatDuration,
  formatBytes,
} from '../lib/recordings.js'
import { supportsFS, pickDirectory, getDirName, clearDirectory } from '../lib/fsAccess.js'
import { cn } from '../lib/format.js'

function IncidentItem({ rec, onDelete }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const u = URL.createObjectURL(rec.blob)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [rec.id, rec.blob])

  return (
    <div className="card p-3 border-l-4 border-forest hover:shadow-card transition-shadow">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold text-ink">
            {new Date(rec.createdAt).toLocaleDateString(undefined, {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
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
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
          </button>
          <button
            onClick={() => onDelete(rec.id)}
            aria-label="Delete recording"
            className="tap grid place-items-center rounded-lg text-muted hover:text-danger"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      </div>
      {url && <audio controls src={url} className="mt-2 w-full" />}
    </div>
  )
}

export default function IncidentLogger() {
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
    if (!window.confirm('Delete this recording?')) return
    await deleteRecording(id)
    refresh()
  }

  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to home
      </Link>

      <header className="card p-4 border-t-2 border-forest">
        <div className="flex items-center gap-2">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-forest/10 text-forest">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/></svg>
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-[20px] font-bold text-ink">Evidence Vault</h1>
            <p className="text-sm text-muted">Incidents recorded on this device are timestamped and stored privately. Only you can access them.</p>
          </div>
        </div>
      </header>

      {/* Save location */}
      <section className="card p-4">
        <h2 className="font-heading text-[16px] font-semibold mb-2">Save location</h2>
        {supportsFS() ? (
          dir ? (
            <>
              <p className="mt-1 inline-flex items-center gap-2 text-sm text-ink">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 2h4a2 2 0 0 1 2 2z"/><path d="M12 8V12"/><path d="M5 12h14"/></svg>
                Saving to folder: <span className="font-semibold">{dir}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={chooseFolder} className="btn-outline px-3 py-2 text-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 2h4a2 2 0 0 1 2 2z"/><path d="M12 8V12"/><path d="M5 12h14"/></svg>
                  Change folder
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
              <button onClick={chooseFolder} className="btn-primary mt-3 inline-flex items-center gap-1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 2h4a2 2 0 0 1 2 2z"/><path d="M12 8V12"/><path d="M5 12h14"/></svg>
                Choose folder
              </button>
            </>
          )
        ) : (
          <p className="mt-1 flex items-start gap-2 text-sm text-muted">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-accent"><circle cx="12" cy="12" r="10"/><path d="M12 2a6 6 0 0 0-6 6v3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2v3a2 2 0 0 0 2 2v3a2 2 0 0 0 2-9.6V8a6 6 0 0 1 6-6z"/><path d="M12 12h.01"/></svg>
            This browser can’t write directly to a folder, so recordings are kept in the app. Use the download button on any recording to export it where you want.
          </p>
        )}
        {err && <p className="mt-2 text-sm font-semibold text-danger">{err}</p>}
      </section>

      {/* List */}
      <section className="space-y-3">
        <h2 className="font-heading text-[16px] font-semibold">Saved recordings</h2>
        {items.length === 0 ? (
          <div className="card p-8 text-center text-sm text-faint">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 opacity-30"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/></svg>
            <p className="font-semibold text-ink">No recordings yet.</p>
            <p className="mt-1 text-muted">Tap the Record Incident button above to start capturing audio.</p>
          </div>
        ) : (
          items.map((rec) => <IncidentItem key={rec.id} rec={rec} onDelete={onDelete} />)
        )}
      </section>
    </div>
  )
}
