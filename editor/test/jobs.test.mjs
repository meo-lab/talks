// Update jobs: failure recovery, scope enforcement, success + archive, undo, restart recovery.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DECK, PART, PNG, makeEditor, makeRepo, stroke, waitJob } from './helpers.mjs'
import { Editor } from '../server/editor.mjs'
import { FakeRenderer } from './helpers.mjs'

const deck = root => readFileSync(join(root, 'talks/demo/slides.md'), 'utf8')

async function drawAndInstruct(ed, title = 'Beta') {
  const id = ed.state.order.find(i => ed.state.slides[i].title === title)
  const a = await ed.getAnnotations(id)
  await ed.saveAnnotations(id, { baseRev: a.rev, round: a.round, elements: [stroke()], files: {} })
  await ed.setInstruction(id, 'Add "(edited)" to the heading')
  return id
}

async function submit(ed) {
  const images = {}
  const revs = {}
  for (const id of ed.state.order) {
    const a = await ed.readAnnotations(id)
    revs[id] = a.rev
    if (a.elements.length) images[id] = { rev: a.rev, composite: PNG, annotations: PNG }
  }
  await ed.startUpdate({ images, revs })
  return waitJob(ed)
}

test('opening the editor never writes the deck', async () => {
  const root = makeRepo()
  await makeEditor(root)
  assert.equal(deck(root), DECK)
})

test('failed Claude run restores files and keeps the drafted work', async () => {
  const root = makeRepo()
  const ed = await makeEditor(root)
  const id = await drawAndInstruct(ed)
  const blank = (await ed.addBlank(id)).id
  const orderBefore = [...ed.state.order]
  process.env.FAKE_CLAUDE_MODE = 'fail'
  const job = await submit(ed)
  assert.equal(job.status, 'failed')
  assert.match(job.error, /Simulated failure|failed/)
  assert.equal(deck(root), DECK, 'deck restored (structure + Claude edits rolled back)')
  assert.equal(existsSync(join(root, 'components/Broken.vue')), false, 'created file removed')
  assert.ok(job.restoredFiles.includes('talks/demo/slides.md'))
  assert.deepEqual(ed.state.order, orderBefore, 'draft order kept')
  assert.equal(ed.state.slides[blank].kind, 'new', 'draft slide kept')
  assert.equal((await ed.readAnnotations(id)).elements.length, 1, 'ink kept')
  assert.equal(ed.state.slides[id].instruction, 'Add "(edited)" to the heading', 'instruction kept')
  assert.equal(ed.state.currentJob, null)
  assert.ok(existsSync(join(ed.dir, 'jobs', job.id, 'failed-output/changes.json')), 'failed attempt kept for inspection')
  // Editing works again and a retry succeeds.
  process.env.FAKE_CLAUDE_MODE = 'ok'
  const retry = await submit(ed)
  assert.equal(retry.status, 'succeeded', retry.error)
  assert.match(deck(root), /# Beta \(edited\)/)
})

test('changes outside the deck scope fail the job and are rolled back', async () => {
  const root = makeRepo()
  const ed = await makeEditor(root)
  await drawAndInstruct(ed)
  process.env.FAKE_CLAUDE_MODE = 'outside'
  const job = await submit(ed)
  assert.equal(job.status, 'failed')
  assert.match(job.error, /outside the deck scope: package.json/)
  assert.equal(readFileSync(join(root, 'package.json'), 'utf8'), '{"name":"fixture"}\n')
  assert.equal(deck(root), DECK)
})

test('success archives the round; undo restores files, order, ink and backgrounds together', async () => {
  const root = makeRepo()
  const ed = await makeEditor(root)
  const id = await drawAndInstruct(ed)
  const dup = (await ed.duplicate(ed.state.order[1])).id
  const before = structuredClone(ed.state)
  process.env.FAKE_CLAUDE_MODE = 'ok'
  const job = await submit(ed)
  assert.equal(job.status, 'succeeded', job.error)
  const updated = deck(root)
  assert.match(updated, /# Beta \(edited\)/)
  assert.equal(updated.match(/# Alpha/g).length, 2, 'duplicate applied')
  assert.doesNotMatch(updated, /editorId/)
  assert.ok(ed.state.order.includes(id) && ed.state.order.includes(dup), 'stable ids kept')
  assert.equal(ed.state.slides[dup].kind, 'existing')
  assert.equal((await ed.readAnnotations(id)).elements.length, 0, 'fresh drawing layer')
  assert.ok(existsSync(join(ed.dir, 'jobs', job.id, 'processed', `${id}.json`)), 'processed ink archived')
  assert.notEqual(ed.state.round, before.round)
  assert.ok(existsSync(join(ed.dir, 'jobs', job.id, 'inputs', id, 'composite.png')))
  assert.match(readFileSync(join(ed.dir, 'jobs', job.id, 'inputs', 'BRIEF.md'), 'utf8'), /Interpret the handwritten additions/)

  // Draw on the updated slide, then undo: needs confirmation, and archives the newer ink.
  const a = await ed.getAnnotations(id)
  await ed.saveAnnotations(id, { baseRev: a.rev, round: a.round, elements: [stroke('later')], files: {} })
  await assert.rejects(ed.undo(), /Undo anyway/)
  await ed.undo({ confirm: true })
  assert.equal(deck(root), DECK)
  assert.deepEqual(ed.state.order, before.order)
  assert.equal(ed.state.slides[dup].kind, 'duplicate')
  assert.equal(ed.state.slides[id].renderKey, before.slides[id].renderKey, 'background reference restored')
  assert.equal((await ed.readAnnotations(id)).elements[0].id, 'ink1', 'submitted ink back for retry')
  assert.equal(ed.state.slides[id].instruction, 'Add "(edited)" to the heading')
})

test('undo refuses to overwrite files edited after the update', async () => {
  const root = makeRepo()
  const ed = await makeEditor(root)
  await drawAndInstruct(ed)
  process.env.FAKE_CLAUDE_MODE = 'ok'
  assert.equal((await submit(ed)).status, 'succeeded')
  writeFileSync(join(root, 'talks/demo/slides.md'), `${deck(root)}\n<!-- my manual edit -->\n`)
  await assert.rejects(ed.undo({ confirm: true }), /changed after the update/)
  assert.match(deck(root), /my manual edit/)
})

test('annotations drawn on an outdated background block the update until acknowledged', async () => {
  const root = makeRepo()
  const ed = await makeEditor(root)
  const id = await drawAndInstruct(ed)
  writeFileSync(join(root, 'talks/demo/slides.md'), DECK.replace('$$ E = mc^2 $$', '$$ E = m c^2 $$'))
  await ed.checkExternalChanges()
  assert.equal(ed.state.slides[id].staleAnnotations, true)
  const job = await submit(ed)
  assert.equal(job.status, 'failed')
  assert.match(job.error, /changed outside the editor/)
  assert.equal(deck(root), DECK.replace('$$ E = mc^2 $$', '$$ E = m c^2 $$'), 'external edit untouched')
  await ed.acknowledgeStale(id)
  process.env.FAKE_CLAUDE_MODE = 'ok'
  assert.equal((await submit(ed)).status, 'succeeded')
})

test('stale autosave and edits during a job are rejected', async () => {
  const root = makeRepo()
  const ed = await makeEditor(root)
  const id = ed.state.order[1]
  const a = await ed.getAnnotations(id)
  await ed.saveAnnotations(id, { baseRev: a.rev, round: a.round, elements: [stroke()], files: {} })
  await assert.rejects(ed.saveAnnotations(id, { baseRev: a.rev, round: a.round, elements: [], files: {} }), /changed on the server/)
  await assert.rejects(ed.saveAnnotations(id, { baseRev: 1, round: 'r_old', elements: [], files: {} }), /earlier annotation round/)
  ed.state.currentJob = 'j_fake'
  await assert.rejects(ed.reorder([...ed.state.order]), /Editing is paused/)
  ed.state.currentJob = null
})

test('a job interrupted by a server restart is rolled back on startup', async () => {
  const root = makeRepo()
  const ed = await makeEditor(root)
  const id = await drawAndInstruct(ed)
  process.env.FAKE_CLAUDE_MODE = 'hang'
  // Simulate: snapshot taken, files modified, then the process died.
  const { manifest, storeBlobs } = await import('../server/snapshots.mjs')
  const jid = 'j_20260101000000_abcdef'
  const before = manifest(root)
  await storeBlobs(root, join(ed.dir, 'blobs'), before)
  const { writeJson } = await import('../server/util.mjs')
  await writeJson(join(ed.dir, 'jobs', jid, 'files-before.json'), before)
  await writeJson(join(ed.dir, 'jobs', jid, 'job.json'), { id: jid, status: 'running', log: [] })
  ed.state.currentJob = jid
  await ed.saveState()
  writeFileSync(join(root, 'talks/demo/slides.md'), 'garbage')
  const ed2 = new Editor(ed.cfg, 'demo', { log: () => {}, renderer: new FakeRenderer() })
  await ed2.init()
  assert.equal(deck(root), DECK)
  assert.equal(ed2.state.currentJob, null)
  const job = await ed2.readJob(jid)
  assert.equal(job.status, 'failed')
  assert.match(job.error, /server restarted/)
  assert.equal((await ed2.readAnnotations(id)).elements.length, 1)
})
