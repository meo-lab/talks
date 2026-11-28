<script setup lang="ts">
// Scroll through cloud-free Sentinel-2 images of Poppelsdorfer Schloss.
// Images and metadata: ../figures/act1/sentinel2-poppelsdorf (made by ../scripts/fetch-sentinel2-poppelsdorf.mjs)
import { computed, onBeforeUnmount, ref } from 'vue'
import meta from '../figures/act1/sentinel2-poppelsdorf/index.json'

const urls = import.meta.glob('../figures/act1/sentinel2-poppelsdorf/*.png', { eager: true, import: 'default' }) as Record<string, string>
const frames = meta.images.map(m => ({
  ...m,
  url: urls[`../figures/act1/sentinel2-poppelsdorf/${m.file}`],
  time: new Date(`${m.date}T12:00:00Z`).getTime(),
}))

const props = withDefaults(defineProps<{ size?: number, brightness?: number, fps?: number }>(), {
  size: 330,
  brightness: 1.6,
  fps: 4,
})

const index = ref(frames.length - 1)
const playing = ref(false)
const showPixels = ref(false)
const current = computed(() => frames[index.value])

const dateLabel = computed(() => new Date(current.value.time).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }))
const season = computed(() => {
  const m = new Date(current.value.time).getUTCMonth()
  return ['Winter', 'Winter', 'Spring', 'Spring', 'Spring', 'Summer', 'Summer', 'Summer', 'Autumn', 'Autumn', 'Autumn', 'Winter'][m]
})

// time axis with one dot per acquisition
const t0 = frames[0].time
const t1 = frames[frames.length - 1].time
const pos = (t: number) => ((t - t0) / (t1 - t0)) * 100
const years = computed(() => {
  const out: { label: number, left: number }[] = []
  for (let y = new Date(t0).getUTCFullYear() + 1; y <= new Date(t1).getUTCFullYear(); y++)
    out.push({ label: y, left: pos(Date.UTC(y, 0, 1)) })
  return out
})

// pixel geometry: chip is sizePixels × 10 m; scale bar of 500 m
const pxPerMeter = computed(() => props.size / (meta.sizePixels * meta.pixelSizeMeters))
const scaleBar = computed(() => 500 * pxPerMeter.value)
const gridStep = computed(() => props.size / meta.sizePixels)

let timer: ReturnType<typeof setInterval> | undefined
function stop() {
  playing.value = false
  if (timer) clearInterval(timer)
  timer = undefined
}
function play() {
  if (index.value >= frames.length - 1) index.value = 0
  playing.value = true
  timer = setInterval(() => {
    if (index.value >= frames.length - 1) stop()
    else index.value++
  }, 1000 / props.fps)
}
const toggle = () => (playing.value ? stop() : play())

// time-proportional slider that snaps to the nearest acquisition date
const DAY = 86400000
function snapTo(t: number) {
  let best = 0
  for (let i = 1; i < frames.length; i++)
    if (Math.abs(frames[i].time - t) < Math.abs(frames[best].time - t)) best = i
  index.value = best
}
function onSlide(e: Event) {
  stop()
  const el = e.target as HTMLInputElement
  snapTo(Number(el.value))
  el.value = String(current.value.time) // move the thumb onto the snapped date
}
function onKey(e: KeyboardEvent) {
  const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]
  if (step === undefined) return
  e.preventDefault()
  stop()
  index.value = Math.min(frames.length - 1, Math.max(0, index.value + step))
}
onBeforeUnmount(stop)

// preload all frames so scrubbing is smooth
if (typeof window !== 'undefined')
  frames.forEach(f => { const i = new Image(); i.src = f.url })
</script>

<template>
  <div class="s2ts" @keydown.stop>
    <div class="s2ts-view" :style="{ width: `${size}px`, height: `${size}px` }">
      <img
        :src="current.url"
        :style="{ filter: `brightness(${brightness})` }"
        :alt="`Sentinel-2 true-colour image of Poppelsdorfer Schloss and surroundings, ${dateLabel}`"
        draggable="false"
      />
      <div
        v-if="showPixels"
        class="s2ts-grid"
        :style="{ backgroundSize: `${gridStep}px ${gridStep}px` }"
      />
      <div class="s2ts-pin" title="Poppelsdorfer Schloss"><carbon-location-filled /></div>
      <div class="s2ts-scale"><span :style="{ width: `${scaleBar}px` }" />500 m</div>
    </div>

    <div class="s2ts-panel">
      <div class="s2ts-date">{{ dateLabel }}</div>
      <div class="s2ts-season">{{ season }} · image {{ index + 1 }} of {{ frames.length }}</div>

      <div class="s2ts-slider">
        <input
          class="s2ts-range"
          type="range"
          :min="t0"
          :max="t1"
          :step="DAY"
          :value="current.time"
          :aria-valuetext="dateLabel"
          aria-label="Acquisition date"
          @input="onSlide"
          @keydown="onKey"
        />
        <div class="s2ts-years">
          <span v-for="y in years" :key="y.label" :style="{ left: `${y.left}%` }">{{ y.label }}</span>
        </div>
      </div>

      <div class="s2ts-controls">
        <button type="button" @click="toggle">
          <carbon-pause-filled v-if="playing" /><carbon-play-filled-alt v-else />
          {{ playing ? 'Pause' : 'Play' }}
        </button>
        <label><input v-model="showPixels" type="checkbox" /> Show 10 m pixels</label>
      </div>

      <div class="s2ts-facts">
        <div><strong>{{ meta.sizePixels }} × {{ meta.sizePixels }}</strong> pixels</div>
        <div><strong>{{ meta.pixelSizeMeters }} m</strong> per pixel</div>
        <div><strong>{{ frames.length }}</strong> cloud-free days, {{ frames[0].date.slice(0, 4) }}–{{ frames[frames.length - 1].date.slice(0, 4) }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.s2ts { display: flex; gap: 36px; align-items: center; justify-content: center; }
.s2ts-view { position: relative; flex: none; overflow: hidden; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,.25); background: #111; }
.s2ts-view img { display: block; width: 100%; height: 100%; image-rendering: pixelated; user-select: none; }
.s2ts-grid { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(to right, rgba(255,255,255,.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.28) 1px, transparent 1px); }
.s2ts-pin { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -100%); color: #d93025; font-size: 1.9rem; line-height: 1; filter: drop-shadow(0 2px 2px rgba(0,0,0,.6)); pointer-events: none; }
.s2ts-scale { position: absolute; left: 10px; bottom: 8px; display: flex; flex-direction: column; gap: 2px; color: #fff; font-size: .55rem; font-weight: 700; text-shadow: 0 1px 2px #000; }
.s2ts-scale span { display: block; height: 4px; border: 2px solid #fff; border-top: 0; }
.s2ts-panel { width: 400px; display: flex; flex-direction: column; gap: 10px; }
.s2ts-date { font-size: 1.7rem; font-weight: 700; color: var(--bonn-blue); line-height: 1.1; font-variant-numeric: tabular-nums; }
.s2ts-season { font-size: .85rem; color: var(--bonn-muted); }
.s2ts-slider { position: relative; margin: 14px 0 18px; }
.s2ts-range { width: 100%; margin: 0; accent-color: var(--bonn-blue); cursor: pointer; }
.s2ts-years { position: relative; height: 14px; margin: 0 8px; }
.s2ts-years span { position: absolute; top: 2px; transform: translateX(-50%); font-size: .6rem; font-weight: 700; color: var(--bonn-muted); }
.s2ts-years span::before { content: ""; position: absolute; left: 50%; top: -7px; height: 6px; border-left: 1px solid var(--bonn-muted); }
.s2ts-controls { display: flex; align-items: center; gap: 18px; font-size: .8rem; }
.s2ts-controls button { display: inline-flex; align-items: center; gap: 6px; padding: 5px 14px; border: 0; border-radius: 99px; background: var(--bonn-blue); color: #fff; font-weight: 700; cursor: pointer; }
.s2ts-controls label { display: inline-flex; align-items: center; gap: 6px; color: var(--bonn-text); cursor: pointer; }
.s2ts-facts { display: flex; gap: 18px; margin-top: 6px; font-size: .72rem; color: var(--bonn-muted); }
.s2ts-facts strong { color: var(--bonn-text); }
</style>
