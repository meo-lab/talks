#!/usr/bin/env node
// Stand-in for the `claude` CLI in tests. Behaviour is chosen by FAKE_CLAUDE_MODE.
import { readFileSync, writeFileSync } from 'node:fs'
let prompt = ''
process.stdin.on('data', d => { prompt += d })
process.stdin.on('end', () => {
  const mode = process.env.FAKE_CLAUDE_MODE ?? 'ok'
  const deck = 'talks/demo/slides.md'
  const say = ev => process.stdout.write(`${JSON.stringify(ev)}\n`)
  say({ type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Edit', input: { file_path: deck } }] } })
  if (mode === 'fail' || mode === 'ok') {
    writeFileSync(deck, readFileSync(deck, 'utf8').replace('# Beta', '# Beta (edited)'))
  }
  if (mode === 'fail') {
    writeFileSync('components/Broken.vue', '<template><div>half done</div></template>\n')
    say({ type: 'result', subtype: 'error_during_execution', is_error: true, result: 'Simulated failure' })
    process.exit(1)
  }
  if (mode === 'outside') writeFileSync('package.json', '{"name":"tampered"}\n')
  if (mode === 'broken-marker') writeFileSync(deck, readFileSync(deck, 'utf8').replace(/editorId: \S+\n/, ''))
  say({ type: 'result', subtype: 'success', is_error: false, result: `done; prompt had ${prompt.length} chars`, total_cost_usd: 0 })
})
