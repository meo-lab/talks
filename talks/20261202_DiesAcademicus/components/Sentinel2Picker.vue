<script setup lang="ts">
// Live demo: click anywhere on the world map → search the Sentinel-2 L2A archive (Element84 Earth Search STAC)
// for cloud-free scenes of that place in a random year → read a 500 × 500 pixel window from the scene's
// cloud-optimised GeoTIFF (true-colour "visual" asset on AWS, HTTP range requests) → show it.
// Then it slowly zooms in by itself to the central 100 × 100 pixels around the clicked point; clicking the patch zooms out / in again.
import { onBeforeUnmount, onMounted, ref, computed } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { fromUrl } from 'geotiff'
import proj4 from 'proj4'

const STAC = 'https://earth-search.aws.element84.com/v1/search'
const PATCH = 500 // pixels (5 km)
const ZOOM = 100 // pixels (1 km)
const MAX_CLOUD = 2 // % scene cloud cover
const MAX_NODATA = 0.03 // reject patches at swath edges
const FIRST_YEAR = 2017

type Info = { date: string, platform: string, tile: string, cloud: number, lat: number, lon: number, seconds: number, year: number, matched: number }

const mapEl = ref<HTMLDivElement>()
const canvas = ref<HTMLCanvasElement>()
const stage = ref<'idle' | 'search' | 'open' | 'read' | 'done' | 'error'>('idle')
const progress = ref(0)
const message = ref('Click anywhere on the map')
const elapsed = ref(0)
const info = ref<Info | null>(null)
const zoomed = ref(false)
const point = ref({ x: 50, y: 50 }) // clicked point inside the patch, in %
const zoomBox = computed(() => {
  const half = (ZOOM / PATCH) * 50
  const cx = Math.min(100 - half, Math.max(half, point.value.x))
  const cy = Math.min(100 - half, Math.max(half, point.value.y))
  return { left: cx - half, top: cy - half, size: 2 * half, cx, cy }
})

let map: L.Map | null = null
let marker: L.CircleMarker | null = null
let ro: ResizeObserver | null = null
let run = 0
let t0 = 0
let target = 0
let raf = 0
let zoomTimer: ReturnType<typeof setTimeout> | undefined
const ZOOM_DELAY = 1200 // ms showing the full 500 × 500 patch before zooming in
const zoomSpeed = ref(3.5) // s: slow automatic zoom, faster when toggled by hand
function toggleZoom() {
  if (stage.value !== 'done') return
  clearTimeout(zoomTimer)
  zoomSpeed.value = 1.2
  zoomed.value = !zoomed.value
}

const STAGES = { search: [3, 30], open: [30, 55], read: [55, 95] } as const
function setStage(s: keyof typeof STAGES, msg: string) {
  stage.value = s
  message.value = msg
  progress.value = Math.max(progress.value, STAGES[s][0])
  target = STAGES[s][1]
}
function tick() {
  if (stage.value === 'search' || stage.value === 'open' || stage.value === 'read') {
    progress.value += (target - progress.value) * 0.04 // ease towards the end of the current stage
    elapsed.value = (performance.now() - t0) / 1000
  }
  raf = requestAnimationFrame(tick)
}

const shuffle = <T,>(a: T[]) => a.map(v => [Math.random(), v] as const).sort((p, q) => p[0] - q[0]).map(p => p[1])

async function searchYear(lon: number, lat: number, year: number) {
  const res = await fetch(STAC, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      collections: ['sentinel-2-l2a'],
      intersects: { type: 'Point', coordinates: [lon, lat] },
      datetime: `${year}-01-01T00:00:00Z/${year}-12-31T23:59:59Z`,
      query: { 'eo:cloud_cover': { lt: MAX_CLOUD } },
      limit: 40,
    }),
  })
  if (!res.ok) throw new Error(`Archive search failed (${res.status})`)
  const json = await res.json()
  return { features: (json.features ?? []).filter((f: any) => f.assets?.visual?.href), matched: json.numberMatched ?? json.context?.matched ?? 0 }
}

function utmDef(epsg: number) {
  const zone = epsg % 100
  return `+proj=utm +zone=${zone}${epsg > 32700 ? ' +south' : ''} +datum=WGS84 +units=m +no_defs`
}

async function readPatch(href: string, lon: number, lat: number, id: number) {
  const tif = await fromUrl(href)
  const img = await tif.getImage()
  if (id !== run) return null
  const epsg = Number(img.geoKeys.ProjectedCSTypeGeoKey)
  const [x, y] = proj4('EPSG:4326', utmDef(epsg), [lon, lat])
  const [ox, oy] = img.getOrigin()
  const [rx, ry] = img.getResolution()
  const W = img.getWidth()
  const H = img.getHeight()
  const col = Math.floor((x - ox) / rx)
  const row = Math.floor((y - oy) / ry)
  if (col < 0 || row < 0 || col >= W || row >= H) return null
  // window of PATCH × PATCH centred on the point (shifted inwards at scene edges)
  const place = (p: number, size: number) => Math.min(size - PATCH, Math.max(0, p - PATCH / 2))
  const x0 = place(col, W)
  const y0 = place(row, H)
  setStage('read', 'Reading 500 × 500 pixels from a 10,980 × 10,980 pixel scene …')
  const data = await img.readRasters({ window: [x0, y0, x0 + PATCH, y0 + PATCH], interleave: true }) as unknown as Uint8Array
  if (id !== run) return null
  let empty = 0
  for (let i = 0; i < data.length; i += 3) if (data[i] === 0 && data[i + 1] === 0 && data[i + 2] === 0) empty++
  if (empty / (PATCH * PATCH) > MAX_NODATA) return null
  return { data, px: ((col - x0 + 0.5) / PATCH) * 100, py: ((row - y0 + 0.5) / PATCH) * 100 }
}

function draw(data: Uint8Array) {
  const c = canvas.value!
  const ctx = c.getContext('2d')!
  const out = ctx.createImageData(PATCH, PATCH)
  // dark scenes (high latitudes, winter, forest) get brightened; bright ones (deserts, snow) stay as they are
  let sum = 0
  for (let i = 0; i < data.length; i += 3) sum += 0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2]
  const gain = Math.min(2.2, Math.max(1, 85 / (sum / (PATCH * PATCH) || 1)))
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    out.data[j] = data[i] * gain; out.data[j + 1] = data[i + 1] * gain; out.data[j + 2] = data[i + 2] * gain; out.data[j + 3] = 255
  }
  ctx.putImageData(out, 0, 0)
}

async function pick(lat: number, lon: number) {
  const id = ++run
  t0 = performance.now()
  progress.value = 0
  elapsed.value = 0
  clearTimeout(zoomTimer)
  zoomed.value = false
  info.value = null
  try {
    const years = shuffle(Array.from({ length: new Date().getUTCFullYear() - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i))
    for (const year of years.slice(0, 4)) {
      setStage('search', `Searching the Sentinel-2 archive for cloud-free images from ${year} …`)
      const { features, matched } = await searchYear(lon, lat, year)
      if (id !== run) return
      for (const f of shuffle(features).slice(0, 3)) {
        setStage('open', `Found ${matched} cloud-free images from ${year} – opening one from ${new Date(f.properties.datetime).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' })} …`)
        const patch = await readPatch(f.assets.visual.href, lon, lat, id)
        if (id !== run) return
        if (!patch) continue
        draw(patch.data)
        point.value = { x: patch.px, y: patch.py }
        const p = f.properties
        info.value = {
          date: new Date(p.datetime).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
          platform: String(p.platform ?? '').replace(/^sentinel-/i, 'Sentinel-').replace(/(\d)([a-z])$/i, (_: string, d: string, c: string) => d + c.toUpperCase()),
          tile: p['grid:code']?.replace('MGRS-', '') ?? `${p['mgrs:utm_zone'] ?? ''}${p['mgrs:latitude_band'] ?? ''}${p['mgrs:grid_square'] ?? ''}`,
          cloud: p['eo:cloud_cover'],
          lat, lon, year, matched,
          seconds: (performance.now() - t0) / 1000,
        }
        elapsed.value = info.value.seconds
        progress.value = 100
        stage.value = 'done'
        message.value = 'Found and loaded from the archive'
        zoomTimer = setTimeout(() => { if (id === run) { zoomSpeed.value = 3.5; zoomed.value = true } }, ZOOM_DELAY)
        return
      }
    }
    stage.value = 'error'
    message.value = 'No cloud-free image here (ocean, polar night or always cloudy) – try another place.'
  }
  catch (e: any) {
    if (id !== run) return
    stage.value = 'error'
    message.value = `${e?.message ?? e}` || 'Something went wrong – try again.'
  }
}

onMounted(() => {
  map = L.map(mapEl.value!, { worldCopyJump: true, keyboard: false, minZoom: 1, maxZoom: 14, attributionControl: true }).setView([22, 10], 1) // integer zoom: no tile seams
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 17,
    attribution: 'Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community',
  }).addTo(map)
  map.on('click', (e: L.LeafletMouseEvent) => {
    const ll = e.latlng.wrap()
    if (marker) marker.setLatLng(e.latlng)
    else marker = L.circleMarker(e.latlng, { radius: 7, color: '#fff', weight: 2, fillColor: '#d93025', fillOpacity: 1 }).addTo(map!)
    pick(ll.lat, ll.lng)
  })
  ro = new ResizeObserver(() => map?.invalidateSize())
  ro.observe(mapEl.value!)
  raf = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  run++
  clearTimeout(zoomTimer)
  cancelAnimationFrame(raf)
  ro?.disconnect()
  map?.remove()
})

const fmtLat = (v: number) => `${Math.abs(v).toFixed(2)}° ${v >= 0 ? 'N' : 'S'}`
const fmtLon = (v: number) => `${Math.abs(v).toFixed(2)}° ${v >= 0 ? 'E' : 'W'}`
</script>

<template>
  <div class="s2p">
    <div class="s2p-map-wrap">
      <div ref="mapEl" class="s2p-map" @keydown.stop />
      <div class="s2p-hint">Click anywhere on Earth</div>
    </div>

    <div class="s2p-side">
      <div class="s2p-patch" :class="{ 'is-zoomed': zoomed, 'is-ready': stage === 'done' }" :style="{ '--zoom-speed': `${zoomSpeed}s` }" @click="toggleZoom">
        <div class="s2p-zoomer" :style="zoomed ? { transform: `scale(${PATCH / ZOOM})`, transformOrigin: `${(zoomBox.left * PATCH) / (PATCH - ZOOM)}% ${(zoomBox.top * PATCH) / (PATCH - ZOOM)}%` } : {}">
          <canvas ref="canvas" :width="PATCH" :height="PATCH" />
          <div v-if="stage === 'done'" class="s2p-zoombox" :class="{ 'is-hidden': zoomed }" :style="{ left: `${zoomBox.left}%`, top: `${zoomBox.top}%`, width: `${zoomBox.size}%`, height: `${zoomBox.size}%` }" />
        </div>
        <div v-if="stage !== 'done'" class="s2p-empty">
          <span v-if="stage === 'idle'">Sentinel-2 image appears here</span>
          <span v-else-if="stage === 'error'">{{ message }}</span>
          <span v-else class="s2p-spinner" />
        </div>
        <div v-if="stage === 'done'" class="s2p-scale">{{ zoomed ? '100 × 100 pixels · 1 × 1 km' : '500 × 500 pixels · 5 × 5 km' }}</div>
      </div>

      <div class="s2p-bar"><span :style="{ width: `${progress}%` }" :class="{ 'is-done': stage === 'done', 'is-error': stage === 'error' }" /></div>
      <div class="s2p-status">
        <span class="s2p-msg">{{ stage === 'error' ? 'No image found' : message }}</span>
        <span v-if="stage !== 'idle' && stage !== 'error'" class="s2p-time">{{ elapsed.toFixed(1) }} s</span>
      </div>
      <div v-if="info" class="s2p-meta">
        <strong>{{ info.platform }}</strong> · {{ info.date }} · {{ fmtLat(info.lat) }}, {{ fmtLon(info.lon) }}<br>
        {{ info.matched > 1 ? `one of ${info.matched} cloud-free images` : 'the only cloud-free image' }} of this place from {{ info.year }} · tile {{ info.tile }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.s2p { position: absolute; left: 56px; right: 40px; top: 134px; bottom: 58px; display: flex; gap: 22px; }
.s2p-map-wrap { position: relative; flex: 1 1 auto; min-width: 0; }
.s2p-map { position: absolute; inset: 0; border-radius: 10px; overflow: hidden; box-shadow: 0 3px 12px rgba(0,0,0,.18); cursor: crosshair; background: #0e2a47; }
.s2p-map :deep(.leaflet-container) { cursor: crosshair; }
.s2p-map :deep(.leaflet-control-attribution) { font-size: 7px; }
.s2p-hint { position: absolute; left: 12px; top: 10px; z-index: 500; padding: 4px 10px; border-radius: 6px; background: rgba(0,69,124,.88); color: #fff; font-size: .7rem; font-weight: 700; pointer-events: none; margin-left: 40px; }
.s2p-side { flex: 0 0 290px; display: flex; flex-direction: column; gap: 6px; }
.s2p-patch { position: relative; width: 290px; height: 290px; border-radius: 8px; overflow: hidden; background: #eef1f3; box-shadow: 0 3px 12px rgba(0,0,0,.18); }
.s2p-zoomer { position: absolute; inset: 0; }
.is-ready .s2p-zoomer { transition: transform var(--zoom-speed, 3.5s) cubic-bezier(.45, 0, .25, 1); } /* animated while an image is shown; instant reset for the next one */
.s2p-patch.is-ready { cursor: zoom-in; }
.s2p-patch.is-ready.is-zoomed { cursor: zoom-out; }
.s2p-zoomer canvas { width: 100%; height: 100%; display: block; image-rendering: pixelated; }
.s2p-zoombox { position: absolute; border: 2px solid #fff; outline: 1.5px solid #d93025; pointer-events: none; transition: opacity .6s ease; }
.is-zoomed .s2p-zoombox { transition: opacity 1.2s ease calc(var(--zoom-speed, 3.5s) * .6); }
.s2p-zoombox.is-hidden { opacity: 0; }
.s2p-empty { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 20px; text-align: center; color: var(--bonn-muted, #6b7280); font-size: .75rem; background: #eef1f3; }
.s2p-spinner { width: 34px; height: 34px; border-radius: 50%; border: 4px solid rgba(0,69,124,.18); border-top-color: var(--bonn-blue, #00457c); animation: s2p-spin .9s linear infinite; }
@keyframes s2p-spin { to { transform: rotate(360deg); } }
.s2p-scale { position: absolute; left: 8px; bottom: 6px; padding: 2px 7px; border-radius: 4px; background: rgba(0,0,0,.55); color: #fff; font-size: .55rem; font-weight: 700; }
.s2p-bar { height: 8px; border-radius: 4px; background: #e3e8ec; overflow: hidden; margin-top: 4px; }
.s2p-bar span { display: block; height: 100%; background: var(--bonn-blue, #00457c); transition: width .15s linear; }
.s2p-bar span.is-done { background: #2e9d4f; }
.s2p-bar span.is-error { background: #d93025; width: 100% !important; }
.s2p-status { display: flex; justify-content: space-between; gap: 8px; font-size: .62rem; line-height: 1.3; color: var(--bonn-text, #222); min-height: 2.6em; }
.s2p-msg { flex: 1; }
.s2p-time { font-variant-numeric: tabular-nums; font-weight: 700; color: var(--bonn-blue, #00457c); }
.s2p-meta { font-size: .58rem; line-height: 1.4; color: var(--bonn-muted, #555); }
.s2p-meta strong { color: var(--bonn-blue, #00457c); }
</style>
