import { cpSync, mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { loadConfig } from '../server/config.mjs'
import { Editor } from '../server/editor.mjs'

export const DECK = `---
title: Demo
defaults:
  layout: content
layout: cover
---

# Cover

---
section: intro
---

# Alpha

Some text with a <MyWidget :n="3" /> component.

<!-- alpha notes -->

---

# Beta no frontmatter

$$ E = mc^2 $$

<v-click>reveal</v-click>
---
src: ./part.md
---

---

\`\`\`yaml
layout: center
\`\`\`

# Gamma yaml block
`.replace('# Beta no frontmatter', '# Beta')

export const PART = `# Part one

---
layout: end
---

# Part two
`

export function makeRepo() {
  const root = mkdtempSync(join(tmpdir(), 'slide-editor-test-'))
  mkdirSync(join(root, 'talks/demo'), { recursive: true })
  mkdirSync(join(root, 'components'), { recursive: true })
  mkdirSync(join(root, 'layouts'), { recursive: true })
  writeFileSync(join(root, 'talks/demo/slides.md'), DECK)
  writeFileSync(join(root, 'talks/demo/part.md'), PART)
  writeFileSync(join(root, 'layouts/content.vue'), '<template><div><slot /></div></template>\n')
  writeFileSync(join(root, 'package.json'), '{"name":"fixture"}\n')
  return root
}

// Renderer stand-in: writes tiny files instead of launching Slidev/Chromium.
export class FakeRenderer {
  constructor() { this.status = { active: false }; this.baseUrl = 'http://127.0.0.1:1'; this.renders = 0 }
  run(fn) { return Promise.resolve().then(fn) }
  async ensureSlidev() {}
  async restartSlidev() {}
  async close() {}
  async render(jobs) {
    for (const j of jobs) { writeFileSync(j.out, 'png'); writeFileSync(j.thumb, 'jpg'); this.renders++ }
    return { errors: [], warnings: [] }
  }
  async renderTemplates(scan, templates, dir) {
    for (const t of templates) { writeFileSync(join(dir, `${t.key}.png`), 'png'); writeFileSync(join(dir, `${t.key}.jpg`), 'jpg') }
    return { errors: [] }
  }
}

export async function makeEditor(root) {
  const cfg = loadConfig({ repoRoot: root, dataDir: join(root, '.slide-editor'), claudeBin: join(import.meta.dirname, 'fixtures/fake-claude.mjs'), claudeTimeoutMs: 30000 })
  const ed = new Editor(cfg, 'demo', { log: () => {}, renderer: new FakeRenderer() })
  await ed.init()
  return ed
}

export const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='

export async function waitJob(ed) {
  for (let i = 0; i < 400; i++) {
    if (!ed.state.currentJob) return ed.readJob(ed.state.lastJob)
    await new Promise(r => setTimeout(r, 25))
  }
  throw new Error('job did not finish')
}

export function stroke(id = 'ink1') {
  return { id, type: 'freedraw', x: 10, y: 10, width: 50, height: 20, points: [[0, 0], [50, 20]], version: 2, isDeleted: false }
}
