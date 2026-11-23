#!/usr/bin/env node
// Render slides of the deck being edited, so Claude can inspect its work during an update job.
//   node editor/scripts/render-slides.mjs --job <jobId> --id <slideId> [--id <slideId> ...]
//   node editor/scripts/render-slides.mjs --job <jobId> --page <n>
// Prints the PNG paths. Uses the editor's Slidev dev server (SLIDE_EDITOR_SLIDEV_URL).
import { join } from 'node:path'
import { mkdirSync } from 'node:fs'
import { loadConfig } from '../server/config.mjs'
import { scanDeck } from '../server/deck.mjs'
import { Renderer } from '../server/renderer.mjs'

const args = process.argv.slice(2)
const opts = { ids: [], pages: [] }
for (let i = 0; i < args.length; i++) {
  const a = args[i]
  const v = args[i + 1]
  if (a === '--job' && /^j_[\w-]+$/.test(v ?? '')) { opts.job = v; i++ }
  else if (a === '--id' && /^[\w-]{1,64}$/.test(v ?? '')) { opts.ids.push(v); i++ }
  else if (a === '--page' && /^\d{1,4}$/.test(v ?? '')) { opts.pages.push(Number(v)); i++ }
  else { console.error(`Unknown or invalid argument: ${a}`); process.exit(2) }
}
const cfg = loadConfig()
const slug = process.env.SLIDE_EDITOR_SLUG
const dataDir = process.env.SLIDE_EDITOR_DATA_DIR
if (!slug || !dataDir || !opts.job) {
  console.error('Run this inside an editor update job (needs --job and the SLIDE_EDITOR_* environment).')
  process.exit(2)
}
const scan = await scanDeck(cfg.repoRoot, slug, { renderWidth: cfg.renderWidth })
const targets = []
for (const id of opts.ids) {
  const s = scan.slides.find(x => x.markerId === id)
  if (!s) { console.error(`No slide with editorId ${id}`); continue }
  targets.push({ label: id, s })
}
for (const p of opts.pages) {
  const s = scan.slides.find(x => x.page === p)
  if (s) targets.push({ label: `page${p}`, s })
}
if (!targets.length) { console.error('Nothing to render.'); process.exit(1) }
const outDir = join(dataDir, 'jobs', opts.job, 'claude-renders')
mkdirSync(outDir, { recursive: true })
const renderer = new Renderer({ ...cfg, slidevUrl: process.env.SLIDE_EDITOR_SLIDEV_URL || cfg.slidevUrl || `http://127.0.0.1:${cfg.slidevRenderPort}` }, slug, () => {})
// Give the dev server a moment to pick up file edits (HMR).
await new Promise(r => setTimeout(r, 1200))
const stamp = Date.now().toString(36)
const jobs = targets.map(t => ({
  key: t.label, page: t.s.page, title: t.s.title, bodyText: t.s.bodyText,
  out: join(outDir, `${t.label}-${stamp}.png`), thumb: join(outDir, `${t.label}-${stamp}.thumb.jpg`),
}))
const res = await renderer.render(jobs, { width: scan.width, height: scan.height, wait: 500 })
await renderer.close()
for (const j of jobs) {
  const err = res.errors.find(e => e.key === j.key)
  console.log(err ? `${j.key}: ERROR ${err.message}` : `${j.key}: ${j.out}${j.page == null ? ' (hidden slide placeholder)' : ''}`)
}
for (const w of res.warnings) console.log(`${w.key}: page warning: ${w.message}`)
process.exit(res.errors.length ? 1 : 0)
