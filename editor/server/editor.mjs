// Editor service for one deck: draft state, annotations, rendering, update jobs and undo.
//
// On-disk layout (<dataDir>/<slug>/, gitignored):
//   state.json                 slide ids, draft order, draft slides, instructions, background refs
//   annotations/<id>.json      active Excalidraw layer per slide { round, rev, elements, files }
//   renders/<renderKey>.png|jpg  backgrounds + thumbnails (content addressed, never overwritten)
//   templates/<key>.png|jpg    blank-template backgrounds for new slides
//   blobs/<sha256>             file contents referenced by job snapshots
//   jobs/<jobId>/              job.json, snapshot.json, state-before.json, files-before.json,
//                              annotations/ (round as submitted), inputs/ (what Claude saw),
//                              processed/ (archived ink), claude.log
import { existsSync, readdirSync } from 'node:fs'
import { copyFile, mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { applyStructure, scanDeck, reconcileIds, stripMarkers, templateFrontmatter, StructureError, MARKER_KEY } from './deck.mjs'
import { Renderer, renderExists } from './renderer.mjs'
import { buildBrief, runClaude, RENDER_SCRIPT } from './claude.mjs'
import { conflicts, diffManifests, manifest, restoreChanges, storeBlobs } from './snapshots.mjs'
import { HttpError, newId, readJson, shortHash, writeAtomic, writeJson } from './util.mjs'
import { stringify as yamlStringify } from 'yaml'

const EMPTY_STATE = { version: 1, round: null, syncedSourceRev: null, source: [], order: [], slides: {}, undoStack: [], currentJob: null, lastJob: null }
const MAX_INSTRUCTION = 8000
const MAX_ELEMENTS = 20000

export class Editor {
  constructor(cfg, slug, { log = console.log, renderer } = {}) {
    this.cfg = cfg
    this.slug = slug
    this.log = log
    this.dir = join(cfg.dataDir, slug)
    this.renderer = renderer ?? new Renderer(cfg, slug, log)
    this.lock = Promise.resolve()
    this.state = null
    this.scan = null
    this.renderErrors = {}
    this.externalNotice = null
  }

  p(...parts) { return join(this.dir, ...parts) }

  // Serialize state mutations.
  exclusive(fn) {
    const run = this.lock.then(fn, fn)
    this.lock = run.catch(() => {})
    return run
  }

  async init() {
    await mkdir(this.p('annotations'), { recursive: true })
    await mkdir(this.p('renders'), { recursive: true })
    await mkdir(this.p('templates'), { recursive: true })
    await mkdir(this.p('jobs'), { recursive: true })
    this.state = await readJson(this.p('state.json'), EMPTY_STATE)
    if (!this.state.round) this.state.round = newId('r')
    await this.exclusive(async () => {
      await this.recoverInterruptedJob()
      await this.syncWithSource({ reason: 'startup' })
    })
    this.scheduleRenders()
  }

  async saveState() { await writeJson(this.p('state.json'), this.state) }

  get jobRunning() { return Boolean(this.state.currentJob) }

  assertEditable() {
    if (this.jobRunning) throw new HttpError(423, 'An update is running. Editing is paused until it finishes.')
  }

  // -------------------------------------------------------------------------------------------
  // Source sync & identity

  /**
   * Re-scan the deck and reconcile stable ids. Only editor metadata is written, never the deck.
   * Annotated slides whose background changed are flagged `staleAnnotations` until acknowledged.
   */
  async syncWithSource({ reason = 'check', fromJob = false } = {}) {
    const scan = await scanDeck(this.cfg.repoRoot, this.slug, { renderWidth: this.cfg.renderWidth })
    const st = this.state
    const sameRev = st.syncedSourceRev === scan.sourceRev && st.source.length === scan.slides.length
    let ids
    if (sameRev) ids = st.source.map(s => s.id)
    else ids = reconcileIds(st.source, scan.slides)

    const external = !fromJob && st.syncedSourceRev && st.syncedSourceRev !== scan.sourceRev
    const knownIds = new Set(ids)
    const stale = []
    const orphaned = []
    // Existing slides that vanished from the source.
    for (const s of st.source) {
      if (knownIds.has(s.id)) continue
      const meta = st.slides[s.id]
      if (await this.hasPendingWork(s.id)) {
        orphaned.push(s.id)
        meta.orphaned = true
      }
      else {
        delete st.slides[s.id]
      }
    }
    scan.slides.forEach((s, i) => {
      const id = ids[i]
      const prev = st.slides[id]
      const meta = {
        ...(prev ?? { instruction: '' }),
        id,
        kind: 'existing',
        title: s.title,
        hidden: s.hidden,
        layout: s.layout,
        page: s.page,
        file: s.file,
        fingerprint: s.fingerprint,
        renderKey: s.renderKey,
        orphaned: false,
      }
      delete meta.duplicateOf
      delete meta.template
      meta.contentKey = s.contentKey
      if (prev && prev.contentKey && prev.contentKey !== s.contentKey && !fromJob) {
        meta.previousRenderKey = prev.renderKey
        stale.push(id)
      }
      st.slides[id] = meta
    })
    // Flag stale annotations (only matters if the slide has ink).
    for (const id of stale) {
      const ann = await this.readAnnotations(id)
      if (hasInk(ann) && ann.renderKey && ann.renderKey !== st.slides[id].renderKey) st.slides[id].staleAnnotations = true
    }
    // Keep the draft order: known ids stay where they were, new source slides follow their predecessor.
    const prevOrder = st.order.filter(id => st.slides[id] && (st.slides[id].kind !== 'existing' || knownIds.has(id) || st.slides[id].orphaned))
    const order = [...prevOrder]
    ids.forEach((id, i) => {
      if (order.includes(id)) return
      const pred = i > 0 ? ids[i - 1] : null
      const at = pred ? order.indexOf(pred) + 1 : 0
      order.splice(at, 0, id)
    })
    // The headmatter slide is always first.
    if (ids[0] && order[0] !== ids[0]) { order.splice(order.indexOf(ids[0]), 1); order.unshift(ids[0]) }
    st.order = order
    st.source = scan.slides.map((s, i) => ({ id: ids[i], fingerprint: s.fingerprint, title: s.title, file: s.file }))
    st.syncedSourceRev = scan.sourceRev
    st.aspect = { width: scan.width, height: scan.height }
    this.scan = scan
    this.scanIds = ids
    if (external) {
      this.externalNotice = {
        at: new Date().toISOString(),
        message: stale.length || orphaned.length
          ? `The deck changed outside the editor. Backgrounds were refreshed${orphaned.length ? `; ${orphaned.length} annotated slide(s) no longer exist in the source and were kept as orphans` : ''}.`
          : 'The deck changed outside the editor. Backgrounds were refreshed.',
      }
    }
    if (reason !== 'check' || !sameRev) await this.saveState()
    return { scan, ids, stale, orphaned, changed: !sameRev }
  }

  // Cheap periodic check for edits made outside the editor.
  async checkExternalChanges() {
    if (this.jobRunning) return
    await this.exclusive(async () => {
      const { changed } = await this.syncWithSource({ reason: 'check' })
      if (changed) this.scheduleRenders()
    })
  }

  // -------------------------------------------------------------------------------------------
  // Rendering

  imageFor(meta) {
    if (meta.kind === 'existing' || meta.kind === 'duplicate') {
      const key = meta.kind === 'duplicate' ? this.state.slides[meta.duplicateOf]?.renderKey ?? meta.renderKey : meta.renderKey
      return key && renderExists(this.p('renders'), key) ? { key, url: `renders/${key}` } : null
    }
    const key = meta.templateKey
    return key && renderExists(this.p('templates'), key) ? { key, url: `templates/${key}` } : null
  }

  scheduleRenders() {
    this.renderer.run(() => this.renderMissing().catch(e => this.log(`[render] ${e.message}`)))
  }

  async renderMissing({ force = false } = {}) {
    const scan = this.scan
    if (!scan) return { errors: [] }
    const jobs = []
    scan.slides.forEach((s) => {
      if (!force && renderExists(this.p('renders'), s.renderKey)) return
      jobs.push({ key: s.renderKey, page: s.page, hidden: s.hidden, title: s.title, bodyText: s.bodyText, out: this.p('renders', `${s.renderKey}.png`), thumb: this.p('renders', `${s.renderKey}.jpg`) })
    })
    let res = { errors: [], warnings: [] }
    if (jobs.some(j => j.page != null)) await this.renderer.ensureSlidev()
    if (jobs.length) {
      this.log(`[render] ${jobs.length} slide background(s)`)
      res = await this.renderer.render(jobs, { width: scan.width, height: scan.height, wait: Math.min(scan.headmatter.export?.wait ?? 0, this.cfg.renderMaxWaitMs), label: 'Rendering slide backgrounds' })
    }
    for (const j of jobs) delete this.renderErrors[j.key]
    for (const e of res.errors) this.renderErrors[e.key] = e.message
    await this.renderTemplates()
    return res
  }

  async renderTemplates() {
    const todo = []
    for (const id of this.state.order) {
      const m = this.state.slides[id]
      if (m?.kind !== 'new' || !m.templateKey || renderExists(this.p('templates'), m.templateKey)) continue
      if (todo.some(t => t.key === m.templateKey)) continue
      const fm = m.template ?? {}
      const yaml = Object.keys(fm).length ? `---\n${yamlStringify(fm).trimEnd()}\n---\n` : '---\n'
      todo.push({ key: m.templateKey, chunkText: `${yaml}\n` })
    }
    if (!todo.length) return
    this.log(`[render] ${todo.length} blank template(s)`)
    const res = await this.renderer.renderTemplates(this.scan, todo, this.p('templates'))
    for (const e of res.errors) this.renderErrors[e.key] = e.message
  }

  // -------------------------------------------------------------------------------------------
  // Public state

  async publicState() {
    const st = this.state
    const slides = []
    for (const id of st.order) {
      const m = st.slides[id]
      if (!m) continue
      const ann = await this.readAnnotations(id)
      const img = this.imageFor(m)
      slides.push({
        id,
        kind: m.kind,
        title: m.title || (m.kind === 'new' ? 'New slide' : ''),
        hidden: !!m.hidden,
        layout: m.layout ?? m.template?.layout ?? null,
        page: m.page ?? null,
        duplicateOf: m.duplicateOf ?? null,
        removed: !!m.removed,
        orphaned: !!m.orphaned,
        instruction: m.instruction ?? '',
        annotationRev: ann.rev,
        hasInk: hasInk(ann),
        staleAnnotations: !!m.staleAnnotations,
        previousImage: m.staleAnnotations && m.previousRenderKey && renderExists(this.p('renders'), m.previousRenderKey) ? `renders/${m.previousRenderKey}` : null,
        image: img?.url ?? null,
        imageKey: img?.key ?? null,
        renderError: img ? null : this.renderErrors[m.renderKey ?? m.templateKey] ?? null,
      })
    }
    const job = st.currentJob ? await this.readJob(st.currentJob) : (st.lastJob ? await this.readJob(st.lastJob) : null)
    const undoJob = st.undoStack.length ? await this.readJob(st.undoStack.at(-1)) : null
    return {
      slug: this.slug,
      title: this.scan?.headmatter?.title ?? this.slug,
      round: st.round,
      aspect: st.aspect,
      slides,
      sourceRev: st.syncedSourceRev,
      job: job && publicJob(job),
      jobRunning: this.jobRunning,
      canUndo: Boolean(undoJob && undoJob.status === 'succeeded' && !this.jobRunning),
      undoJob: undoJob && { id: undoJob.id, finishedAt: undoJob.finishedAt, summary: undoJob.summaryShort },
      render: this.renderer.status,
      notice: this.externalNotice,
      slidevPublicUrl: this.cfg.slidevPublicUrl || null,
    }
  }

  // -------------------------------------------------------------------------------------------
  // Annotations & instructions

  async readAnnotations(id) {
    return await readJson(this.p('annotations', `${safeId(id)}.json`), { id, round: this.state.round, rev: 0, elements: [], files: {} })
  }

  async getAnnotations(id) {
    this.requireSlide(id)
    const a = await this.readAnnotations(id)
    return { ...a, round: this.state.round }
  }

  async saveAnnotations(id, body) {
    return this.exclusive(async () => {
      this.assertEditable()
      const meta = this.requireSlide(id)
      const { baseRev, round, elements, files, renderKey } = body ?? {}
      if (!Array.isArray(elements) || elements.length > MAX_ELEMENTS) throw new HttpError(400, 'elements must be an array')
      if (files && typeof files !== 'object') throw new HttpError(400, 'files must be an object')
      if (round !== this.state.round) throw new HttpError(409, 'This drawing belongs to an earlier annotation round (an update or undo happened). Reload the slide.', { reason: 'round' })
      const cur = await this.readAnnotations(id)
      if (!Number.isInteger(baseRev) || baseRev !== cur.rev) throw new HttpError(409, 'The annotations changed on the server (edited from another tab?).', { reason: 'rev', current: cur.rev })
      // Keep only files referenced by elements.
      const used = new Set(elements.filter(e => e && e.type === 'image' && !e.isDeleted).map(e => e.fileId))
      const keptFiles = Object.fromEntries(Object.entries(files ?? {}).filter(([k]) => used.has(k)))
      const next = { id, round: this.state.round, rev: cur.rev + 1, renderKey: renderKey ?? this.imageFor(meta)?.key ?? null, elements, files: keptFiles, updatedAt: new Date().toISOString() }
      await writeJson(this.p('annotations', `${safeId(id)}.json`), next)
      return { rev: next.rev, updatedAt: next.updatedAt }
    })
  }

  async setInstruction(id, text) {
    return this.exclusive(async () => {
      this.assertEditable()
      const meta = this.requireSlide(id)
      if (typeof text !== 'string' || text.length > MAX_INSTRUCTION) throw new HttpError(400, `instruction must be a string of at most ${MAX_INSTRUCTION} characters`)
      meta.instruction = text
      await this.saveState()
      return { ok: true }
    })
  }

  async acknowledgeStale(id) {
    return this.exclusive(async () => {
      this.assertEditable()
      const meta = this.requireSlide(id)
      meta.staleAnnotations = false
      delete meta.previousRenderKey
      const ann = await this.readAnnotations(id)
      if (ann.rev) await writeJson(this.p('annotations', `${safeId(id)}.json`), { ...ann, renderKey: this.imageFor(meta)?.key ?? ann.renderKey })
      await this.saveState()
    })
  }

  requireSlide(id) {
    if (typeof id !== 'string' || !/^[\w-]{1,64}$/.test(id)) throw new HttpError(400, 'invalid slide id')
    const meta = this.state.slides[id]
    if (!meta || !this.state.order.includes(id)) throw new HttpError(404, `Unknown slide ${id}`)
    return meta
  }

  async hasPendingWork(id) {
    const m = this.state.slides[id]
    return Boolean(m && (m.instruction?.trim() || hasInk(await this.readAnnotations(id))))
  }

  // -------------------------------------------------------------------------------------------
  // Structural draft edits (applied to the source only on Update)

  scanSlideFor(id) {
    const i = this.scanIds?.indexOf(id) ?? -1
    return i >= 0 ? this.scan.slides[i] : null
  }

  async addBlank(afterId) {
    return this.exclusive(async () => {
      this.assertEditable()
      this.requireSlide(afterId)
      // Inherit layout/section from the slide we insert after (or its source slide).
      let base = this.state.slides[afterId]
      let template
      if (base.kind === 'new') template = { ...(base.template ?? {}) }
      else {
        const src = this.scanSlideFor(base.kind === 'duplicate' ? base.duplicateOf : afterId)
        template = templateFrontmatter(this.scan, src)
      }
      const id = newId()
      const templateKey = shortHash(JSON.stringify([template, this.scan.sharedHash, this.scan.width, this.scan.height]))
      this.state.slides[id] = { id, kind: 'new', title: 'New slide', template, templateKey, layout: template.layout ?? this.scan.headmatter.defaults?.layout ?? 'default', instruction: '', createdAt: new Date().toISOString() }
      this.state.order.splice(this.state.order.indexOf(afterId) + 1, 0, id)
      await this.saveState()
      this.renderer.run(() => this.renderTemplates().catch(e => this.log(`[render] ${e.message}`)))
      return { id }
    })
  }

  async duplicate(srcId) {
    return this.exclusive(async () => {
      this.assertEditable()
      const src = this.requireSlide(srcId)
      const id = newId()
      const base = src.kind === 'duplicate' ? src.duplicateOf : srcId
      const copy = src.kind === 'new'
        ? { ...src, id, title: src.title, createdAt: new Date().toISOString() }
        : { id, kind: 'duplicate', duplicateOf: base, title: src.title, layout: src.layout, hidden: src.hidden, instruction: src.instruction ?? '', createdAt: new Date().toISOString() }
      delete copy.removed
      this.state.slides[id] = copy
      this.state.order.splice(this.state.order.indexOf(srcId) + 1, 0, id)
      // Copy the annotation layer; the copy is an independent file from now on.
      const ann = await this.readAnnotations(srcId)
      if (ann.rev) {
        await writeJson(this.p('annotations', `${id}.json`), {
          id, round: this.state.round, rev: 1, renderKey: ann.renderKey, files: ann.files,
          elements: ann.elements, updatedAt: new Date().toISOString(),
        })
      }
      await this.saveState()
      return { id }
    })
  }

  async reorder(order) {
    return this.exclusive(async () => {
      this.assertEditable()
      const cur = this.state.order
      if (!Array.isArray(order) || order.length !== cur.length || new Set(order).size !== order.length || order.some(id => !this.state.slides[id] || !cur.includes(id)))
        throw new HttpError(400, 'order must be a permutation of the current slide ids')
      if (order[0] !== cur[0]) throw new HttpError(400, 'The first slide holds the deck headmatter and stays first.')
      this.state.order = order
      await this.saveState()
    })
  }

  async setRemoved(id, removed) {
    return this.exclusive(async () => {
      this.assertEditable()
      const meta = this.requireSlide(id)
      if (id === this.state.order[0]) throw new HttpError(400, 'The first slide holds the deck headmatter and cannot be removed.')
      if (meta.kind !== 'existing') {
        // Draft slides are simply discarded (their ink is archived, not deleted).
        const ann = this.p('annotations', `${safeId(id)}.json`)
        if (existsSync(ann)) {
          await mkdir(this.p('discarded'), { recursive: true })
          await rename(ann, this.p('discarded', `${id}-${Date.now()}.json`))
        }
        delete this.state.slides[id]
        this.state.order = this.state.order.filter(x => x !== id)
      }
      else {
        meta.removed = Boolean(removed)
      }
      await this.saveState()
    })
  }

  // -------------------------------------------------------------------------------------------
  // Jobs

  async readJob(id) { return await readJson(this.p('jobs', id, 'job.json'), null) }
  // Job writes are queued per job and serialize the latest state when they run, so a slow early
  // write can never overwrite a later status.
  writeJob(job) {
    this.jobWrites ??= new Map()
    const prev = this.jobWrites.get(job.id) ?? Promise.resolve()
    const next = prev.then(() => writeJson(this.p('jobs', job.id, 'job.json'), job))
    this.jobWrites.set(job.id, next.catch(() => {}))
    return next
  }

  async listJobs() {
    if (!existsSync(this.p('jobs'))) return []
    const ids = readdirSync(this.p('jobs')).filter(n => /^j_/.test(n)).sort().reverse().slice(0, 20)
    const out = []
    for (const id of ids) { const j = await this.readJob(id); if (j) out.push(publicJob(j)) }
    return out
  }

  /**
   * Start an update. `images` = { [slideId]: { rev, composite, annotations } } (PNG data URLs
   * exported by the client for slides with ink). Returns the job id; work continues in the background.
   */
  async startUpdate({ images = {}, revs = {} } = {}) {
    return this.exclusive(async () => {
      if (this.jobRunning) throw new HttpError(409, 'An update is already running.')
      // 1. All annotation saves must be flushed: client-reported revs must match the server.
      for (const id of this.state.order) {
        const ann = await this.readAnnotations(id)
        if (revs[id] !== undefined && revs[id] !== ann.rev)
          throw new HttpError(409, 'Some drawings are not saved yet. Wait for "Saved" and press Update again.', { reason: 'unsaved', id })
        if (hasInk(ann) && (!images[id] || images[id].rev !== ann.rev))
          throw new HttpError(409, `Missing exported image for slide ${id}. Press Update again.`, { reason: 'images', id })
      }
      const id = `j_${new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 14)}_${newId('x').slice(2, 8)}`
      const job = { id, status: 'running', phase: 'Preparing', createdAt: new Date().toISOString(), log: [], round: this.state.round }
      await mkdir(this.p('jobs', id, 'inputs'), { recursive: true })
      // Store the uploaded images immediately (part of the immutable job input).
      for (const [sid, im] of Object.entries(images)) {
        if (!this.state.slides[sid]) continue
        for (const k of ['composite', 'annotations']) {
          const buf = decodePng(im?.[k])
          if (buf) { await mkdir(this.p('jobs', id, 'inputs', safeId(sid)), { recursive: true }); await writeFile(this.p('jobs', id, 'inputs', safeId(sid), `${k}.png`), buf) }
        }
      }
      this.state.currentJob = id
      await this.writeJob(job)
      await this.saveState()
      this.runJob(job).catch(e => this.log(`[job] crashed: ${e.stack}`))
      return { jobId: id }
    })
  }

  async jobLog(job, msg, phase) {
    if (phase) job.phase = phase
    job.log.push({ t: new Date().toISOString(), msg: String(msg).slice(0, 500) })
    if (job.log.length > 300) job.log.splice(0, job.log.length - 300)
    this.log(`[job ${job.id}] ${phase ? `${phase}: ` : ''}${msg}`)
    await this.writeJob(job)
  }

  async runJob(job) {
    const jdir = this.p('jobs', job.id)
    const root = this.cfg.repoRoot
    let before = null
    let filesWritten = false
    try {
      // 2. Detect source changes made outside the editor before applying anything.
      await this.jobLog(job, 'Checking the deck for outside changes', 'Checking source')
      const { scan: preScan, ids: preIds } = await this.exclusive(() => this.syncWithSource({ reason: 'job' }))
      const staleSlides = []
      for (const id of this.state.order) {
        const m = this.state.slides[id]
        if (m.orphaned && await this.hasPendingWork(id)) staleSlides.push(`${m.title || id} (deleted from source)`)
        if (m.staleAnnotations) staleSlides.push(m.title || id)
      }
      if (staleSlides.length)
        throw new JobError(`The deck changed outside the editor after you drew on: ${staleSlides.join(', ')}. Check the refreshed backgrounds, tap "Keep annotations" on each flagged slide (or move your ink), then press Update again.`)
      await this.renderer.run(() => this.renderMissing())

      // 3. Immutable job snapshot (draft) + recoverable file snapshot.
      await this.jobLog(job, 'Saving snapshot', 'Snapshot')
      const draft = structuredClone(this.state)
      await writeJson(join(jdir, 'state-before.json'), draft)
      await mkdir(join(jdir, 'annotations'), { recursive: true })
      const annotations = {}
      for (const id of draft.order) {
        const a = await this.readAnnotations(id)
        annotations[id] = a
        if (a.rev) await writeJson(join(jdir, 'annotations', `${safeId(id)}.json`), a)
      }
      before = manifest(root)
      await storeBlobs(root, this.p('blobs'), before)
      await writeJson(join(jdir, 'files-before.json'), before)

      // 4. Determine work.
      const live = draft.order.filter(id => !draft.slides[id].removed && !draft.slides[id].orphaned)
      const indexOf = new Map(preIds.map((id, i) => [id, i]))
      const affectedIds = live.filter(id => hasInk(annotations[id]) || draft.slides[id].instruction?.trim())
      const structural = live.length !== preIds.length || live.some((id, i) => id !== preIds[i])
      await writeJson(join(jdir, 'snapshot.json'), {
        jobId: job.id, createdAt: job.createdAt, round: draft.round, sourceRev: draft.syncedSourceRev,
        order: live, removed: draft.order.filter(id => draft.slides[id].removed),
        slides: Object.fromEntries(live.map(id => [id, { kind: draft.slides[id].kind, duplicateOf: draft.slides[id].duplicateOf ?? null, template: draft.slides[id].template ?? null, instruction: draft.slides[id].instruction ?? '', annotationRev: annotations[id].rev, backgroundKey: annotations[id].renderKey ?? null }])),
      })
      if (!affectedIds.length && !structural) throw new JobError('Nothing to update: draw on a slide, type an instruction, or change the slide order first.')
      job.affected = affectedIds
      job.structural = structural

      // 5. Prepare Claude's inputs.
      const inputsRel = `${relData(this.cfg, this.slug)}/jobs/${job.id}/inputs`
      const affected = []
      for (const id of affectedIds) {
        const m = draft.slides[id]
        const dir = join(jdir, 'inputs', safeId(id))
        await mkdir(dir, { recursive: true })
        const srcSlide = m.kind === 'existing' ? preScan.slides[indexOf.get(id)] : m.kind === 'duplicate' ? preScan.slides[indexOf.get(m.duplicateOf)] : null
        await writeFile(join(dir, 'source.md'), srcSlide ? srcSlide.bodyText : `(new slide; blank template with frontmatter ${JSON.stringify(m.template ?? {})})\n`)
        const bgKey = annotations[id].renderKey ?? this.imageFor(m)?.key
        const bgSrc = bgKey && [this.p('renders', `${bgKey}.png`), this.p('templates', `${bgKey}.png`)].find(existsSync)
        if (bgSrc) await copyFile(bgSrc, join(dir, 'original.png'))
        affected.push({
          id, kind: m.kind, duplicateOf: m.duplicateOf,
          position: live.indexOf(id) + 1,
          file: srcSlide?.file ?? preScan.entryFile,
          layout: srcSlide?.layout ?? m.template?.layout ?? preScan.headmatter.defaults?.layout,
          instruction: m.instruction ?? '',
          annotationSummary: summarizeInk(annotations[id]),
          images: {
            original: bgSrc ? 'original.png' : null,
            composite: existsSync(join(dir, 'composite.png')) ? 'composite.png' : null,
            annotations: existsSync(join(dir, 'annotations.png')) ? 'annotations.png' : null,
          },
        })
      }

      // 6. Apply insertions / duplications / removals / reordering deterministically.
      await this.jobLog(job, structural ? 'Applying slide order and new slides' : 'Preparing source', 'Structure')
      const items = live.map((id) => {
        const m = draft.slides[id]
        if (m.kind === 'existing') return { id, kind: 'existing', slideIndex: indexOf.get(id) }
        if (m.kind === 'duplicate') return { id, kind: 'duplicate', slideIndex: indexOf.get(m.duplicateOf) }
        return { id, kind: 'new', frontmatter: m.template ?? {}, content: '' }
      })
      let files
      try { files = applyStructure(preScan, items, { markers: affected.length > 0 }) }
      catch (e) { throw e instanceof StructureError ? new JobError(e.message) : e }
      for (const [rel, text] of Object.entries(files)) await writeAtomic(join(root, rel), text)
      filesWritten = true

      // 7. Claude implements the content changes.
      if (affected.length) {
        await this.jobLog(job, `Asking Claude to update ${affected.length} slide(s)`, 'Claude')
        await this.renderer.run(() => this.renderer.ensureSlidev())
        const brief = buildBrief({
          slug: this.slug, entryFile: preScan.entryFile, jobId: job.id, inputsRel, aspect: `${preScan.width}:${preScan.height}`,
          order: live.map(id => ({ id, kind: draft.slides[id].kind, title: draft.slides[id].title, status: affectedIds.includes(id) ? 'change' : 'keep' })),
          affected,
          layouts: listNames(join(root, 'layouts'), '.vue'),
          components: listNames(join(root, 'components'), '.vue'),
          renderHint: `node ${RENDER_SCRIPT} --job ${job.id} --id <slideId>`,
        })
        await writeFile(join(jdir, 'inputs', 'BRIEF.md'), brief)
        const logLines = []
        const res = await runClaude(this.cfg, brief, {
          cwd: root,
          env: { SLIDE_EDITOR_SLIDEV_URL: this.renderer.baseUrl, SLIDE_EDITOR_DATA_DIR: this.dir, SLIDE_EDITOR_SLUG: this.slug },
          onEvent: (ev) => { logLines.push(`[${ev.kind}] ${ev.text}`); this.jobLog(job, `Claude: ${ev.text}`).catch(() => {}) },
        })
        await writeFile(join(jdir, 'claude.log'), `${logLines.join('\n')}\n\n--- result ---\n${res.result ?? ''}\n${res.error ?? ''}\n`)
        job.claude = { cost: res.cost ?? null, result: (res.result ?? '').slice(0, 4000) }
        if (!res.ok) throw new JobError(res.error)
      }

      // 8. Validate: strip markers, re-parse, map ids, check scope.
      await this.jobLog(job, 'Validating the Slidev project', 'Validating')
      let post = await scanDeck(root, this.slug, { renderWidth: this.cfg.renderWidth })
      const { files: stripped, ids: markerIds } = stripMarkers(post)
      for (const [rel, text] of Object.entries(stripped)) await writeAtomic(join(root, rel), text)
      post = await scanDeck(root, this.slug, { renderWidth: this.cfg.renderWidth })
      if (post.errors?.length) throw new JobError(`Slidev could not parse the deck: ${post.errors.map(e => e.message ?? e).join('; ')}`)
      if (post.slides.length !== markerIds.length) throw new JobError('Internal error: slide count changed while removing id markers.')
      if (post.slides.some(s => s.markerId)) throw new JobError(`Some slides still contain a duplicated \`${MARKER_KEY}\` marker.`)
      // Map slides back to stable ids: markers when Claude ran, exact draft order otherwise.
      const seen = new Set()
      const newIds = affected.length
        ? markerIds.map((id) => {
          const pick = id && !seen.has(id) && draft.slides[id] ? id : newId()
          seen.add(pick)
          return pick
        })
        : [...live]
      if (newIds.length !== post.slides.length) throw new JobError('Internal error: slide count does not match the requested order.')
      const after = manifest(root)
      const changes = diffManifests(before, after)
      const outOfScope = changes.filter(c => !inDeckScope(c.path, this.slug))
      if (outOfScope.length) throw new JobError(`Claude changed files outside the deck scope: ${outOfScope.map(c => c.path).join(', ')}. The change was rolled back.`)
      const missing = live.filter(id => !newIds.includes(id))
      job.missing = missing

      // 9. Render changed slides with the project's Slidev.
      await this.jobLog(job, 'Rendering updated slides', 'Rendering')
      const renderRes = await this.renderer.run(async () => {
        await this.renderer.restartSlidev()
        const jobs = post.slides.filter(s => !renderExists(this.p('renders'), s.renderKey)).map(s => ({
          key: s.renderKey, page: s.page, hidden: s.hidden, title: s.title, bodyText: s.bodyText,
          out: this.p('renders', `${s.renderKey}.png`), thumb: this.p('renders', `${s.renderKey}.jpg`),
        }))
        return await this.renderer.render(jobs, { width: post.width, height: post.height, wait: Math.min(post.headmatter.export?.wait ?? 0, this.cfg.renderMaxWaitMs), label: 'Rendering updated slides' })
      })
      if (renderRes.errors.length) throw new JobError(`Rendering failed: ${renderRes.errors.slice(0, 3).map(e => `slide ${e.page ?? '?'}: ${e.message}`).join('; ')}`)
      job.warnings = renderRes.warnings.slice(0, 10)

      // 10. Publish the new revision and archive the processed annotation round.
      await this.jobLog(job, 'Publishing', 'Publishing')
      await this.exclusive(async () => {
        await mkdir(join(jdir, 'processed'), { recursive: true })
        const newRound = newId('r')
        const st = this.state
        // Slides drawn on during the job are impossible (editing is paused), so archive everything submitted.
        for (const id of draft.order) {
          const f = this.p('annotations', `${safeId(id)}.json`)
          if (existsSync(f)) await rename(f, join(jdir, 'processed', `${safeId(id)}.json`))
        }
        const nextSlides = {}
        post.slides.forEach((s, i) => {
          const id = newIds[i]
          const prevMeta = draft.slides[id] ?? {}
          nextSlides[id] = { id, kind: 'existing', instruction: '', title: s.title, hidden: s.hidden, layout: s.layout, page: s.page, file: s.file, fingerprint: s.fingerprint, renderKey: s.renderKey, contentKey: s.contentKey, createdAt: prevMeta.createdAt }
        })
        st.slides = nextSlides
        st.order = [...newIds]
        st.source = post.slides.map((s, i) => ({ id: newIds[i], fingerprint: s.fingerprint, title: s.title, file: s.file }))
        st.syncedSourceRev = post.sourceRev
        st.round = newRound
        st.lastJob = job.id
        st.undoStack = [...st.undoStack, job.id].slice(-20)
        this.scan = post
        this.scanIds = newIds
        this.externalNotice = null
        job.changes = changes
        job.status = 'succeeded'
        job.phase = 'Done'
        job.finishedAt = new Date().toISOString()
        job.summaryShort = summarizeChanges(changes, affected.length, structural)
        await this.writeJob(job)
        st.currentJob = null
        await writeJson(join(jdir, 'state-after.json'), st)
        await this.saveState()
      })
      this.log(`[job ${job.id}] succeeded: ${job.summaryShort}`)
    }
    catch (e) {
      await this.failJob(job, e, { before, filesWritten })
    }
  }

  async failJob(job, e, { before, filesWritten, locked = false }) {
    const message = e instanceof JobError ? e.message : `Unexpected error: ${e.message}`
    if (!(e instanceof JobError)) this.log(e.stack)
    let restored = []
    try {
      if (before && filesWritten) {
        const changes = diffManifests(before, manifest(this.cfg.repoRoot))
        // Keep the failed attempt for inspection, then restore the last good deck.
        await mkdir(this.p('jobs', job.id, 'failed-output'), { recursive: true })
        for (const c of changes) {
          if (c.after) await storeBlobs(this.cfg.repoRoot, this.p('blobs'), { [c.path]: c.after })
        }
        await writeJson(this.p('jobs', job.id, 'failed-output', 'changes.json'), changes)
        await restoreChanges(this.cfg.repoRoot, this.p('blobs'), changes)
        restored = changes.map(c => c.path)
        await this.renderer.run(() => this.renderer.restartSlidev()).catch(() => {})
      }
    }
    catch (re) {
      this.log(`[job ${job.id}] rollback problem: ${re.stack}`)
      job.rollbackError = re.message
    }
    const finish = async () => {
      job.status = 'failed'
      job.phase = 'Failed'
      job.error = message
      job.restoredFiles = restored
      job.finishedAt = new Date().toISOString()
      await this.writeJob(job)
      this.state.currentJob = null
      this.state.lastJob = job.id
      await this.saveState()
      await this.syncWithSource({ reason: 'after-failure', fromJob: true })
    }
    if (locked) await finish()
    else await this.exclusive(finish)
    this.log(`[job ${job.id}] failed: ${message}`)
  }

  async recoverInterruptedJob() {
    const id = this.state.currentJob
    if (!id) return
    const job = await this.readJob(id)
    const before = await readJson(this.p('jobs', id, 'files-before.json'), null)
    await this.failJob(job ?? { id, log: [] }, new JobError('The server restarted while this update was running. Your annotations are kept; press Update again.'), { before, filesWritten: Boolean(before), locked: true })
  }

  // -------------------------------------------------------------------------------------------
  // Undo

  async undo({ confirm = false } = {}) {
    return this.exclusive(async () => {
      if (this.jobRunning) throw new HttpError(409, 'An update is running.')
      const id = this.state.undoStack.at(-1)
      if (!id) throw new HttpError(400, 'Nothing to undo.')
      const job = await this.readJob(id)
      if (!job || job.status !== 'succeeded') throw new HttpError(400, 'The last update cannot be undone.')
      const root = this.cfg.repoRoot
      const conflict = conflicts(root, job.changes ?? [])
      if (conflict.length)
        throw new HttpError(409, `These files were changed after the update, so undo would overwrite newer work: ${conflict.join(', ')}. Revert or commit them manually, then undo again.`, { reason: 'conflict', files: conflict })
      // Work done after the update (new ink, instructions, structural drafts) is archived, not lost.
      const after = await readJson(this.p('jobs', id, 'state-after.json'), null)
      const postWork = []
      for (const sid of this.state.order) {
        if (await this.hasPendingWork(sid)) postWork.push(sid)
      }
      const structuralDraft = after && JSON.stringify(this.state.order) !== JSON.stringify(after.order)
      if ((postWork.length || structuralDraft) && !confirm)
        throw new HttpError(409, `You have ${postWork.length ? `${postWork.length} annotated slide(s)` : 'slide order changes'} since that update. Undo will archive them under the job folder. Undo anyway?`, { reason: 'confirm' })
      const archive = this.p('jobs', id, 'undone-drafts', String(Date.now()))
      await mkdir(archive, { recursive: true })
      await writeJson(join(archive, 'state.json'), this.state)
      for (const sid of this.state.order) {
        const f = this.p('annotations', `${safeId(sid)}.json`)
        if (existsSync(f)) await rename(f, join(archive, `${safeId(sid)}.json`))
      }
      await restoreChanges(root, this.p('blobs'), job.changes ?? [])
      // Restore editor metadata and the annotation round that produced the update.
      const before = await readJson(this.p('jobs', id, 'state-before.json'))
      before.currentJob = null
      before.lastJob = id
      before.undoStack = this.state.undoStack.slice(0, -1)
      before.round = newId('r')
      const annDir = this.p('jobs', id, 'annotations')
      if (existsSync(annDir)) {
        for (const f of readdirSync(annDir)) {
          const a = await readJson(join(annDir, f))
          await writeJson(this.p('annotations', f), { ...a, round: before.round, rev: a.rev + 1 })
        }
      }
      this.state = before
      job.status = 'undone'
      job.undoneAt = new Date().toISOString()
      await this.writeJob(job)
      await this.saveState()
      await this.syncWithSource({ reason: 'undo', fromJob: true })
      this.renderer.run(async () => { await this.renderer.restartSlidev(); await this.renderMissing() }).catch(e => this.log(`[render] ${e.message}`))
      return { ok: true, archivedDrafts: postWork.length }
    })
  }
}

export class JobError extends Error {}

export function hasInk(ann) {
  return Array.isArray(ann?.elements) && ann.elements.some(e => e && !e.isDeleted)
}

function summarizeInk(ann) {
  const els = (ann?.elements ?? []).filter(e => e && !e.isDeleted)
  if (!els.length) return ''
  const counts = {}
  for (const e of els) counts[e.type] = (counts[e.type] ?? 0) + 1
  const texts = els.filter(e => e.type === 'text' && e.text).map(e => `"${String(e.text).slice(0, 80)}"`)
  return `${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ')}${texts.length ? `; typed text: ${texts.slice(0, 10).join(', ')}` : ''}`
}

function summarizeChanges(changes, nAffected, structural) {
  const files = changes.map(c => c.path.replace(/^talks\/[^/]+\//, ''))
  return `${nAffected ? `${nAffected} slide(s) edited by Claude` : 'Structure only'}${structural ? ', order/slides changed' : ''}; files: ${files.slice(0, 6).join(', ')}${files.length > 6 ? ` +${files.length - 6}` : ''}`
}

function publicJob(job) {
  return {
    id: job.id, status: job.status, phase: job.phase, createdAt: job.createdAt, finishedAt: job.finishedAt ?? null,
    error: job.error ?? null, log: (job.log ?? []).slice(-40), summary: job.summaryShort ?? null,
    claudeReport: job.claude?.result ?? null, changes: (job.changes ?? []).map(c => c.path), warnings: job.warnings ?? [],
    restoredFiles: job.restoredFiles ?? [], missing: job.missing ?? [],
  }
}

function safeId(id) {
  if (!/^[\w-]{1,64}$/.test(id)) throw new HttpError(400, 'invalid id')
  return id
}

function decodePng(dataUrl) {
  if (typeof dataUrl !== 'string') return null
  const m = dataUrl.match(/^data:image\/png;base64,([A-Za-z0-9+/=]+)$/)
  return m ? Buffer.from(m[1], 'base64') : null
}

function listNames(dir, ext) {
  try { return readdirSync(dir).filter(f => f.endsWith(ext)).map(f => f.slice(0, -ext.length)) }
  catch { return [] }
}

function relData(cfg, slug) {
  return join(cfg.dataDir, slug).slice(cfg.repoRoot.length + 1)
}

export function inDeckScope(path, slug) {
  return path.startsWith(`talks/${slug}/`) || /^(layouts|components|public|assets|setup|styles)\//.test(path) || path === 'style.css'
}
