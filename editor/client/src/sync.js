// Autosave of annotation layers and instructions: debounced server saves + IndexedDB recovery copy.
import { api } from './api.js'
import { recovery } from './recovery.js'

const SAVE_DELAY = 900
const LOCAL_DELAY = 200

export class AnnotationSync {
  constructor(slug, onStatus) {
    this.slug = slug
    this.onStatus = onStatus
    this.entries = new Map()
    this.instr = new Map()
  }

  key(id) { return `${this.slug}:${id}` }

  entry(id) {
    if (!this.entries.has(id)) this.entries.set(id, { id, round: null, baseRev: 0, scene: null, dirty: false, inflight: null, timer: null, localTimer: null, status: 'saved', message: '' })
    return this.entries.get(id)
  }

  emit() { this.onStatus?.(this.summary()) }

  summary() {
    const all = [...this.entries.values(), ...this.instr.values()]
    const pick = s => all.filter(e => e.status === s)
    if (pick('conflict').length) return { level: 'error', text: pick('conflict')[0].message || 'Save conflict' }
    if (pick('stale').length) return { level: 'error', text: 'Drawing belongs to an old round — reload the slide' }
    if (pick('offline').length) return { level: 'warn', text: 'Offline — kept on this iPad, will retry' }
    if (pick('error').length) return { level: 'error', text: pick('error')[0].message || 'Save failed — retrying' }
    if (pick('paused').length) return { level: 'warn', text: 'Waiting for the update to finish' }
    if (all.some(e => e.status === 'saving' || e.dirty)) return { level: 'busy', text: 'Saving…' }
    return { level: 'ok', text: 'All changes saved' }
  }

  // Load the annotation layer for a slide, preferring an unsaved local copy when it is safe.
  async load(id) {
    const e = this.entry(id)
    let server = null
    try { server = await api(`/slides/${id}/annotations`) }
    catch (err) { if (!err.offline) throw err }
    const local = await recovery.get(this.key(id))
    if (server) {
      e.round = server.round
      e.baseRev = server.rev
      if (local?.dirty && local.round === server.round && local.baseRev === server.rev) {
        e.scene = local.scene
        e.dirty = true
        e.status = 'saving'
        this.scheduleSave(id, 50)
        this.emit()
        return { ...local.scene, recovered: true }
      }
      if (local?.dirty) {
        // Unsaved local work that no longer matches the server: keep it aside, never apply silently.
        await recovery.put(`${this.key(id)}:orphan:${Date.now()}`, local)
        await recovery.del(this.key(id))
      }
      if (!e.dirty) { e.scene = null; e.status = 'saved' }
      this.emit()
      return { elements: server.elements ?? [], files: server.files ?? {}, renderKey: server.renderKey ?? null }
    }
    if (local) {
      e.round = local.round
      e.baseRev = local.baseRev
      e.scene = local.scene
      e.dirty = local.dirty
      e.status = local.dirty ? 'offline' : 'saved'
      if (local.dirty) this.scheduleSave(id, 3000)
      this.emit()
      return { ...local.scene, recovered: local.dirty }
    }
    throw new Error('Server not reachable and no local copy of this slide')
  }

  change(id, scene) {
    const e = this.entry(id)
    e.scene = scene
    e.dirty = true
    if (e.status === 'saved') e.status = 'saving'
    clearTimeout(e.localTimer)
    e.localTimer = setTimeout(() => {
      recovery.put(this.key(id), { round: e.round, baseRev: e.baseRev, dirty: true, scene: e.scene, savedAt: Date.now() })
    }, LOCAL_DELAY)
    this.scheduleSave(id)
    this.emit()
  }

  scheduleSave(id, delay = SAVE_DELAY) {
    const e = this.entry(id)
    clearTimeout(e.timer)
    e.timer = setTimeout(() => { this.save(id).catch(() => {}) }, delay)
  }

  async save(id) {
    const e = this.entry(id)
    clearTimeout(e.timer)
    if (e.inflight) await e.inflight.catch(() => {})
    if (!e.dirty) return
    const scene = e.scene
    e.status = 'saving'
    this.emit()
    const run = (async () => {
      try {
        const res = await api(`/slides/${id}/annotations`, { method: 'PUT', body: { baseRev: e.baseRev, round: e.round, elements: scene.elements, files: scene.files, renderKey: scene.renderKey } })
        e.baseRev = res.rev
        if (e.scene === scene) {
          e.dirty = false
          e.status = 'saved'
          clearTimeout(e.localTimer)
          await recovery.put(this.key(id), { round: e.round, baseRev: e.baseRev, dirty: false, scene, savedAt: Date.now() })
        }
        else {
          this.scheduleSave(id, 100)
        }
      }
      catch (err) {
        if (err.offline) { e.status = 'offline'; this.scheduleSave(id, 3000) }
        else if (err.status === 423) { e.status = 'paused'; this.scheduleSave(id, 4000) }
        else if (err.status === 409 && err.body.reason === 'round') { e.status = 'stale'; e.message = err.message }
        else if (err.status === 409) { e.status = 'conflict'; e.message = `${err.message} Reload to see the latest version (your copy is kept locally).` }
        else { e.status = 'error'; e.message = err.message; this.scheduleSave(id, 5000) }
        throw err
      }
      finally {
        this.emit()
      }
    })()
    e.inflight = run
    try { await run }
    finally { if (e.inflight === run) e.inflight = null }
  }

  async flush(id) {
    const e = this.entries.get(id)
    if (e?.dirty) await this.save(id)
    const i = this.instr.get(id)
    if (i?.dirty) await this.saveInstruction(id)
  }

  async flushAll() {
    for (const id of [...this.entries.keys(), ...this.instr.keys()]) await this.flush(id)
    const bad = [...this.entries.values(), ...this.instr.values()].find(e => e.dirty)
    if (bad) throw new Error('Some edits could not be saved yet.')
  }

  revs() {
    return Object.fromEntries([...this.entries.values()].filter(e => e.round).map(e => [e.id, e.baseRev]))
  }

  // After an update or undo the server starts a new round: drop in-memory state.
  reset() {
    for (const e of this.entries.values()) { clearTimeout(e.timer); clearTimeout(e.localTimer) }
    this.entries.clear()
    this.emit()
  }

  // ---- instructions -------------------------------------------------------------------------
  setInstruction(id, text) {
    const i = this.instr.get(id) ?? { id, text: '', dirty: false, timer: null, status: 'saved' }
    this.instr.set(id, i)
    i.text = text
    i.dirty = true
    i.status = 'saving'
    try { localStorage.setItem(`instr:${this.key(id)}`, text) }
    catch {}
    clearTimeout(i.timer)
    i.timer = setTimeout(() => this.saveInstruction(id).catch(() => {}), SAVE_DELAY)
    this.emit()
  }

  async saveInstruction(id) {
    const i = this.instr.get(id)
    if (!i?.dirty) return
    clearTimeout(i.timer)
    const text = i.text
    try {
      await api(`/slides/${id}/instruction`, { method: 'PUT', body: { text } })
      if (i.text === text) { i.dirty = false; i.status = 'saved'; try { localStorage.removeItem(`instr:${this.key(id)}`) } catch {} }
    }
    catch (err) {
      i.status = err.offline ? 'offline' : err.status === 423 ? 'paused' : 'error'
      i.message = err.message
      i.timer = setTimeout(() => this.saveInstruction(id).catch(() => {}), 3000)
      throw err
    }
    finally { this.emit() }
  }

  pendingInstruction(id) {
    const i = this.instr.get(id)
    if (i?.dirty) return i.text
    try { return localStorage.getItem(`instr:${this.key(id)}`) }
    catch { return null }
  }
}
