// npm run editor -- 20261202_DiesAcademicus   (defaults to the newest talk)
// Builds the editor client if needed, then starts the editor backend (see editor/README.md).
import { existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { listTalks, rootDir } from './talk.mjs'

const talks = listTalks()
const slug = process.argv[2] ?? talks[0]
if (!talks.includes(slug)) {
  console.error(`Unknown talk "${slug}". Available: ${talks.join(', ')}`)
  process.exit(1)
}

const clientDir = join(rootDir, 'editor/client')
const builtIndex = join(clientDir, 'dist/index.html')
const newest = (dir) => {
  let t = 0
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'dist' || e.name === 'node_modules') continue
    const p = join(dir, e.name)
    t = Math.max(t, e.isDirectory() ? newest(p) : statSync(p).mtimeMs)
  }
  return t
}
if (process.argv.includes('--build') || !existsSync(builtIndex) || newest(clientDir) > statSync(builtIndex).mtimeMs) {
  console.log('Building editor client…')
  const r = spawnSync(process.execPath, [join(rootDir, 'node_modules/vite/bin/vite.js'), 'build', '--config', join(clientDir, 'vite.config.mjs')], { stdio: 'inherit', cwd: rootDir })
  if (r.status !== 0) process.exit(r.status ?? 1)
}

const { main } = await import('../editor/server/index.mjs')
await main(slug)
