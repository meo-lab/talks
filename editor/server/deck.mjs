// Deck model on top of Slidev's own parser (@slidev/parser).
//
// A "chunk" is the exact source text of one slide inside its markdown file, taken from the
// parser's line ranges. Structural edits (reorder / insert / duplicate / remove) only move whole
// chunks, so every untouched slide keeps its bytes: frontmatter, notes, HTML, Vue components.
import { load } from '@slidev/parser/fs'
import { parseAspectRatio } from '@slidev/parser/utils'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { stringify as yamlStringify } from 'yaml'
import { fileHash, hashFiles, listScopeFiles, shortHash, newId } from './util.mjs'
import { sharedRenderInputs, deckScope } from './config.mjs'

export const MARKER_KEY = 'editorId'
const toPosix = p => p.split(sep).join('/')

// ---------------------------------------------------------------------------------------------
// Chunking

export function splitFile(raw, sourceSlides) {
  const trailingNewline = raw.endsWith('\n')
  const lines = raw.split('\n')
  if (trailingNewline) lines.pop()
  const chunks = []
  let prevEnd = 0
  sourceSlides.forEach((s, i) => {
    const end = Math.min(s.end, lines.length)
    const start = Math.min(s.start, end)
    const gap = lines.slice(prevEnd, start)
    const body = lines.slice(start, end)
    chunks.push({ index: i, gap, body, hasFm: s.frontmatterStyle === 'frontmatter' })
    prevEnd = end
  })
  return { chunks, tail: lines.slice(prevEnd), trailingNewline }
}

// Put a chunk at a position in a file, fixing the leading separator where needed.
function placeChunk(chunk, position) {
  let gap = chunk.gap
  if (!chunk.hasFm) {
    const hasSep = gap.some(l => l.trim() === '---')
    if (position > 0 && !hasSep) gap = ['---', ...gap]
    if (position === 0 && hasSep) gap = gap.filter(l => l.trim() !== '---')
  }
  return [...gap, ...chunk.body]
}

export function joinFile(chunks, tail, trailingNewline) {
  const lines = []
  chunks.forEach((c, i) => lines.push(...placeChunk(c, i)))
  lines.push(...tail)
  return lines.join('\n') + (trailingNewline ? '\n' : '')
}

// Add a temporary `editorId:` frontmatter line so slides can be tracked through Claude's edit.
export function markChunk(chunk, id) {
  if (chunk.hasFm && chunk.body[0]?.trim() === '---')
    return { ...chunk, body: [chunk.body[0], `${MARKER_KEY}: ${id}`, ...chunk.body.slice(1)] }
  if (!chunk.hasFm && !chunk.yamlBlock) {
    const gap = chunk.gap.filter(l => l.trim() !== '---')
    return { ...chunk, hasFm: true, gap, body: ['---', `${MARKER_KEY}: ${id}`, '---', ...chunk.body] }
  }
  return chunk // ```yaml-block frontmatter: tracked by content instead
}

// ---------------------------------------------------------------------------------------------
// Scanning

export async function scanDeck(root, slug, { renderWidth = 1600 } = {}) {
  const userRoot = resolve(root, 'talks', slug)
  const entryAbs = join(userRoot, 'slides.md')
  const data = await load({ roots: [userRoot, root], userRoot }, entryAbs)
  const fileTexts = {}
  const fileChunks = {}
  const rel = abs => toPosix(relative(root, abs))
  const getChunks = (abs) => {
    const r = rel(abs)
    if (!fileChunks[r]) {
      const md = data.markdownFiles[abs]
      fileTexts[r] = md.raw
      fileChunks[r] = splitFile(md.raw, md.slides)
      md.slides.forEach((s, i) => {
        if (s.frontmatterStyle === 'yaml') fileChunks[r].chunks[i].yamlBlock = true
      })
    }
    return fileChunks[r]
  }

  const headmatter = data.headmatter ?? {}
  const pageBySource = new Map()
  data.slides.forEach(s => pageBySource.set(s.source, s.index + 1))

  const slides = []
  const walk = (sourceSlides, importPath, ranged) => {
    for (const s of sourceSlides) {
      if (s.imports?.length) {
        const isRanged = /#/.test(String(s.frontmatter?.src ?? ''))
        walk(s.imports, [...importPath, { file: rel(s.filepath), index: s.index }], ranged || isRanged)
        continue
      }
      const file = rel(s.filepath)
      const chunk = getChunks(s.filepath).chunks[s.index]
      const fm = s.frontmatter ?? {}
      const bodyText = chunk.body.join('\n')
      slides.push({
        file,
        fileIndex: s.index,
        importPath,
        ranged,
        topIndex: importPath.length ? importPath[0].index : s.index,
        fingerprint: shortHash(`${file}\n${bodyText.trimEnd()}`),
        title: s.title || '',
        frontmatter: fm,
        markerId: typeof fm[MARKER_KEY] === 'string' ? fm[MARKER_KEY] : null,
        hidden: Boolean(fm.hide || fm.hidden || fm.disabled),
        page: pageBySource.get(s) ?? null,
        layout: fm.layout ?? (slides.length === 0 && importPath.length === 0 ? 'cover' : headmatter.defaults?.layout ?? 'default'),
        bodyText,
        notes: s.note ?? '',
        start: s.start,
        contentStart: s.contentStart,
      })
    }
  }
  walk(data.entry.slides, [], false)

  const aspect = parseAspectRatio(headmatter.aspectRatio ?? '16/9')
  const width = renderWidth
  const height = Math.round(width / aspect)

  // Revisions
  const scopeFiles = listScopeFiles(root, deckScope(slug))
  const mdFiles = Object.keys(fileTexts)
  const sharedFiles = listScopeFiles(root, sharedRenderInputs(slug))
  const sharedHash = hashFiles(root, sharedFiles)
  const sourceRev = hashFiles(root, [...new Set([...mdFiles, ...scopeFiles])])
  const structureHash = shortHash(JSON.stringify(slides.map(s => [s.frontmatter.section, s.frontmatter.sectionTitle, s.hidden])))
  const headText = fileChunks[rel(entryAbs)].chunks[0].body.join('\n')
  for (const s of slides) {
    const assets = assetRefs(root, s)
    s.assets = assets
    // contentKey: what the slide itself shows (used to flag ink drawn on an outdated background).
    s.contentKey = shortHash(JSON.stringify([s.file, s.bodyText, sharedHash, assets.map(a => [a, fileHash(join(root, a))])]))
    s.renderKey = shortHash(JSON.stringify([
      'v1', s.file, s.bodyText, headText, sharedHash, structureHash, s.page, s.hidden,
      assets.map(a => [a, fileHash(join(root, a))]), width, height,
    ]))
  }

  return {
    slug,
    root,
    entryFile: rel(entryAbs),
    headmatter,
    aspect,
    width,
    height,
    fileTexts,
    fileChunks,
    slides,
    sourceRev,
    sharedHash,
    mdFiles,
    errors: data.errors ?? [],
  }
}

// Relative asset references used by a slide (so changed figures re-render dependent slides).
export function assetRefs(root, slide) {
  const refs = new Set()
  const text = `${slide.bodyText}\n${JSON.stringify(slide.frontmatter)}`
  const re = /(?:src|href|image|poster|background)\s*[=:]\s*["']?([^"'\s)>]+)|\]\(([^)\s]+)/g
  let m
  while ((m = re.exec(text))) {
    const url = (m[1] ?? m[2] ?? '').split(/[?#]/)[0]
    if (!url || /^(?:[a-z]+:|\/\/|data:|#|\{)/i.test(url)) continue
    const abs = url.startsWith('/')
      ? join(root, 'public', url)
      : resolve(root, dirname(slide.file), url)
    if (abs.startsWith(root) && existsSync(abs)) refs.add(toPosix(relative(root, abs)))
  }
  return [...refs].sort()
}

// ---------------------------------------------------------------------------------------------
// Identity

/**
 * Assign stable IDs to scanned slides.
 * prev: [{ id, fingerprint, title, file }] in the previously known source order.
 * Returns an array of ids, parallel to scan.slides. Matching: explicit marker, exact content
 * fingerprint, then (for edited slides) title, then position between already matched neighbours.
 */
export function reconcileIds(prev, scanSlides) {
  const ids = Array.from({ length: scanSlides.length }, () => null)
  const used = new Set()
  const prevById = new Map(prev.map((p, i) => [p.id, { ...p, i }]))

  scanSlides.forEach((s, i) => {
    if (s.markerId && prevById.has(s.markerId) && !used.has(s.markerId)) { ids[i] = s.markerId; used.add(s.markerId) }
  })
  const byFp = new Map()
  prev.forEach((p) => { if (!byFp.has(p.fingerprint)) byFp.set(p.fingerprint, []); byFp.get(p.fingerprint).push(p) })
  scanSlides.forEach((s, i) => {
    if (ids[i]) return
    const cand = (byFp.get(s.fingerprint) ?? []).find(p => !used.has(p.id))
    if (cand) { ids[i] = cand.id; used.add(cand.id) }
  })
  // Same (non-empty) title: a slide edited in place or moved and edited.
  scanSlides.forEach((s, i) => {
    if (ids[i] || !s.title) return
    const cand = prev.find(p => !used.has(p.id) && p.title === s.title)
    if (cand) { ids[i] = cand.id; used.add(cand.id) }
  })
  // Retitled slide: same position relative to the previous matched neighbour, same file, and the
  // old title does not belong to another slide of the new deck.
  const titlesNow = new Set(scanSlides.map(s => s.title).filter(Boolean))
  scanSlides.forEach((s, i) => {
    if (ids[i]) return
    let prevMatched = -1
    for (let j = i - 1; j >= 0; j--) if (ids[j]) { prevMatched = prevById.get(ids[j])?.i ?? -1; break }
    const cand = prev[prevMatched + 1]
    if (cand && !used.has(cand.id) && cand.file === s.file && !(cand.title && titlesNow.has(cand.title))) { ids[i] = cand.id; used.add(cand.id) }
  })
  return ids.map(id => id ?? newId())
}

// ---------------------------------------------------------------------------------------------
// Structural edits

export class StructureError extends Error {}

/**
 * Build new markdown file contents for a desired slide list.
 * items: [{ id, kind: 'existing', slideIndex } | { id, kind: 'new', frontmatter, content? }
 *         | { id, kind: 'duplicate', slideIndex }]
 * Existing slides not listed are removed. With markers=true every slide gets a temporary
 * `editorId: <id>` frontmatter line (stripped again by stripMarkers()).
 */
export function applyStructure(scan, items, { markers = false } = {}) {
  const entry = scan.entryFile
  const entryChunks = scan.fileChunks[entry]
  const out = {}

  // Group by top-level entry chunk.
  const tokens = []
  for (const it of items) {
    if (it.kind === 'existing') {
      const s = scan.slides[it.slideIndex]
      if (!s) throw new StructureError(`Unknown slide ${it.id}`)
      const last = tokens.at(-1)
      if (last?.type === 'entry' && last.topIndex === s.topIndex) last.items.push(it)
      else tokens.push({ type: 'entry', topIndex: s.topIndex, items: [it] })
    }
    else {
      tokens.push({ type: 'inline', item: it })
    }
  }
  const seen = new Set()
  for (const t of tokens) {
    if (t.type !== 'entry') continue
    if (seen.has(t.topIndex)) {
      const s = scan.slides[t.items[0].slideIndex]
      throw new StructureError(`Slides imported from ${s.importPath.length ? s.file : 'the same block'} must stay together. Move the whole group, or describe the move in an instruction.`)
    }
    seen.add(t.topIndex)
  }
  if (!(tokens[0]?.type === 'entry' && tokens[0].topIndex === 0))
    throw new StructureError('The first slide carries the deck headmatter and must stay first.')

  const newEntryChunks = []
  for (const t of tokens) {
    if (t.type === 'inline') {
      newEntryChunks.push(inlineChunk(scan, t.item, markers))
      continue
    }
    const first = scan.slides[t.items[0].slideIndex]
    if (!first.importPath.length) {
      let c = entryChunks.chunks[t.topIndex]
      if (markers) c = markChunk(c, t.items[0].id)
      newEntryChunks.push(c)
      continue
    }
    // Imported group: rewrite the imported file if order/membership changed or markers needed.
    if (first.importPath.length > 1)
      throw new StructureError(`Nested imports (${first.file}) can only be edited through instructions.`)
    newEntryChunks.push(entryChunks.chunks[t.topIndex])
    const file = first.file
    const fc = scan.fileChunks[file]
    const orig = scan.slides.filter(s => s.importPath.length && s.topIndex === t.topIndex)
    const wanted = t.items.map(it => scan.slides[it.slideIndex])
    const changed = wanted.length !== orig.length || wanted.some((s, i) => s !== orig[i])
    if (changed && first.ranged)
      throw new StructureError(`Slides imported with a range from ${file} can only be reordered through instructions.`)
    if (changed || markers) {
      const chunks = t.items.map((it) => {
        const c = fc.chunks[scan.slides[it.slideIndex].fileIndex]
        return markers ? markChunk(c, it.id) : c
      })
      out[file] = joinFile(chunks, fc.tail, fc.trailingNewline)
    }
  }
  out[entry] = joinFile(newEntryChunks, entryChunks.tail, entryChunks.trailingNewline || true)
  return out
}

function inlineChunk(scan, item, markers) {
  if (item.kind === 'duplicate') {
    const s = scan.slides[item.slideIndex]
    if (!s) throw new StructureError(`Cannot duplicate unknown slide for ${item.id}`)
    const c = scan.fileChunks[s.file].chunks[s.fileIndex]
    if (s.importPath.length === 0 && s.topIndex === 0) {
      // Duplicating the cover: drop deck-level headmatter, keep slide-level keys.
      const fm = slideLevelFrontmatter(s.frontmatter)
      const content = c.body.slice(s.contentStart - s.start).join('\n')
      return inlineChunk(scan, { ...item, kind: 'new', frontmatter: fm, content }, markers)
    }
    const copy = { ...c, gap: c.gap.filter(l => l.trim() === '---' || l.trim() === '') }
    return markers ? markChunk(copy, item.id) : copy
  }
  const fm = { ...(markers ? { [MARKER_KEY]: item.id } : {}), ...(item.frontmatter ?? {}) }
  const yaml = Object.keys(fm).length ? yamlStringify(fm).trimEnd().split('\n') : []
  const content = (item.content ?? '').split('\n')
  if (!yaml.length) return { gap: ['---'], body: ['', ...content], hasFm: false }
  return { gap: [], body: ['---', ...yaml, '---', '', ...content], hasFm: true }
}

const HEADMATTER_ONLY = new Set(['addons', 'theme', 'download', 'exportFilename', 'export', 'title', 'titleTemplate', 'author', 'event', 'date', 'license', 'lang', 'defaults', 'info', 'highlighter', 'fonts', 'favicon', 'colorSchema', 'aspectRatio', 'canvasWidth', 'routerMode', 'drawings', 'htmlAttrs', 'mdc', 'monaco', 'seoMeta', 'home', 'transition', 'remoteAssets', 'selectable', 'record', 'presenter', 'browserExporter', 'css', 'unocss', 'katex', 'twoslash', 'lineNumbers', 'plantUmlServer', 'contextMenu', 'wakeLock', 'duration', 'timer', 'themeConfig', 'mdcOptions', 'subhead'])
function slideLevelFrontmatter(fm) {
  return Object.fromEntries(Object.entries(fm).filter(([k]) => !HEADMATTER_ONLY.has(k) && k !== MARKER_KEY))
}

/**
 * Remove temporary `editorId:` markers from the files of a (re-)scanned deck.
 * Returns { files: {rel: text}, ids: [id|null per scan slide] }.
 */
export function stripMarkers(scan) {
  const edits = {}
  const ids = scan.slides.map(s => s.markerId)
  for (const s of scan.slides) {
    if (!s.markerId) continue
    edits[s.file] ??= scan.fileTexts[s.file].split('\n')
  }
  for (const [file, lines] of Object.entries(edits)) {
    // Process bottom-up so earlier line numbers stay valid.
    const slides = scan.slides.filter(s => s.file === file && s.markerId).sort((a, b) => b.start - a.start)
    for (const s of slides) {
      const fmStart = s.start
      const fmEnd = s.contentStart // exclusive; line before it is the closing '---'
      const fmLines = lines.slice(fmStart + 1, fmEnd - 1)
      const markerIdx = fmLines.findIndex(l => new RegExp(`^${MARKER_KEY}:\\s*`).test(l))
      if (markerIdx < 0) continue
      const otherKeys = fmLines.filter((l, i) => i !== markerIdx && l.trim() !== '')
      if (otherKeys.length === 0) {
        const replacement = s.fileIndex === 0 ? [] : ['---']
        lines.splice(fmStart, fmEnd - fmStart, ...replacement)
      }
      else {
        lines.splice(fmStart + 1 + markerIdx, 1)
      }
    }
  }
  const files = {}
  for (const [file, lines] of Object.entries(edits)) files[file] = lines.join('\n')
  return { files, ids }
}

// ---------------------------------------------------------------------------------------------
// Templates for new slides

const SPECIAL_LAYOUT = /cover|section|end|intro|center|fact|statement|quote|image|two-cols|iframe/i
export function templateFrontmatter(scan, afterSlide) {
  const fm = afterSlide?.frontmatter ?? {}
  const out = {}
  const def = scan.headmatter.defaults?.layout
  const layout = afterSlide?.layout
  if (layout && !SPECIAL_LAYOUT.test(layout) && layout !== def && fm.layout) out.layout = fm.layout
  if (fm.class && !(afterSlide.importPath?.length === 0 && afterSlide.topIndex === 0) && !SPECIAL_LAYOUT.test(layout ?? '')) out.class = fm.class
  if (fm.section) out.section = fm.section
  if (fm.sectionTitle) out.sectionTitle = fm.sectionTitle
  return out
}

export function readScopeText(root, rel) {
  return readFileSync(join(root, rel), 'utf8')
}
