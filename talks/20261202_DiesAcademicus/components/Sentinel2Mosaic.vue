<script setup lang="ts">
// Calendar mosaic of cloud-free Sentinel-2 images of Poppelsdorfer Schloss.
// One row per season-year (March → February: spring left, summer in the middle, winter right).
// Each row shows `cols` images: for evenly spaced target dates through the season-year, the cloud-free
// image closest to the target (each image used once). Every tile shows its real acquisition date.
// Same data as Sentinel2TimeSlider (../figures/act1/sentinel2-poppelsdorf).
import meta from '../figures/act1/sentinel2-poppelsdorf/index.json'

const props = withDefaults(defineProps<{ cols?: number, brightness?: number }>(), {
  cols: 7,
  brightness: 1.6,
})

const urls = import.meta.glob('../figures/act1/sentinel2-poppelsdorf/*.png', { eager: true, import: 'default' }) as Record<string, string>
const DAY = 86400000
const t = (d: string) => new Date(`${d}T12:00:00Z`).getTime()
const seasonYear = (d: string) => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return m >= 3 ? y : y - 1 }

const images = meta.images.map(m => ({ date: m.date, time: t(m.date), url: urls[`../figures/act1/sentinel2-poppelsdorf/${m.file}`] }))
const years = [...new Set(images.map(i => seasonYear(i.date)))].filter(sy => images.some(i => seasonYear(i.date) === sy && +i.date.slice(5, 7) >= 3))

// target dates: centres of `cols` equal slices of the season-year (1 March → end of February)
function targets(sy: number) {
  const start = Date.UTC(sy, 2, 1, 12), end = Date.UTC(sy + 1, 2, 1, 12)
  return Array.from({ length: props.cols }, (_, k) => start + ((k + 0.5) / props.cols) * (end - start))
}
const fmt = (ms: number) => new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const headers = targets(2025).map(fmt)

const rows = years.map((sy) => {
  const pool = images.filter(i => seasonYear(i.date) === sy)
  const used = new Set<string>()
  return {
    year: sy,
    tiles: targets(sy).map((target) => {
      const best = pool.filter(i => !used.has(i.date)).sort((a, b) => Math.abs(a.time - target) - Math.abs(b.time - target))[0]
      used.add(best.date)
      return { ...best, offDays: Math.round(Math.abs(best.time - target) / DAY) }
    }).sort((a, b) => a.time - b.time), // keep each row in date order
  }
})
const shownCount = rows.length * props.cols
</script>

<template>
  <div class="s2c" :style="{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows.length}, 1fr)` }">
    <template v-for="(row, r) in rows" :key="row.year">
      <div v-for="(tile, c) in row.tiles" :key="tile.date" class="s2c-tile">
        <img :src="tile.url" :style="{ filter: `brightness(${brightness})` }" :alt="`Sentinel-2 image of Poppelsdorfer Schloss, ${tile.date}`" />
        <span class="s2c-date">{{ tile.date }}</span>
        <span v-if="r === 0" class="s2c-month">around {{ headers[c] }}</span>
        <span v-if="c === 0" class="s2c-year">{{ row.year }}<template v-if="row.year + 1 <= +images[images.length - 1].date.slice(0, 4)">/{{ String(row.year + 1).slice(2) }}</template></span>
      </div>
    </template>
    <div class="s2c-credit">Poppelsdorfer Schloss<br />{{ shownCount }} of {{ images.length }} cloud-free images<br />Contains modified Copernicus Sentinel-2 data</div>
  </div>
</template>

<style scoped>
.s2c { position: absolute; inset: 0; display: grid; gap: 2px; background: #0d1114; }
.s2c-tile { position: relative; min-width: 0; min-height: 0; overflow: hidden; }
.s2c-tile img { display: block; width: 100%; height: 100%; object-fit: cover; image-rendering: pixelated; }
.s2c-date { position: absolute; right: 4px; bottom: 3px; color: #fff; font-size: 8px; font-weight: 700; line-height: 1; text-shadow: 0 0 2px #000, 0 0 3px #000; font-variant-numeric: tabular-nums; }
.s2c-month { position: absolute; left: 0; right: 0; top: 0; padding: 3px 0; background: rgba(0, 69, 124, .85); color: #fff; font-size: 8.5px; font-weight: 700; text-align: center; letter-spacing: .04em; }
.s2c-year { position: absolute; left: 0; top: 0; padding: 3px 7px; background: var(--bonn-yellow); color: #222; font-size: 11px; font-weight: 800; }
.s2c-tile:first-child .s2c-year { top: 17px; }
.s2c-credit { position: absolute; left: 4px; bottom: 3px; max-width: 8%; padding: 2px 4px; border-radius: 2px; background: rgba(0, 0, 0, .55); color: #fff; font-size: 5.5px; line-height: 1.25; }
</style>
