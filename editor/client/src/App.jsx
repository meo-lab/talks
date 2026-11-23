import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { api, loadImageDataUrl } from './api.js'
import { AnnotationSync } from './sync.js'
import SlideCanvas, { exportSlideImages } from './SlideCanvas.jsx'
import Sidebar from './Sidebar.jsx'

const HINT_KEY = 'editor:hint-dismissed'

export default function App() {
  const [state, setState] = useState(null)
  const [loadError, setLoadError] = useState(null)
  const [currentId, setCurrentId] = useState(() => { try { return sessionStorage.getItem('editor:current') } catch { return null } })
  const [saveStatus, setSaveStatus] = useState({ level: 'ok', text: 'All changes saved' })
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState(null) // label of a running client action
  const [showPrevious, setShowPrevious] = useState(false)
  const [instruction, setInstruction] = useState('')
  const [jobOpen, setJobOpen] = useState(false)
  const [hint, setHint] = useState(() => { try { return !localStorage.getItem(HINT_KEY) } catch { return true } })
  const syncRef = useRef(null)
  const fitRef = useRef(null)
  const roundRef = useRef(null)

  const refresh = useCallback(async () => {
    try {
      const s = await api('/state')
      setState(s)
      setLoadError(null)
      return s
    }
    catch (e) {
      setLoadError(e.offline ? 'Server not reachable — retrying…' : e.message)
      return null
    }
  }, [])

  // Initial load + polling (faster while a job or rendering runs).
  useEffect(() => {
    let stop = false
    let t
    const loop = async () => {
      const s = await refresh()
      if (stop) return
      t = setTimeout(loop, s?.jobRunning || s?.render?.active || s?.slides?.some(x => !x.image) ? 1500 : 6000)
    }
    loop()
    return () => { stop = true; clearTimeout(t) }
  }, [refresh])

  if (state && !syncRef.current) syncRef.current = new AnnotationSync(state.slug, setSaveStatus)
  const sync = syncRef.current

  // New round after an update/undo: forget in-memory annotation state.
  useEffect(() => {
    if (!state) return
    if (roundRef.current && roundRef.current !== state.round) sync.reset()
    roundRef.current = state.round
  }, [state?.round])

  // Save local work before the page goes away.
  useEffect(() => {
    const h = () => { sync?.flushAll().catch(() => {}) }
    window.addEventListener('pagehide', h)
    document.addEventListener('visibilitychange', h)
    return () => { window.removeEventListener('pagehide', h); document.removeEventListener('visibilitychange', h) }
  }, [sync])

  const slides = state?.slides ?? []
  const current = slides.find(s => s.id === currentId) ?? slides[0]
  const index = current ? slides.indexOf(current) : -1
  const running = Boolean(state?.jobRunning)
  const editable = !running && !busy

  useEffect(() => { if (current) { try { sessionStorage.setItem('editor:current', current.id) } catch {} } }, [current?.id])
  useEffect(() => {
    if (!current) return
    setInstruction(sync.pendingInstruction(current.id) ?? current.instruction ?? '')
    setShowPrevious(false)
  }, [current?.id, state?.round])
  useEffect(() => { if (running) setJobOpen(true) }, [running])

  const notify = (text, level = 'ok') => {
    setToast({ text, level })
    clearTimeout(notify.t)
    notify.t = setTimeout(() => setToast(null), level === 'error' ? 9000 : 3500)
  }

  const select = async (id) => {
    if (current) sync.flush(current.id).catch(() => {})
    setCurrentId(id)
  }

  const act = async (label, fn) => {
    if (busy) return
    setBusy(label)
    try {
      if (current) await sync.flush(current.id).catch(() => {})
      const r = await fn()
      await refresh()
      return r
    }
    catch (e) {
      notify(e.message, 'error')
    }
    finally { setBusy(null) }
  }

  const move = delta => act('Moving', async () => {
    const ids = slides.map(s => s.id)
    const to = index + delta
    if (index <= 0 || to < 1 || to >= ids.length) return
    ids.splice(index, 1)
    ids.splice(to, 0, current.id)
    await api('/order', { method: 'POST', body: { order: ids } })
  })
  const reorder = ids => act('Reordering', () => api('/order', { method: 'POST', body: { order: ids } }))
  const addBlank = () => act('Adding slide', async () => {
    const r = await api(`/slides/${current.id}/insert-after`, { method: 'POST' })
    setCurrentId(r.id)
    notify('Blank slide added. Sketch it — Claude builds it on “Update Slidev”.')
  })
  const duplicate = () => act('Duplicating', async () => {
    const r = await api(`/slides/${current.id}/duplicate`, { method: 'POST' })
    setCurrentId(r.id)
    notify('Slide duplicated (with its annotations).')
  })
  const toggleRemove = () => {
    if (!current.removed && current.kind !== 'existing' && current.hasInk && !confirm('Discard this draft slide? Its drawing is archived on the server.')) return
    act('Updating', () => api(`/slides/${current.id}/remove`, { method: 'POST', body: { removed: !current.removed } }))
  }
  const keepAnnotations = () => act('Saving', () => api(`/slides/${current.id}/keep-annotations`, { method: 'POST' }))

  const update = () => act('Preparing update', async () => {
    await sync.flushAll()
    const fresh = await api('/state')
    // Export composites for every slide with ink, from the server's saved copy.
    const images = {}
    const revs = {}
    for (const s of fresh.slides) {
      revs[s.id] = s.annotationRev
      if (!s.hasInk) continue
      setBusy(`Exporting drawings (${s.title || s.id})`)
      const ann = await api(`/slides/${s.id}/annotations`)
      const imageUrl = ann.renderKey ? (s.previousImage?.endsWith(ann.renderKey) ? s.previousImage : s.image) : s.image
      const bgDataUrl = imageUrl ? await loadImageDataUrl(`/api/${imageUrl}.png`) : null
      const im = await exportSlideImages({ annotations: ann, bgDataUrl, aspect: fresh.aspect, imageKey: s.imageKey })
      images[s.id] = { rev: ann.rev, ...im }
    }
    setBusy('Starting update')
    await api('/update', { method: 'POST', body: { images, revs } })
    setJobOpen(true)
  })

  const undo = () => act('Undoing', async () => {
    if (!confirm('Undo the last Slidev update? The previous slide files, order and drawings are restored.')) return
    try {
      const r = await api('/undo', { method: 'POST', body: {} })
      notify('Last update undone.')
      return r
    }
    catch (e) {
      if (e.status === 409 && e.body.reason === 'confirm') {
        if (!confirm(e.message)) return
        await api('/undo', { method: 'POST', body: { confirm: true } })
        notify('Last update undone. Newer drafts were archived on the server.')
        return
      }
      throw e
    }
  })

  // Job finished → notify once.
  const lastJobRef = useRef(null)
  useEffect(() => {
    const j = state?.job
    if (!j) return
    const key = `${j.id}:${j.status}`
    if (lastJobRef.current && lastJobRef.current !== key && !running) {
      if (j.status === 'succeeded') notify('Slidev updated. Your ink was archived; draw on the new slides.')
      if (j.status === 'failed') notify(`Update failed: ${j.error}`, 'error')
    }
    lastJobRef.current = key
  }, [state?.job?.id, state?.job?.status])

  if (!state) return <div className="boot">{loadError ?? 'Loading…'}</div>

  const job = state.job
  const pos = slides.filter((s, i) => i <= index && !s.removed).length
  return (
    <div className={`app${running ? ' job-running' : ''}`}>
      <header className="topbar">
        <div className="deck-title" title={state.title}>{state.title}</div>
        <div className="group">
          <button onClick={addBlank} disabled={!editable || !current}>＋ Blank after</button>
          <button onClick={duplicate} disabled={!editable || !current}>⧉ Duplicate</button>
          <button onClick={() => move(-1)} disabled={!editable || index <= 1}>↑ Up</button>
          <button onClick={() => move(1)} disabled={!editable || index < 1 || index >= slides.length - 1}>↓ Down</button>
          <button onClick={toggleRemove} disabled={!editable || index <= 0} className={current?.removed ? 'on' : ''}>
            {current?.removed ? '↺ Keep slide' : current?.kind === 'existing' ? '✕ Remove' : '✕ Discard'}
          </button>
        </div>
        <div className="spacer" />
        <div className={`save-status ${saveStatus.level}`}>{saveStatus.text}</div>
        <button className="secondary" onClick={undo} disabled={!state.canUndo || !!busy} title={state.undoJob?.summary ?? ''}>⟲ Undo update</button>
        <button className="primary" onClick={update} disabled={!editable}>{running ? 'Updating…' : 'Update Slidev'}</button>
      </header>

      <Sidebar slides={slides} currentId={current?.id} onSelect={select} onReorder={reorder} disabled={!editable} />

      <main className="stage">
        {hint && (
          <div className="hint">
            <span><b>The rendered slide is a locked background.</b> Pen, shapes, text and eraser only edit your annotation layer on top. To move existing slide content, draw an arrow or write an instruction for Claude. Pencil draws; fingers pan and pinch-zoom (pen mode turns on with the first Pencil stroke).</span>
            <button onClick={() => { setHint(false); try { localStorage.setItem(HINT_KEY, '1') } catch {} }}>Got it</button>
          </div>
        )}
        {current?.staleAnnotations && (
          <div className="banner warn">
            This slide changed outside the editor after you drew on it.
            {current.previousImage && <button onClick={() => setShowPrevious(v => !v)}>{showPrevious ? 'Show new background' : 'Show old background'}</button>}
            <button onClick={keepAnnotations} disabled={!editable}>Keep annotations on new slide</button>
          </div>
        )}
        {current?.removed && <div className="banner">This slide will be removed on the next update.</div>}
        {state.notice && <div className="banner info">{state.notice.message}</div>}
        <div className="canvas-wrap">
          {current && (current.image || current.renderError || current.kind === 'new')
            ? (
              <SlideCanvas
                key={`${current.id}:${state.round}:${current.imageKey ?? 'none'}:${showPrevious}`}
                slide={current}
                aspect={state.aspect}
                sync={sync}
                viewMode={!editable}
                showPrevious={showPrevious}
                onFit={(f) => { fitRef.current = f }}
                onError={e => notify(e.message, 'error')}
                onRecovered={() => notify('Recovered unsaved drawing from this iPad.')}
              />
              )
            : <div className="canvas-loading">{state.render?.active ? `${state.render.label} ${state.render.done}/${state.render.total}…` : 'Waiting for background…'}</div>}
          {running && <div className="paused-overlay">Editing is paused while Slidev updates. You can still browse slides.</div>}
        </div>
        <div className="instruction">
          <label htmlFor="instr">Instruction for Claude <small>(optional, slide {current?.removed ? '–' : pos}{current?.kind !== 'existing' ? `, ${current?.kind}` : ''})</small></label>
          <textarea
            id="instr"
            className="scrollable"
            value={instruction}
            disabled={!editable || !current}
            placeholder="e.g. “Turn my sketch into an SVG diagram”, “Move the globe to the right”, “Split into two columns”"
            onChange={(e) => { setInstruction(e.target.value); sync.setInstruction(current.id, e.target.value) }}
            rows={2}
          />
        </div>
      </main>

      {(jobOpen || running) && job && (
        <aside className={`job-panel ${job.status}`}>
          <div className="job-head">
            <b>{job.status === 'running' ? `Updating: ${job.phase}` : job.status === 'succeeded' ? 'Update succeeded' : job.status === 'failed' ? 'Update failed' : job.status === 'undone' ? 'Update undone' : job.status}</b>
            {!running && <button onClick={() => setJobOpen(false)}>Close</button>}
          </div>
          {job.status === 'running' && <div className="progress"><div /></div>}
          {job.error && <p className="job-error">{job.error}</p>}
          {job.status === 'failed' && <p className="muted">Your drawings and instructions are kept. The last working deck is still in place{job.restoredFiles?.length ? ` (${job.restoredFiles.length} file(s) restored)` : ''}. Fix the issue and press Update again.</p>}
          {job.summary && <p>{job.summary}</p>}
          {job.claudeReport && <details open={job.status !== 'running'}><summary>Claude’s report</summary><pre className="scrollable">{job.claudeReport}</pre></details>}
          {job.warnings?.length > 0 && <details><summary>{job.warnings.length} render warning(s)</summary><pre className="scrollable">{job.warnings.map(w => w.message).join('\n')}</pre></details>}
          <details open={job.status === 'running'}>
            <summary>Progress log</summary>
            <ol className="log scrollable">{job.log.slice().reverse().map((l, i) => <li key={i}><time>{l.t.slice(11, 19)}</time> {l.msg}</li>)}</ol>
          </details>
        </aside>
      )}
      {busy && <div className="busy">{busy}…</div>}
      {toast && <div className={`toast ${toast.level}`} onClick={() => setToast(null)}>{toast.text}</div>}
      {!jobOpen && job && !running && <button className="job-chip" onClick={() => setJobOpen(true)}>Last update: {job.status}</button>}
      {state.render?.active && <div className="render-chip">{state.render.label} {state.render.done}/{state.render.total}</div>}
      {loadError && <div className="toast warn">{loadError}</div>}
    </div>
  )
}
