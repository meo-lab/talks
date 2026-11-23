// Undo the last update through the UI. Usage: node editor/test/e2e-undo.mjs [baseUrl]
import { chromium, devices } from 'playwright-chromium'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const base = process.argv[2] ?? 'http://127.0.0.1:3040'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined) })
const page = await (await browser.newContext({ ...devices['iPad Pro 11 landscape'] })).newPage()
const api = p => page.evaluate(async p => (await fetch(`/api${p}`)).json(), p)
const ok = (c, m) => { if (!c) { console.log('FAIL', m); process.exitCode = 1 } else console.log('ok  ', m) }
const deckFile = 'talks/20261202_DiesAcademicus/slides.md'
page.on('dialog', d => d.accept())
await page.goto(base); await page.waitForSelector('.slide-item')
const st0 = await api('/state')
ok(st0.canUndo, 'undo offered')
const updated = readFileSync(deckFile, 'utf8')

// 1. A manual edit after the update must block undo (no silent overwrite).
writeFileSync(deckFile, updated.replace('# Why does this matter?', '# Why does this matter? (edited by hand)'))
await page.getByRole('button', { name: /Undo update/ }).click()
await page.waitForSelector('.toast.error', { timeout: 10000 })
ok(/changed after the update/.test(await page.locator('.toast.error').textContent()), 'undo refused while a later manual edit exists')
ok(readFileSync(deckFile, 'utf8').includes('(edited by hand)'), 'manual edit untouched')
writeFileSync(deckFile, updated)

// 2. Undo for real.
await page.waitForTimeout(6000) // let the external-change poll settle
await page.getByRole('button', { name: /Undo update/ }).click()
await page.waitForFunction(() => document.querySelector('.toast')?.textContent.includes('undone'), null, { timeout: 30000 })
const st = await api('/state')
const head = execFileSync('git', ['show', `HEAD:${deckFile}`], { encoding: 'utf8' })
ok(readFileSync(deckFile, 'utf8') === head, 'deck file byte-identical to the pre-update version')
const t = st.slides.find(s => s.title === 'Google Earth Engine Timelapse')
ok(t && t.hasInk && /Earth Engine Timelapse/.test(t.instruction), 'annotations and instruction of the round restored')
const n = st.slides[st.slides.indexOf(t) + 1]
ok(n.kind === 'new' && /Why does this matter/.test(n.instruction), 'new slide back as a draft with its instruction')
ok(st.slides.length === st0.slides.length, 'same slide count, ids preserved')
ok(st.slides.map(s => s.id).join() === st0.slides.map(s => s.id).join(), 'slide order/ids identical')
ok(!st.canUndo, 'nothing left to undo')
await browser.close()
