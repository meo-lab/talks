// Content-addressed file snapshots used for job rollback and undo.
// A snapshot is a manifest { "repo/relative/path": sha256 }; blob contents live in <dataDir>/blobs.
// Blobs are deduplicated, so only files that actually change cost extra space after the first job.
import { constants, existsSync } from 'node:fs'
import { copyFile, mkdir, rm, unlink } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileHash, listScopeFiles } from './util.mjs'

// Everything Claude could reasonably touch: the repository minus generated/vendor folders.
export const SNAPSHOT_SCOPE = { dirs: ['.'], files: [] }

export function manifest(root) {
  const out = {}
  for (const f of listScopeFiles(root, SNAPSHOT_SCOPE)) {
    const rel = f.startsWith('./') ? f.slice(2) : f
    if (rel.startsWith('tmp-') || rel.startsWith('editor/client/dist/')) continue
    out[rel] = fileHash(join(root, rel))
  }
  return out
}

export async function storeBlobs(root, blobDir, man) {
  await mkdir(blobDir, { recursive: true })
  for (const [rel, hash] of Object.entries(man)) {
    const dest = join(blobDir, hash)
    if (!existsSync(dest)) await copyFile(join(root, rel), dest, constants.COPYFILE_FICLONE)
  }
}

export function diffManifests(before, after) {
  const changes = []
  for (const path of new Set([...Object.keys(before), ...Object.keys(after)])) {
    const b = before[path] ?? null
    const a = after[path] ?? null
    if (b !== a) changes.push({ path, before: b, after: a })
  }
  return changes.sort((x, y) => x.path.localeCompare(y.path))
}

// Restore the "before" side of the given changes. Only touches the listed files.
export async function restoreChanges(root, blobDir, changes) {
  for (const c of changes) {
    const abs = join(root, c.path)
    if (c.before === null) {
      await unlink(abs).catch(e => { if (e.code !== 'ENOENT') throw e })
    }
    else {
      const blob = join(blobDir, c.before)
      if (!existsSync(blob)) throw new Error(`Snapshot blob missing for ${c.path}`)
      await mkdir(dirname(abs), { recursive: true })
      await copyFile(blob, abs)
    }
  }
}

// Files whose current content no longer matches the job's result (edited after the job).
export function conflicts(root, changes) {
  return changes.filter(c => fileHash(join(root, c.path)) !== c.after).map(c => c.path)
}

export async function removeDir(p) { await rm(p, { recursive: true, force: true }) }
