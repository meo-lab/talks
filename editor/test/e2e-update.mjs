// End-to-end "Update Slidev" through the UI with real Claude (needs a logged-in `claude`).
// Usage: node editor/test/e2e-update.mjs [baseUrl] [outDir]
import { chromium, devices } from 'playwright-chromium'
import { existsSync, readFileSync } from 'node:fs'
const base = process.argv[2] ?? 'http://127.0.0.1:3040'
const out = process.argv[3] ?? '.'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined) })
const page = await (await browser.newContext({ ...devices['iPad Pro 11 landscape'] })).newPage()
const api = p => page.evaluate(async p => (await fetch(`/api${p}`)).json(), p)
const ok = (c, m) => { if (!c) { console.log('FAIL', m); process.exitCode = 1 } else console.log('ok  ', m) }
const waitSaved = () => page.waitForFunction(() => document.querySelector('.save-status')?.textContent === 'All changes saved', null, { timeout: 15000 })
const ready = id => page.waitForFunction(id => window.__slideEditor?.slideId === id && window.__slideEditor.api.getSceneElements().some(e => e.id === 'slide-background'), id, { timeout: 30000 })

await page.goto(base)
await page.waitForSelector('.slide-item')
let st = await api('/state')
const idx = st.slides.findIndex(s => s.title === 'Google Earth Engine Timelapse')
const target = st.slides[idx]
const deckFile = 'talks/20261202_DiesAcademicus/slides.md'
const before = readFileSync(deckFile, 'utf8')
await page.locator('.slide-item').nth(idx).scrollIntoViewIfNeeded()
await page.locator('.slide-item').nth(idx).click()
await ready(target.id)
// Circle the heading with the pen.
await page.evaluate(() => window.__slideEditor.api.setActiveTool({ type: 'freedraw' }))
const box = await page.locator('.excalidraw canvas.interactive').boundingBox()
const cx = box.x + box.width * 0.42, cy = box.y + box.height * 0.27
await page.mouse.move(cx + 260, cy); await page.mouse.down()
for (let a = 0; a <= 64; a++) await page.mouse.move(cx + 260 * Math.cos(a / 10), cy + 45 * Math.sin(a / 10))
await page.mouse.up()
await page.fill('#instr', 'Change the circled heading to exactly: Earth Engine Timelapse')
await waitSaved()
// New blank slide after it, with an instruction.
await page.getByRole('button', { name: /Blank after/ }).click()
await page.waitForFunction(n => document.querySelectorAll('.slide-item').length === n, st.slides.length + 1)
st = await api('/state')
const newSlide = st.slides[idx + 1]
ok(newSlide.kind === 'new', 'new slide drafted')
await page.fill('#instr', 'Make this a short transition slide: heading "Why does this matter?" and nothing else.')
await waitSaved()
await page.waitForFunction(() => document.querySelector('.slide-item.current img'), null, { timeout: 60000 }) // template background
await page.screenshot({ path: `${out}/10-before-update.png` })

await page.getByRole('button', { name: 'Update Slidev' }).click()
await page.waitForFunction(() => document.querySelector('.job-panel'), null, { timeout: 60000 })
ok(await page.locator('.excalidraw .App-toolbar').count() === 0 || await page.evaluate(() => window.__slideEditor.api.getAppState().viewModeEnabled), 'editing paused during job')
await page.screenshot({ path: `${out}/11-running.png` })
const t0 = Date.now()
let job
while (Date.now() - t0 < 20 * 60_000) {
  st = await api('/state')
  job = st.job
  if (job && job.status !== 'running') break
  await page.waitForTimeout(3000)
}
console.log('job', job.status, job.phase, job.error ?? '', `${Math.round((Date.now() - t0) / 1000)}s`)
console.log('claude report:', (job.claudeReport ?? '').slice(0, 800))
ok(job.status === 'succeeded', 'update job succeeded')
const after = readFileSync(deckFile, 'utf8')
ok(/^# Earth Engine Timelapse$/m.test(after), 'heading changed in Markdown')
ok(/Why does this matter\?/.test(after), 'new slide implemented')
ok(!/editorId:/.test(after), 'temporary id markers removed')
const ids = st.slides.map(s => s.id)
ok(ids.includes(target.id) && ids.includes(newSlide.id) && ids.indexOf(newSlide.id) === ids.indexOf(target.id) + 1, 'stable ids kept, new slide in place')
ok(st.slides.every(s => !s.hasInk && !s.instruction), 'processed ink and instructions archived')
ok(st.slides.find(s => s.id === newSlide.id).kind === 'existing', 'new slide is now a real slide')
ok(st.slides.find(s => s.id === target.id).imageKey !== target.imageKey, 'updated background published')
ok(st.canUndo, 'undo available')
await page.reload(); await page.waitForSelector('.slide-item')
await page.locator('.slide-item').nth(idx).click(); await ready(target.id)
await page.waitForTimeout(800)
await page.screenshot({ path: `${out}/12-after-update.png` })
ok(before !== after, 'source changed')
await browser.close()
