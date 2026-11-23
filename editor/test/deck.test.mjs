// Slide identity and source preservation during structural edits.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { applyStructure, reconcileIds, scanDeck, stripMarkers } from '../server/deck.mjs'
import { DECK, PART, makeRepo } from './helpers.mjs'

const titles = scan => scan.slides.map(s => s.title)
const existing = scan => scan.slides.map((s, i) => ({ id: `id${i}`, kind: 'existing', slideIndex: i }))
const write = (root, files) => { for (const [f, t] of Object.entries(files)) writeFileSync(join(root, f), t) }

test('scan expands imports, keeps yaml-block and no-frontmatter slides', async () => {
  const root = makeRepo()
  const scan = await scanDeck(root, 'demo')
  assert.deepEqual(titles(scan), ['Demo', 'Alpha', 'Beta', 'Part one', 'Part two', 'Gamma yaml block'])
  assert.equal(scan.slides[3].file, 'talks/demo/part.md')
  assert.equal(scan.width / scan.height, 16 / 9)
})

test('unchanged structure reproduces every file byte for byte', async () => {
  const root = makeRepo()
  const scan = await scanDeck(root, 'demo')
  const out = applyStructure(scan, existing(scan))
  assert.equal(out['talks/demo/slides.md'], DECK)
  assert.equal(out['talks/demo/part.md'], undefined) // imported file untouched
})

test('reorder, insert, duplicate and remove keep each slide source verbatim', async () => {
  const root = makeRepo()
  const scan = await scanDeck(root, 'demo')
  const items = [
    { id: 'c', kind: 'existing', slideIndex: 0 },
    { id: 'g', kind: 'existing', slideIndex: 5 }, // yaml-block slide moved up
    { id: 'n', kind: 'new', frontmatter: { section: 'intro' }, content: '' },
    { id: 'b', kind: 'existing', slideIndex: 2 }, // no-frontmatter slide
    { id: 'd', kind: 'duplicate', slideIndex: 1 },
    { id: 'p1', kind: 'existing', slideIndex: 3 },
    { id: 'p2', kind: 'existing', slideIndex: 4 },
    // Alpha (index 1) removed
  ]
  write(root, applyStructure(scan, items))
  const after = await scanDeck(root, 'demo')
  assert.deepEqual(titles(after), ['Demo', 'Gamma yaml block', '', 'Beta', 'Alpha', 'Part one', 'Part two'])
  const body = t => scan.slides.find(s => s.title === t).bodyText
  for (const t of ['Gamma yaml block', 'Beta', 'Alpha', 'Part one', 'Part two'])
    assert.equal(after.slides.find(s => s.title === t).bodyText, body(t), `${t} source preserved`)
  assert.equal(after.slides[0].bodyText, scan.slides[0].bodyText, 'headmatter preserved')
  assert.equal(after.slides[2].frontmatter.section, 'intro')
  assert.equal(after.slides[4].frontmatter.section, 'intro', 'duplicate keeps frontmatter')
  assert.match(after.slides[4].bodyText, /<MyWidget :n="3" \/>/)
  assert.equal(after.slides[4].notes, 'alpha notes')
  assert.match(after.slides[3].bodyText, /\$\$ E = mc\^2 \$\$\n\n<v-click>reveal<\/v-click>/)
  assert.equal(readFileSync(join(root, 'talks/demo/part.md'), 'utf8'), PART)
})

test('reordering inside an imported file rewrites only that file', async () => {
  const root = makeRepo()
  const scan = await scanDeck(root, 'demo')
  const items = existing(scan)
  ;[items[3], items[4]] = [items[4], items[3]]
  const out = applyStructure(scan, items)
  assert.equal(out['talks/demo/slides.md'], DECK)
  write(root, out)
  const after = await scanDeck(root, 'demo')
  assert.deepEqual(titles(after).slice(3, 5), ['Part two', 'Part one'])
  assert.equal(after.slides[3].frontmatter.layout, 'end')
})

test('splitting an import group or moving the cover is refused', async () => {
  const root = makeRepo()
  const scan = await scanDeck(root, 'demo')
  const items = existing(scan)
  const split = [items[0], items[3], items[1], items[4], items[2], items[5]]
  assert.throws(() => applyStructure(scan, split), /must stay together/)
  assert.throws(() => applyStructure(scan, [items[1], items[0], ...items.slice(2)]), /must stay first/)
})

test('temporary id markers survive a round trip and strip back to the original bytes', async () => {
  const root = makeRepo()
  const scan = await scanDeck(root, 'demo')
  write(root, applyStructure(scan, existing(scan), { markers: true }))
  const marked = await scanDeck(root, 'demo')
  assert.deepEqual(marked.slides.map(s => s.markerId), ['id0', 'id1', 'id2', 'id3', 'id4', null]) // yaml-block slide is tracked by content
  assert.equal(marked.slides[1].frontmatter.section, 'intro')
  const { files, ids } = stripMarkers(marked)
  write(root, files)
  assert.deepEqual(ids.slice(0, 5), ['id0', 'id1', 'id2', 'id3', 'id4'])
  assert.equal(readFileSync(join(root, 'talks/demo/slides.md'), 'utf8'), DECK)
  assert.equal(readFileSync(join(root, 'talks/demo/part.md'), 'utf8'), PART)
})

test('ids are never array indices: they follow content through reorder, edit and insert', async () => {
  const root = makeRepo()
  const scan = await scanDeck(root, 'demo')
  const prev = scan.slides.map((s, i) => ({ id: `s${i}`, fingerprint: s.fingerprint, title: s.title, file: s.file }))
  // External edit: Beta moved before Alpha, Alpha's text edited, a new slide inserted at the end.
  const text = `---
title: Demo
defaults:
  layout: content
layout: cover
---

# Cover

---

# Beta

$$ E = mc^2 $$

<v-click>reveal</v-click>

---
section: intro
---

# Alpha

Edited text with a <MyWidget :n="3" /> component.

<!-- alpha notes -->
---
src: ./part.md
---

---

\`\`\`yaml
layout: center
\`\`\`

# Gamma yaml block

---

# Delta new
`
  writeFileSync(join(root, 'talks/demo/slides.md'), text)
  const after = await scanDeck(root, 'demo')
  const ids = reconcileIds(prev, after.slides)
  const byTitle = Object.fromEntries(after.slides.map((s, i) => [s.title, ids[i]]))
  assert.equal(byTitle.Alpha, 's1')
  assert.equal(byTitle.Beta, 's2')
  assert.equal(byTitle['Part two'], 's4')
  assert.match(byTitle['Delta new'], /^s_[0-9a-f]{10}$/)
  assert.equal(new Set(ids).size, ids.length)
})

test('a retitled slide keeps its id when it stays in place', async () => {
  const root = makeRepo()
  const scan = await scanDeck(root, 'demo')
  const prev = scan.slides.map((s, i) => ({ id: `s${i}`, fingerprint: s.fingerprint, title: s.title, file: s.file }))
  writeFileSync(join(root, 'talks/demo/slides.md'), DECK.replace('# Alpha', '# Alpha renamed'))
  const ids = reconcileIds(prev, (await scanDeck(root, 'demo')).slides)
  assert.deepEqual(ids.slice(0, 6), ['s0', 's1', 's2', 's3', 's4', 's5'])
})
