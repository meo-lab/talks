import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Excalidraw, CaptureUpdateAction, convertToExcalidrawElements, exportToBlob, getSceneVersion } from '@excalidraw/excalidraw'
import { loadImageDataUrl } from './api.js'

export const BG_ID = 'slide-background'

// The rendered slide: a locked image at (0,0) in scene units. Locked elements are skipped by
// click/box selection and the eraser; the guard in onChange restores it if anything else touches it.
export function makeBackground(fileId, width, height, version = 1) {
  const [el] = convertToExcalidrawElements([{ type: 'image', id: BG_ID, fileId, x: 0, y: 0, width, height }], { regenerateIds: false })
  return { ...el, id: BG_ID, locked: true, status: 'saved', fileId, scale: [1, 1], version, versionNonce: Math.floor(Math.random() * 2 ** 31), opacity: 100, strokeColor: 'transparent', backgroundColor: 'transparent' }
}

function bgIsIntact(bg, fileId, w, h) {
  return bg && !bg.isDeleted && bg.locked && bg.x === 0 && bg.y === 0 && bg.width === w && bg.height === h && bg.angle === 0 && bg.fileId === fileId && bg.opacity === 100
}

const prefs = {
  get() { try { return JSON.parse(localStorage.getItem('editor:prefs') ?? '{}') } catch { return {} } },
  set(p) { try { localStorage.setItem('editor:prefs', JSON.stringify({ ...prefs.get(), ...p })) } catch {} },
}

function filesFor(elements, files) {
  const out = {}
  for (const e of elements) if (e.type === 'image' && e.fileId && files[e.fileId]) out[e.fileId] = files[e.fileId]
  return out
}

/**
 * Excalidraw canvas for one slide. Remounted (key) per slide/round/background so every slide has
 * its own undo history.
 */
export default function SlideCanvas({ slide, aspect, sync, viewMode, showPrevious, onFit, onError, onRecovered }) {
  const [initial, setInitial] = useState(null)
  const apiRef = useRef(null)
  const lastVersion = useRef(null)
  const imageUrl = showPrevious && slide.previousImage ? slide.previousImage : slide.image
  const fileId = `bg-${(imageUrl ?? 'none').replace(/\W/g, '_')}`
  const { width: W, height: H } = aspect

  useEffect(() => {
    let cancelled = false
    setInitial(null)
    ;(async () => {
      try {
        const [ann, dataURL] = await Promise.all([
          sync.load(slide.id),
          imageUrl ? loadImageDataUrl(`/api/${imageUrl}.png`) : Promise.resolve(null),
        ])
        if (cancelled) return
        const p = prefs.get()
        const annotations = (ann.elements ?? []).filter(e => e.id !== BG_ID && !e.isDeleted)
        const files = { ...(ann.files ?? {}) }
        const elements = [...annotations]
        if (dataURL) {
          files[fileId] = { id: fileId, dataURL, mimeType: 'image/png', created: 1 }
          elements.unshift(makeBackground(fileId, W, H))
        }
        lastVersion.current = getSceneVersion(annotations)
        if (ann.recovered) onRecovered?.(slide.id)
        setInitial({
          elements,
          files,
          appState: {
            viewBackgroundColor: '#d9dde3',
            currentItemStrokeColor: p.strokeColor ?? '#e03131',
            currentItemStrokeWidth: p.strokeWidth ?? 1,
            currentItemRoughness: 0,
            currentItemFontFamily: 1,
            penMode: p.penMode ?? false,
            penDetected: p.penDetected ?? false,
            activeTool: { type: p.tool ?? 'freedraw', customType: null, locked: false, lastActiveTool: null },
            gridModeEnabled: false,
            zenModeEnabled: false,
          },
          scrollToContent: true,
        })
      }
      catch (e) {
        if (!cancelled) onError?.(e)
      }
    })()
    return () => { cancelled = true }
  }, [slide.id, imageUrl])

  const fit = useCallback(() => {
    const api = apiRef.current
    if (!api) return
    const bg = api.getSceneElements().find(e => e.id === BG_ID)
    api.scrollToContent(bg ?? api.getSceneElements(), { fitToViewport: true, viewportZoomFactor: 0.94, animate: false })
  }, [])

  useEffect(() => { onFit?.(fit) }, [fit])

  const onChange = useCallback((elements, appState, files) => {
    const api = apiRef.current
    if (!api) return
    // Keep the background where it belongs: locked, unmoved, bottom-most.
    if (initial?.files?.[fileId]) {
      const idx = elements.findIndex(e => e.id === BG_ID)
      const bg = elements[idx]
      if (!bgIsIntact(bg, fileId, W, H) || idx !== 0) {
        const fresh = makeBackground(fileId, W, H, (bg?.version ?? 1) + 1)
        queueMicrotask(() => api.updateScene({ elements: [fresh, ...api.getSceneElementsIncludingDeleted().filter(e => e.id !== BG_ID)], captureUpdate: CaptureUpdateAction.NEVER }))
        return
      }
    }
    // Remember pen/tool preferences across slides.
    const p = prefs.get()
    const tool = appState.activeTool?.type
    if (p.penMode !== appState.penMode || p.penDetected !== appState.penDetected || (tool && tool !== 'hand' && tool !== p.tool) || p.strokeColor !== appState.currentItemStrokeColor)
      prefs.set({ penMode: appState.penMode, penDetected: appState.penDetected, tool: tool && tool !== 'hand' ? tool : p.tool, strokeColor: appState.currentItemStrokeColor, strokeWidth: appState.currentItemStrokeWidth })

    const all = elements.filter(e => e.id !== BG_ID)
    const v = getSceneVersion(all)
    if (v === lastVersion.current) return
    lastVersion.current = v
    const live = all.filter(e => !e.isDeleted)
    sync.change(slide.id, { elements: live, files: filesFor(live, files), renderKey: slide.imageKey })
  }, [initial, fileId, W, H, slide.id, slide.imageKey])

  if (!initial) return <div className="canvas-loading">Loading slide…</div>

  return (
    <Excalidraw
      key={`${slide.id}:${fileId}`}
      initialData={initial}
      excalidrawAPI={(api) => { apiRef.current = api; window.__slideEditor = { api, slideId: slide.id }; setTimeout(fit, 30) }}
      onChange={onChange}
      viewModeEnabled={viewMode}
      handleKeyboardGlobally={false}
      autoFocus={false}
      detectScroll={false}
      validateEmbeddable={false}
      name={slide.title || slide.id}
      UIOptions={{
        canvasActions: { loadScene: false, saveToActiveFile: false, export: false, saveAsImage: false, clearCanvas: false, toggleTheme: false, changeViewBackgroundColor: false },
        tools: { image: true },
      }}
      renderTopRightUI={() => (
        <button type="button" className="fit-btn" onClick={fit} title="Fit slide to screen">Fit</button>
      )}
    />
  )
}

// Composite (background + ink) and ink-only PNGs with identical framing, for Claude.
export async function exportSlideImages({ annotations, bgDataUrl, aspect, imageKey }) {
  const { width: W, height: H } = aspect
  const fileId = `bg-export-${imageKey ?? 'none'}`
  const files = { ...(annotations.files ?? {}) }
  const els = (annotations.elements ?? []).filter(e => !e.isDeleted && e.id !== BG_ID)
  const bg = bgDataUrl ? makeBackground(fileId, W, H) : null
  if (bg) files[fileId] = { id: fileId, dataURL: bgDataUrl, mimeType: 'image/png', created: 1 }
  const toDataUrl = blob => new Promise((resolve, reject) => { const fr = new FileReader(); fr.onload = () => resolve(fr.result); fr.onerror = reject; fr.readAsDataURL(blob) })
  const appState = { exportBackground: true, viewBackgroundColor: '#ffffff', exportWithDarkMode: false }
  const composite = await exportToBlob({ elements: bg ? [bg, ...els] : els, files, appState, mimeType: 'image/png', exportPadding: 0 })
  const inkOnly = await exportToBlob({ elements: bg ? [{ ...bg, opacity: 0 }, ...els] : els, files, appState, mimeType: 'image/png', exportPadding: 0 })
  return { composite: await toDataUrl(composite), annotations: await toDataUrl(inkOnly) }
}
