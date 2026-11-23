// HTTP backend for the iPad slide editor.
import express from 'express'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import os from 'node:os'
import { timingSafeEqual } from 'node:crypto'
import { loadConfig } from './config.mjs'
import { Editor } from './editor.mjs'
import { HttpError } from './util.mjs'

export async function createServer(cfg, slug, { editor } = {}) {
  editor ??= new Editor(cfg, slug)
  await editor.init()
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', false)

  // DNS-rebinding protection: only answer for known host names / IP literals.
  const okHosts = new Set(['localhost', '127.0.0.1', '[::1]', cfg.hostname.toLowerCase(), `${cfg.hostname.toLowerCase()}.local`, ...cfg.allowedHosts])
  app.use((req, res, next) => {
    const host = String(req.headers.host ?? '').toLowerCase().replace(/:\d+$/, '')
    if (okHosts.has(host) || /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || /^\[[0-9a-f:]+\]$/.test(host)) return next()
    res.status(421).send(`Host "${host}" is not allowed. Add it to EDITOR_ALLOWED_HOSTS.`)
  })

  // Optional token auth (set EDITOR_TOKEN). Open /?token=... once; a cookie keeps you signed in.
  if (cfg.token) {
    const good = Buffer.from(cfg.token)
    const check = v => typeof v === 'string' && v.length === cfg.token.length && timingSafeEqual(Buffer.from(v), good)
    app.use((req, res, next) => {
      if (req.path === '/' && check(req.query.token)) {
        res.setHeader('Set-Cookie', `se_token=${encodeURIComponent(cfg.token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=31536000`)
        return res.redirect('/')
      }
      const cookie = /(?:^|;\s*)se_token=([^;]+)/.exec(req.headers.cookie ?? '')?.[1]
      const bearer = /^Bearer (.+)$/.exec(req.headers.authorization ?? '')?.[1]
      if (check(cookie ? decodeURIComponent(cookie) : undefined) || check(bearer)) return next()
      if (req.path.startsWith('/api/')) return res.status(401).json({ error: 'Not signed in. Open the editor URL with ?token=…' })
      res.status(401).send('<p style="font:20px sans-serif;padding:40px">Open this page with <code>?token=YOUR_EDITOR_TOKEN</code> once to sign in.</p>')
    })
  }

  // Same-origin only for state-changing requests.
  app.use((req, res, next) => {
    if (req.method === 'GET' || req.method === 'HEAD') return next()
    const origin = req.headers.origin
    if (origin && new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'Cross-origin request refused' })
    next()
  })

  app.use(express.json({ limit: '80mb' }))
  const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res)).then(v => { if (!res.headersSent) res.json(v ?? { ok: true }) }).catch(next)

  app.get('/api/state', wrap(() => editor.publicState()))
  app.get('/api/jobs', wrap(() => editor.listJobs()))
  app.get('/api/slides/:id/annotations', wrap(req => editor.getAnnotations(req.params.id)))
  app.put('/api/slides/:id/annotations', wrap(req => editor.saveAnnotations(req.params.id, req.body)))
  app.put('/api/slides/:id/instruction', wrap(req => editor.setInstruction(req.params.id, req.body?.text)))
  app.post('/api/slides/:id/insert-after', wrap(req => editor.addBlank(req.params.id)))
  app.post('/api/slides/:id/duplicate', wrap(req => editor.duplicate(req.params.id)))
  app.post('/api/slides/:id/remove', wrap(req => editor.setRemoved(req.params.id, req.body?.removed !== false)))
  app.post('/api/slides/:id/keep-annotations', wrap(req => editor.acknowledgeStale(req.params.id)))
  app.post('/api/order', wrap(req => editor.reorder(req.body?.order)))
  app.post('/api/update', wrap(req => editor.startUpdate({ images: req.body?.images ?? {}, revs: req.body?.revs ?? {} })))
  app.post('/api/undo', wrap(req => editor.undo({ confirm: req.body?.confirm === true })))
  app.post('/api/rerender', wrap(async () => { await editor.checkExternalChanges(); editor.scheduleRenders(); return { ok: true } }))

  const imgOpts = { immutable: true, maxAge: '365d', fallthrough: false }
  app.use('/api/renders', express.static(join(editor.dir, 'renders'), imgOpts))
  app.use('/api/templates', express.static(join(editor.dir, 'templates'), imgOpts))

  const dist = join(cfg.repoRoot, 'editor/client/dist')
  if (existsSync(dist)) {
    app.use(express.static(dist, { index: 'index.html', setHeaders: (res, p) => { if (p.endsWith('index.html')) res.setHeader('Cache-Control', 'no-cache') } }))
  }
  else {
    app.get('/', (req, res) => res.status(503).send('Client not built. Run `npm run editor` (it builds the client first).'))
  }

  app.use((err, req, res, next) => {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message, ...err.details })
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Upload too large' })
    if (err.status === 404) return res.status(404).json({ error: 'Not found' })
    console.error(err)
    res.status(500).json({ error: err.message })
  })

  const timer = setInterval(() => editor.checkExternalChanges().catch(e => console.error('[sync]', e.message)), 5000)
  timer.unref()
  return { app, editor, stop: async () => { clearInterval(timer); await editor.renderer.close() } }
}

export function lanUrls(cfg) {
  const urls = []
  if (cfg.host === '0.0.0.0' || cfg.host === '::') {
    urls.push(`http://${cfg.hostname.replace(/\.local$/, '')}.local:${cfg.port}/`)
    for (const list of Object.values(os.networkInterfaces()))
      for (const a of list ?? []) if (a.family === 'IPv4' && !a.internal) urls.push(`http://${a.address}:${cfg.port}/`)
  }
  else {
    urls.push(`http://${cfg.host}:${cfg.port}/`)
  }
  return urls
}

export async function main(slug) {
  const cfg = loadConfig()
  const { app, stop } = await createServer(cfg, slug)
  const server = app.listen(cfg.port, cfg.host, () => {
    const urls = lanUrls(cfg)
    console.log(`\n  Slide editor for talks/${slug}`)
    console.log(`  Open on the iPad:  ${urls[0]}${cfg.token ? '?token=<EDITOR_TOKEN>' : ''}`)
    for (const u of urls.slice(1)) console.log(`                     ${u}`)
    console.log(`  Data:              ${cfg.dataDir}/${slug}`)
    if (!cfg.token) console.log('  Auth:              none (trusted LAN). Set EDITOR_TOKEN when reachable from elsewhere.\n')
  })
  const shutdown = async () => { server.close(); await stop(); process.exit(0) }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}
