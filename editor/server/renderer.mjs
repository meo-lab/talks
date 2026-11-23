// Renders slide backgrounds with the project's own Slidev installation.
// Capture mirrors `slidev export` (per-slide `/<no>?print=true`, same waits), against a dev server.
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { sleep, writeAtomic } from './util.mjs'

export class Renderer {
  constructor(cfg, slug, log = console.log) {
    this.cfg = cfg
    this.slug = slug
    this.log = log
    this.proc = null
    this.baseUrl = cfg.slidevUrl ? cfg.slidevUrl.replace(/\/$/, '') : `http://127.0.0.1:${cfg.slidevRenderPort}`
    this.queue = Promise.resolve()
    this.browser = null
    this.status = { active: false, done: 0, total: 0, label: '' }
  }

  // Serialize all rendering work.
  run(fn) {
    const p = this.queue.then(fn, fn)
    this.queue = p.catch(() => {})
    return p
  }

  get managed() { return !this.cfg.slidevUrl }

  async startSlidev({ entry = `talks/${this.slug}/slides.md`, port = this.cfg.slidevRenderPort } = {}) {
    const bin = join(this.cfg.repoRoot, 'node_modules/@slidev/cli/bin/slidev.mjs')
    const proc = spawn(process.execPath, [bin, entry, '--port', String(port), '--bind', '127.0.0.1'], {
      cwd: this.cfg.repoRoot,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, BROWSER: 'none' },
    })
    let output = ''
    proc.stdout.on('data', d => { output = (output + d).slice(-4000) })
    proc.stderr.on('data', d => { output = (output + d).slice(-4000) })
    const url = `http://127.0.0.1:${port}`
    const deadline = Date.now() + 90_000
    while (Date.now() < deadline) {
      if (proc.exitCode !== null) throw new Error(`Slidev exited (${proc.exitCode}): ${output.slice(-800)}`)
      try {
        const r = await fetch(url)
        if (r.ok) return { proc, url }
      }
      catch {}
      await sleep(400)
    }
    proc.kill()
    throw new Error(`Slidev did not start on ${url}: ${output.slice(-800)}`)
  }

  async ensureSlidev() {
    if (!this.managed) {
      const r = await fetch(this.baseUrl).catch(e => ({ ok: false, statusText: e.message }))
      if (!r.ok) throw new Error(`Configured SLIDEV_URL ${this.baseUrl} is not reachable (${r.statusText}).`)
      return
    }
    if (this.proc && this.proc.exitCode === null) return
    this.log(`[render] starting Slidev dev server on ${this.baseUrl}`)
    const { proc } = await this.startSlidev()
    this.proc = proc
  }

  async restartSlidev() {
    if (!this.managed) { await sleep(1500); return } // external server: give HMR time to settle
    await this.stopSlidev()
    await this.ensureSlidev()
  }

  async stopSlidev() {
    if (this.proc) {
      const p = this.proc
      this.proc = null
      p.kill('SIGTERM')
      await Promise.race([new Promise(r => p.once('exit', r)), sleep(3000)])
    }
  }

  async getBrowser() {
    if (this.browser?.isConnected()) return this.browser
    const { chromium } = await import('playwright-chromium')
    this.browser = await chromium.launch({ executablePath: this.cfg.chromiumPath })
    return this.browser
  }

  async close() {
    await this.stopSlidev()
    await this.browser?.close().catch(() => {})
  }

  /**
   * Render jobs: [{ key, page|null, hidden, title, bodyText, out: absPathPng, thumb: absPathJpg }]
   * Returns { errors: [{ key, message }], warnings: [...] }.
   */
  async render(jobs, { width, height, wait = 0, baseUrl = this.baseUrl, label = 'Rendering' } = {}) {
    const errors = []
    const warnings = []
    if (!jobs.length) return { errors, warnings }
    this.status = { active: true, done: 0, total: jobs.length, label }
    const browser = await this.getBrowser()
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 })
    const page = await ctx.newPage()
    const helper = await ctx.newPage()
    try {
      for (const job of jobs) {
        try {
          let png
          if (job.page == null) {
            png = await placeholder(page, job, width, height)
          }
          else {
            const pageErrors = []
            const onErr = e => pageErrors.push(e.message)
            page.on('pageerror', onErr)
            try {
              png = await this.capture(page, baseUrl, job.page, wait)
            }
            finally { page.off('pageerror', onErr) }
            if (pageErrors.length) warnings.push({ key: job.key, message: pageErrors.slice(0, 3).join('; ') })
          }
          await mkdir(join(job.out, '..'), { recursive: true })
          await writeAtomic(job.out, png)
          await writeAtomic(job.thumb, await thumbnail(helper, png, this.cfg.thumbWidth))
        }
        catch (e) {
          errors.push({ key: job.key, page: job.page, message: e.message.split('\n')[0] })
        }
        this.status.done++
      }
    }
    finally {
      await ctx.close().catch(() => {})
      this.status = { active: false, done: 0, total: 0, label: '' }
    }
    return { errors, warnings }
  }

  async capture(page, baseUrl, no, wait) {
    const timeout = this.cfg.renderTimeoutMs
    await page.goto(`${baseUrl}/${no}?print=true`, { waitUntil: 'load', timeout })
    await page.waitForLoadState('networkidle', { timeout: Math.min(timeout, 10_000) }).catch(() => {})
    await page.emulateMedia({ colorScheme: 'light', media: 'screen' })
    const overlay = await page.locator('vite-error-overlay').count()
    if (overlay) {
      const msg = await page.locator('vite-error-overlay').evaluate(el => el.shadowRoot?.querySelector('.message')?.textContent ?? 'Vite error overlay').catch(() => 'Vite error overlay')
      throw new Error(`Slidev compile error: ${msg.slice(0, 400)}`)
    }
    const slide = page.locator(`[data-slidev-no="${no}"]`)
    await slide.waitFor({ timeout })
    for (const el of await slide.locator('.slidev-slide-loading').all())
      await el.waitFor({ state: 'detached', timeout }).catch(() => {})
    for (const el of await slide.locator('[data-waitfor]').all()) {
      const sel = await el.getAttribute('data-waitfor')
      if (sel) await el.locator(sel).waitFor({ state: 'visible', timeout: 5000 }).catch(() => {})
    }
    await slide.evaluate(async (root) => {
      await document.fonts.ready
      const imgs = [...root.querySelectorAll('img')]
      await Promise.all(imgs.map(img => img.complete ? null : new Promise(r => { img.onload = img.onerror = r; setTimeout(r, 8000) })))
      const vids = [...root.querySelectorAll('video')]
      await Promise.all(vids.map(v => v.readyState >= 2 ? null : new Promise(r => { v.onloadeddata = v.onerror = r; setTimeout(r, 4000) })))
    })
    if (await slide.locator('#mermaid-rendering-container').count())
      await page.waitForTimeout(500)
    if (wait) await page.waitForTimeout(wait)
    return await page.screenshot({ type: 'png' })
  }

  // Render blank-slide templates with a temporary deck that reuses the real headmatter.
  async renderTemplates(scan, templates, dirs) {
    if (!templates.length) return { errors: [] }
    const tmpName = '.slide-editor-templates.md'
    const tmpAbs = join(this.cfg.repoRoot, 'talks', this.slug, tmpName)
    const head = scan.fileChunks[scan.entryFile].chunks[0].body.join('\n')
    const parts = [head]
    for (const t of templates) parts.push(t.chunkText)
    await writeFile(tmpAbs, `${parts.join('\n')}\n`)
    const port = this.cfg.slidevTemplatePort
    let server
    try {
      server = await this.startSlidev({ entry: `talks/${this.slug}/${tmpName}`, port })
      const jobs = templates.map((t, i) => ({ key: t.key, page: i + 2, out: join(dirs, `${t.key}.png`), thumb: join(dirs, `${t.key}.jpg`) }))
      return await this.render(jobs, { width: scan.width, height: scan.height, baseUrl: server.url, label: 'Rendering slide template' })
    }
    finally {
      server?.proc.kill('SIGTERM')
      await rm(tmpAbs, { force: true })
    }
  }
}

async function placeholder(page, job, width, height) {
  const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])
  await page.setContent(`<!doctype html><html><body style="margin:0;width:${width}px;height:${height}px;font-family:Arial,sans-serif;background:#f4f4f2;color:#444;box-sizing:border-box;padding:48px;border:6px dashed #bbb">
    <div style="font-size:22px;color:#888;margin-bottom:16px">${esc(job.placeholderLabel ?? 'Hidden slide (hide: true) — Slidev does not render it')}</div>
    <div style="font-size:40px;font-weight:bold;color:#00457c;margin-bottom:24px">${esc(job.title || '(untitled)')}</div>
    <pre style="font-size:18px;white-space:pre-wrap;overflow:hidden;max-height:${height - 240}px">${esc((job.bodyText ?? '').slice(0, 2500))}</pre>
  </body></html>`)
  return await page.screenshot({ type: 'png' })
}

async function thumbnail(page, png, width) {
  const b64 = png.toString('base64')
  const dataUrl = await page.evaluate(async ({ b64, width }) => {
    const img = new Image()
    img.src = `data:image/png;base64,${b64}`
    await img.decode()
    const c = document.createElement('canvas')
    c.width = width
    c.height = Math.round(width * img.height / img.width)
    const g = c.getContext('2d')
    g.imageSmoothingQuality = 'high'
    g.drawImage(img, 0, 0, c.width, c.height)
    return c.toDataURL('image/jpeg', 0.85)
  }, { b64, width })
  return Buffer.from(dataUrl.split(',')[1], 'base64')
}

export function renderExists(dir, key) {
  return existsSync(join(dir, `${key}.png`)) && existsSync(join(dir, `${key}.jpg`))
}
