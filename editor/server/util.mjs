import { createHash, randomBytes } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, join, relative, sep } from 'node:path'

export const sha = (data) => createHash('sha256').update(data).digest('hex')
export const shortHash = (data) => sha(data).slice(0, 16)
export const newId = (prefix = 's') => `${prefix}_${randomBytes(5).toString('hex')}`

export async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  }
  catch (e) {
    if (e.code === 'ENOENT' && fallback !== undefined) return structuredClone(fallback)
    throw e
  }
}

// Atomic write: write a temp file next to the target, then rename.
export async function writeJson(path, data) {
  await writeAtomic(path, JSON.stringify(data, null, 2))
}

export async function writeAtomic(path, data) {
  await mkdir(dirname(path), { recursive: true })
  const tmp = `${path}.${process.pid}.${randomBytes(3).toString('hex')}.tmp`
  await writeFile(tmp, data)
  await rename(tmp, path)
}

const SKIP = new Set(['node_modules', '.git', '.slidev', '.slidev-build', '.slide-editor', 'dist', 'tmp-slidev-build', '.DS_Store'])

// List repo-relative files below the given dirs/files (skipping generated folders).
export function listScopeFiles(root, scope) {
  const out = []
  const walk = (abs) => {
    let entries
    try { entries = readdirSync(abs, { withFileTypes: true }) }
    catch { return }
    for (const e of entries) {
      if (SKIP.has(e.name) || e.name.endsWith('.tmp') || e.name.startsWith('.slide-editor-')) continue
      const p = join(abs, e.name)
      if (e.isDirectory()) walk(p)
      else if (e.isFile()) out.push(relative(root, p).split(sep).join('/'))
    }
  }
  for (const d of scope.dirs) walk(join(root, d))
  for (const f of scope.files) if (existsSync(join(root, f)) && statSync(join(root, f)).isFile()) out.push(f)
  return [...new Set(out)].sort()
}

// Content hash of files (cached by mtime+size to keep repeated scans cheap).
const hashCache = new Map()
export function fileHash(absPath) {
  let st
  try { st = statSync(absPath) }
  catch { return null }
  const key = `${absPath}:${st.mtimeMs}:${st.size}`
  const hit = hashCache.get(absPath)
  if (hit && hit.key === key) return hit.hash
  const hash = sha(readFileSync(absPath))
  hashCache.set(absPath, { key, hash })
  return hash
}

export function hashFiles(root, files) {
  const h = createHash('sha256')
  for (const f of files) h.update(`${f}\0${fileHash(join(root, f)) ?? 'missing'}\0`)
  return h.digest('hex').slice(0, 16)
}

export function sleep(ms) { return new Promise(r => setTimeout(r, ms)) }

export class HttpError extends Error {
  constructor(status, message, details) {
    super(message)
    this.status = status
    this.details = details
  }
}
