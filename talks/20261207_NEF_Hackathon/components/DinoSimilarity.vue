<script setup lang="ts">
// DINOv2 "what does the image model see": PCA colours of the patch embeddings of figures/dino/<name>.png.
// Click (or drag) on the image to highlight every patch whose embedding is similar to the clicked one.
// Data made by ../scripts/dino/embed.py (facebook/dinov2-with-registers-base, 64 PCA dims, int8).
// Usage: <DinoSimilarity />  (rocks)  or  <DinoSimilarity name="bonn-s2" />
import { onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{ name?: string }>(), { name: 'rocks' })

const metas = import.meta.glob('../figures/dino/*-dino.json', { eager: true, import: 'default' }) as Record<string, any>
const bins = import.meta.glob('../figures/dino/*-dino.bin', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const photos = import.meta.glob('../figures/dino/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const meta = metas[`../figures/dino/${props.name}-dino.json`]
const dataUrl = bins[`../figures/dino/${props.name}-dino.bin`]
const photoUrl = photos[`../figures/dino/${props.name}.webp`]

const GW = meta.gw, GH = meta.gh, N = GW * GH, K = meta.dims
// canvas resolution: photo size, upscaled for small images (e.g. 160 px Sentinel-2 chips)
const UP = Math.max(1, Math.ceil(720 / Math.max(meta.width, meta.height)))
const CW = meta.width * UP, CH = meta.height * UP
const crisp = UP > 1 // draw small photos with visible pixels

const canvas = ref<HTMLCanvasElement>()
const loading = ref(true)
const error = ref('')
const view = ref<'pca' | 'photo'>('pca')
const query = ref<{ gx: number, gy: number } | null>(null)
const threshold = ref(0.3)

let emb: Int8Array
let inv: Float32Array // 1 / |emb_i|
let pcaGrid: HTMLCanvasElement
let overlay: HTMLCanvasElement
let photo: HTMLImageElement
let sims: Float32Array | null = null

function gridCanvas() { const c = document.createElement('canvas'); c.width = GW; c.height = GH; return c }

function computeSims(q: number) {
  const out = new Float32Array(N), qo = q * K
  for (let i = 0; i < N; i++) {
    let d = 0; const o = i * K
    for (let k = 0; k < K; k++) d += emb[o + k] * emb[qo + k]
    out[i] = d * inv[i] * inv[q]
  }
  return out
}

function paintOverlay() {
  const ctx = overlay.getContext('2d')!, img = ctx.createImageData(GW, GH), d = img.data
  const t0 = threshold.value, t1 = Math.min(0.95, t0 + 0.25)
  for (let i = 0; i < N; i++) {
    const a = Math.max(0, Math.min(1, (sims![i] - t0) / (t1 - t0)))
    d[4 * i] = 242; d[4 * i + 1] = 195; d[4 * i + 2] = 0; d[4 * i + 3] = Math.round(a * 235)
  }
  ctx.putImageData(img, 0, 0)
}

function draw() {
  const c = canvas.value; if (!c || loading.value) return
  const ctx = c.getContext('2d')!
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'
  ctx.filter = 'none'
  if (query.value) {
    ctx.filter = 'grayscale(1) brightness(0.55)'
    ctx.imageSmoothingEnabled = !crisp
    ctx.drawImage(photo, 0, 0, CW, CH)
    ctx.imageSmoothingEnabled = true
    ctx.filter = 'none'
    ctx.drawImage(overlay, 0, 0, CW, CH)
    const x = (query.value.gx + 0.5) / GW * CW, y = (query.value.gy + 0.5) / GH * CH, s = CW / 922
    ctx.beginPath(); ctx.arc(x, y, 13 * s, 0, Math.PI * 2); ctx.lineWidth = 5 * s; ctx.strokeStyle = '#fff'; ctx.stroke()
    ctx.beginPath(); ctx.arc(x, y, 13 * s, 0, Math.PI * 2); ctx.lineWidth = 2.5 * s; ctx.strokeStyle = '#00457c'; ctx.stroke()
  }
  else if (view.value === 'pca') ctx.drawImage(pcaGrid, 0, 0, CW, CH)
  else { ctx.imageSmoothingEnabled = !crisp; ctx.drawImage(photo, 0, 0, CW, CH) }
}

function pick(e: PointerEvent) {
  const r = canvas.value!.getBoundingClientRect()
  const gx = Math.max(0, Math.min(GW - 1, Math.floor((e.clientX - r.left) / r.width * GW)))
  const gy = Math.max(0, Math.min(GH - 1, Math.floor((e.clientY - r.top) / r.height * GH)))
  if (query.value && query.value.gx === gx && query.value.gy === gy) return
  query.value = { gx, gy }
  sims = computeSims(gy * GW + gx)
  paintOverlay(); draw()
}
function onDown(e: PointerEvent) { (e.target as HTMLElement).setPointerCapture(e.pointerId); pick(e) }
function onMove(e: PointerEvent) { if (e.buttons & 1) pick(e) }
function setThreshold(v: number) { threshold.value = v; if (sims) { paintOverlay(); draw() } }
function show(v: 'pca' | 'photo') { view.value = v; query.value = null; sims = null; draw() }

onMounted(async () => {
  try {
    const [buf] = await Promise.all([
      fetch(dataUrl).then(r => r.arrayBuffer()),
      new Promise<void>((res, rej) => { photo = new Image(); photo.onload = () => res(); photo.onerror = rej; photo.src = photoUrl }),
    ])
    const b = new Uint8Array(buf)
    emb = new Int8Array(buf, 0, N * K)
    inv = new Float32Array(N)
    for (let i = 0; i < N; i++) { let s = 0; for (let k = 0; k < K; k++) s += emb[i * K + k] ** 2; inv[i] = 1 / Math.sqrt(s) }
    const rgb = b.subarray(N * K, N * K + N * 3)
    pcaGrid = gridCanvas()
    const pctx = pcaGrid.getContext('2d')!, img = pctx.createImageData(GW, GH)
    for (let i = 0; i < N; i++) { img.data[4 * i] = rgb[3 * i]; img.data[4 * i + 1] = rgb[3 * i + 1]; img.data[4 * i + 2] = rgb[3 * i + 2]; img.data[4 * i + 3] = 255 }
    pctx.putImageData(img, 0, 0)
    overlay = gridCanvas()
    loading.value = false
    requestAnimationFrame(draw)
  }
  catch (e: any) { error.value = String(e?.message ?? e) }
})
</script>

<template>
  <div class="dino">
    <div class="dino-view">
      <canvas ref="canvas" class="dino-canvas" :width="CW" :height="CH" :style="{ aspectRatio: `${CW} / ${CH}` }" @pointerdown="onDown" @pointermove="onMove" />
      <div v-if="loading" class="dino-loading">{{ error || 'Loading DINO embeddings …' }}</div>
    </div>
    <div class="dino-bar">
      <div class="dino-toggle">
        <button :class="{ on: !query && view === 'pca' }" @click="show('pca')">PCA</button>
        <button :class="{ on: !query && view === 'photo' }" @click="show('photo')">Photo</button>
      </div>
      <label v-if="query" class="dino-thr">similarity ≥ {{ threshold.toFixed(2) }}
        <input type="range" min="0" max="0.8" step="0.05" :value="threshold" @input="e => setThreshold(+(e.target as HTMLInputElement).value)">
      </label>
      <span v-else class="dino-hint">click or drag on the image</span>
    </div>
  </div>
</template>

<style scoped>
.dino { width: 100%; height: 100%; display: flex; flex-direction: column; gap: 6px; }
.dino-view { position: relative; flex: 1 1 auto; min-height: 0; display: flex; align-items: center; justify-content: center; }
.dino-canvas { display: block; max-width: 100%; max-height: 100%; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,.2); cursor: crosshair; touch-action: none; }
.dino-loading { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: var(--bonn-muted, #666); font-size: .7rem; }
.dino-bar { flex: 0 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: .6rem; color: var(--bonn-muted, #666); }
.dino-toggle { display: flex; border: 1.5px solid var(--bonn-blue, #00457c); border-radius: 6px; overflow: hidden; }
.dino-toggle button { padding: 2px 10px; background: #fff; color: var(--bonn-blue, #00457c); font-weight: 700; font-size: .6rem; border: 0; cursor: pointer; }
.dino-toggle button.on { background: var(--bonn-blue, #00457c); color: #fff; }
.dino-thr { display: flex; align-items: center; gap: 6px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.dino-thr input { width: 64px; accent-color: var(--bonn-blue, #00457c); }
.dino-hint { font-style: italic; white-space: nowrap; }
</style>
