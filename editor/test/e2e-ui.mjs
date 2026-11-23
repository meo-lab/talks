// Browser walkthrough of the editor against a running server (npm run editor).
// Usage: node editor/test/e2e-ui.mjs [baseUrl] [outDir]
import { chromium, devices } from 'playwright-chromium'
const base = process.argv[2] ?? 'http://127.0.0.1:3040'
const out = process.argv[3] ?? '.'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || (await import('node:fs')).existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined })
const ctx = await browser.newContext({ ...devices['iPad Pro 11 landscape'] })
const page = await ctx.newPage()
page.on('pageerror', e => console.log('PAGEERROR', e.message))
const api = p => page.evaluate(async p => (await fetch(`/api${p}`)).json(), p)
const ok = (c, m) => { if (!c) { console.log('FAIL', m); process.exitCode = 1 } else console.log('ok  ', m) }
const waitSaved = () => page.waitForFunction(() => document.querySelector('.save-status')?.textContent === 'All changes saved', null, { timeout: 15000 })
const canvasEls = () => page.evaluate(() => window.__slideEditor.api.getSceneElements().filter(e => e.id !== 'slide-background').length)
const ready = id => page.waitForFunction(id => window.__slideEditor?.slideId === id && window.__slideEditor.api.getSceneElements().some(e => e.id === 'slide-background'), id, { timeout: 20000 })

async function draw(dx = 0) {
  const box = await page.locator('.excalidraw canvas.interactive').boundingBox()
  const x0 = box.x + box.width * 0.35 + dx, y0 = box.y + box.height * 0.45
  await page.mouse.move(x0, y0); await page.mouse.down()
  for (let i = 1; i <= 15; i++) await page.mouse.move(x0 + i * 12, y0 + Math.sin(i / 2) * 30)
  await page.mouse.up()
}

await page.goto(base)
await page.waitForSelector('.slide-item')
let st = await api('/state')
const n0 = st.slides.length
const s3 = st.slides[3].id, s4 = st.slides[4].id
await page.locator('.slide-item').nth(3).click()
await ready(s3)
await page.screenshot({ path: `${out}/01-open.png` })
await page.keyboard.press('Escape')
await page.evaluate(() => window.__slideEditor.api.setActiveTool({ type: 'freedraw' }))
await draw()
await waitSaved()
let ann = await api(`/slides/${s3}/annotations`)
ok(ann.rev >= 1 && ann.elements.length === 1, `stroke saved to server (rev ${ann.rev}, ${ann.elements.length} element)`)
ok(!ann.elements.some(e => e.id === 'slide-background'), 'background not stored in annotation layer')

// Background is locked: try to select it by clicking + box-select, and erase across it.
const box = await page.locator('.excalidraw canvas.interactive').boundingBox()
await page.evaluate(() => window.__slideEditor.api.setActiveTool({ type: 'selection' }))
await page.mouse.click(box.x + box.width * 0.2, box.y + box.height * 0.3)
let sel = await page.evaluate(() => Object.keys(window.__slideEditor.api.getAppState().selectedElementIds))
ok(!sel.includes('slide-background'), 'click does not select background')
await page.keyboard.press('Control+a')
sel = await page.evaluate(() => Object.keys(window.__slideEditor.api.getAppState().selectedElementIds))
ok(!sel.includes('slide-background'), `select-all excludes background (${sel.length} selected)`)
await page.keyboard.press('Delete')
await page.waitForTimeout(300)
ok(await page.evaluate(() => window.__slideEditor.api.getSceneElements().some(e => e.id === 'slide-background')), 'background survives delete')
await page.keyboard.press('Control+z')
await waitSaved()
ok(await canvasEls() === 1, 'undo restores stroke')

// Switch slides and come back.
await page.locator('.slide-item').nth(4).click(); await ready(s4)
await page.locator('.slide-item').nth(3).click(); await ready(s3)
ok(await canvasEls() === 1, 'drawing still there after switching slides')

// Local recovery: draw and reload before the debounced save fires.
await page.evaluate(() => window.__slideEditor.api.setActiveTool({ type: 'freedraw' }))
await draw(60)
await page.waitForTimeout(350) // > local copy delay, < server save delay
await page.reload()
await page.waitForSelector('.slide-item')
await ready(s3)
ok(await canvasEls() === 2, 'unsaved stroke recovered after reload')
await waitSaved()
ann = await api(`/slides/${s3}/annotations`)
ok(ann.elements.length === 2, 'recovered stroke reached the server')

// Instruction
await page.fill('#instr', 'Make the title shorter')
await waitSaved()
st = await api('/state')
ok(st.slides[3].instruction === 'Make the title shorter', 'instruction saved')

// Insert blank after slide 3, duplicate slide 3, move duplicate up.
await page.getByRole('button', { name: /Blank after/ }).click()
await page.waitForFunction(n => document.querySelectorAll('.slide-item').length === n, n0 + 1)
st = await api('/state')
ok(st.slides[4].kind === 'new', 'blank slide inserted after current')
await page.locator('.slide-item').nth(3).click(); await ready(s3)
await page.getByRole('button', { name: /Duplicate/ }).click()
await page.waitForFunction(n => document.querySelectorAll('.slide-item').length === n, n0 + 2)
st = await api('/state')
const dup = st.slides[4]
ok(dup.kind === 'duplicate' && dup.hasInk && dup.id !== s3, 'duplicate has new id and copied annotations')
await page.getByRole('button', { name: '↑ Up', exact: true }).click()
await page.waitForTimeout(500)
st = await api('/state')
ok(st.slides[3].id === dup.id && st.slides[4].id === s3, 'move up reorders by id')
// Drag the original slide (now 5th) above the duplicate using the handle.
const handle = page.locator('.slide-item').nth(4).locator('.handle')
await handle.scrollIntoViewIfNeeded()
const hb = await handle.boundingBox()
const target = await page.locator('.slide-item').nth(3).boundingBox()
await page.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); await page.mouse.down()
for (let i = 1; i <= 10; i++) await page.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2 - (hb.y - target.y + 20) * i / 10)
await page.mouse.up()
await page.waitForTimeout(600)
st = await api('/state')
ok(st.slides[3].id === s3 && st.slides[4].id === dup.id, 'drag handle reorders')
await page.screenshot({ path: `${out}/02-after-structure.png` })
// Clean up the drafts made by this walkthrough (through the normal API).
const post = (p, body) => page.evaluate(async ([p, body]) => (await fetch(`/api${p}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body ?? {}) })).json(), [p, body])
const put = (p, body) => page.evaluate(async ([p, body]) => (await fetch(`/api${p}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).json(), [p, body])
await page.goto('about:blank'); await page.goto(base + '/api/state')
st = await api('/state')
for (const s of st.slides.filter(s => s.kind !== 'existing')) await post(`/slides/${s.id}/remove`)
ann = await api(`/slides/${s3}/annotations`)
await put(`/slides/${s3}/annotations`, { baseRev: ann.rev, round: ann.round, elements: [], files: {} })
await put(`/slides/${s3}/instruction`, { text: '' })
st = await api('/state')
ok(st.slides.length === n0 && !st.slides.some(s => s.hasInk || s.instruction), 'cleanup restored the draft state')
await browser.close()
