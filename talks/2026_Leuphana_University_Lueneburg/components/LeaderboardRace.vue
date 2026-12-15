<script setup lang="ts">
// Neural Earth Fields leaderboard over time: the two award scatter plots of the competition Space
// (Most Efficient Overfitter: errors E vs. size P; Overparameterized Interpolator: held-out accuracy
// vs. size P), side by side, with a full-width slider over the submission time.
// Data: figures/leaderboard/leaderboard.json, refreshed with scripts/leaderboard/fetch.mjs.
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useIsSlideActive } from '@slidev/client'
import board from '../figures/leaderboard/leaderboard.json'

// Lüneburg: `only="eff"` shows just the Most Efficient Overfitter panel
// `autoplay`: the replay starts by itself whenever the slide becomes active (and resets when it is left)
const props = withDefaults(defineProps<{ only?: 'eff' | 'int', autoplay?: boolean }>(), { autoplay: false })

type Point = { team: string, name: string, submitted: string, size_mb: number, errors: number, efficiency: number, interpolator: number }

// HF Competitions stores submission times in UTC; the hackathon ran in Bonn (CET = UTC+1).
const TZ_OFFSET_MIN = 60
const toMs = (s: string) => Date.parse(s.replace(' ', 'T') + 'Z')
const pts = (board.points as Point[]).map((p, i) => ({ ...p, i, t: toMs(p.submitted) }))
const teams = [...new Set(pts.map(p => p.team))].sort()
// Okabe–Ito: distinguishable with colour-vision deficiencies
const PALETTE = ['#0072B2', '#E69F00', '#009E73', '#CC79A7', '#56B4E9', '#D55E00', '#8a8a8a']
const color = (team: string) => PALETTE[teams.indexOf(team) % PALETTE.length]
const label = (team: string) => team.replace(/^T(\d+)$/, 'Team $1')

const STEP = 60_000
const t0 = Math.floor(pts[0].t / STEP) * STEP - STEP
const t1 = Math.ceil(pts.at(-1)!.t / STEP) * STEP + STEP
const now = ref(props.autoplay ? t0 : t1)
const NEW_WINDOW = 25 * 60_000 // submissions younger than this pulse

const visible = computed(() => pts.filter(p => p.t <= now.value))

// ---- plot geometry (SVG user units) ----
const W = 440, H = 300
const M = { l: 58, r: 14, t: 12, b: 44 }
const PW = W - M.l - M.r, PH = H - M.t - M.b
const ZERO_BAND = 26 // strip below the log axis for exact fits (E = 0)

const PX = [Math.log10(0.1), Math.log10(10000)]
const sx = (p: number) => M.l + (Math.log10(Math.max(p, 0.1)) - PX[0]) / (PX[1] - PX[0]) * PW
const xTicks = [0.1, 1, 10, 100, 1000, 10000].map(v => ({ v, x: sx(v), label: v < 1 ? '0.1' : v >= 1000 ? `${v / 1000}k` : String(v) }))

// left plot: E on log10 from 1 to 10^7, E = 0 drawn in the band below
const EY = [0, 7]
const PHE = PH - ZERO_BAND
const syE = (e: number) => e <= 0 ? M.t + PH - ZERO_BAND / 2 : M.t + PHE - (Math.log10(e) - EY[0]) / (EY[1] - EY[0]) * PHE
const eTicks = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7].map(v => ({ v, y: syE(v), label: v >= 1e3 ? `10${sup(Math.log10(v))}` : String(v) }))
function sup(n: number) { return String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('') }

// right plot: accuracy 0–100 %
const syA = (a: number) => M.t + PH - a * PH
const aTicks = [0, 0.2, 0.4, 0.6, 0.8, 1].map(v => ({ v, y: syA(v), label: `${Math.round(v * 100)}%` }))

// ---- best so far ----
const bestEff = computed(() => visible.value.reduce<any>((b, p) => (!b || p.efficiency < b.efficiency) ? p : b, null))
const bestInt = computed(() => visible.value.reduce<any>((b, p) => (!b || p.interpolator > b.interpolator) ? p : b, null))
// each team's best submission for each award (drawn opaque); others fade
const teamBest = computed(() => {
  const eff = new Map<string, any>(), int = new Map<string, any>()
  for (const p of visible.value) {
    if (!eff.has(p.team) || p.efficiency < eff.get(p.team).efficiency) eff.set(p.team, p)
    if (!int.has(p.team) || p.interpolator > int.get(p.team).interpolator) int.set(p.team, p)
  }
  return { eff: new Set([...eff.values()].map(p => p.i)), int: new Set([...int.values()].map(p => p.i)) }
})

// curves of equal Overfitter score S = P + E^2 through the current best (and 10x, 100x)
const isoCurves = computed(() => {
  const b = bestEff.value
  if (!b) return []
  return [1, 10, 100].map((k) => {
    const S = b.efficiency * k
    const d: string[] = []
    const lo = PX[0], hi = Math.min(PX[1], Math.log10(S))
    for (let j = 0; j <= 80; j++) {
      const P = 10 ** (lo + (hi - lo) * j / 80)
      const E = Math.sqrt(Math.max(S - P, 0))
      if (E < 1) continue
      d.push(`${d.length ? 'L' : 'M'}${sx(P).toFixed(1)},${syE(E).toFixed(1)}`)
    }
    return { k, d: d.join(' ') }
  }).filter(c => c.d)
})

const fmtNum = (v: number) => v >= 1e6 ? `${(v / 1e6).toFixed(2)}M` : v >= 1e4 ? `${(v / 1e3).toFixed(0)}k` : v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2)
const fmtS = (v: number) => v >= 1e6 ? v.toExponential(1).replace('e+', '·10^') : fmtNum(v)
const local = (ms: number) => new Date(ms + TZ_OFFSET_MIN * 60_000)
const fmtTime = (ms: number) => { const d = local(ms); return `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getUTCDay()]} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}` }

// hour ticks along the slider
const hourTicks = computed(() => {
  const out: { f: number, label: string }[] = []
  const first = Math.ceil((t0 + TZ_OFFSET_MIN * 60_000) / 3_600_000) * 3_600_000 - TZ_OFFSET_MIN * 60_000
  for (let t = first; t <= t1; t += 3_600_000) {
    const h = local(t).getUTCHours()
    out.push({ f: (t - t0) / (t1 - t0), label: h % 2 === 0 ? `${String(h).padStart(2, '0')}:00` : '' })
  }
  return out
})
const subTicks = pts.map(p => ({ f: (p.t - t0) / (t1 - t0), c: color(p.team) }))

// ---- playback ----
const playing = ref(false)
const PLAY_SECONDS = 24
let raf = 0, last = 0
function frame(ts: number) {
  if (!playing.value) return
  if (last) now.value = Math.min(t1, now.value + (ts - last) / 1000 * (t1 - t0) / PLAY_SECONDS)
  last = ts
  if (now.value >= t1) { playing.value = false; return }
  raf = requestAnimationFrame(frame)
}
function toggle() {
  if (playing.value) { playing.value = false; cancelAnimationFrame(raf); return }
  if (now.value >= t1) now.value = t0
  playing.value = true; last = 0; raf = requestAnimationFrame(frame)
}
function onInput(e: Event) { playing.value = false; cancelAnimationFrame(raf); now.value = +(e.target as HTMLInputElement).value }
onBeforeUnmount(() => cancelAnimationFrame(raf))
const active = useIsSlideActive()
watch(active, (on) => {
  if (!props.autoplay) return
  playing.value = false; cancelAnimationFrame(raf); now.value = t0
  if (on) toggle()
}, { immediate: true })

// ---- tooltip ----
const hover = ref<any>(null)
const age = (p: any) => now.value - p.t
</script>

<template>
  <div class="lbr" @keydown.stop>
    <div class="lbr-plots" :class="{ single: props.only }">
      <!-- Most Efficient Overfitter -->
      <div v-if="props.only !== 'int'" class="lbr-panel">
        <div class="lbr-head">
          <span class="lbr-award">Most Efficient Overfitter</span>
          <span v-if="bestEff" class="lbr-leader"><i :style="{ background: color(bestEff.team) }" />{{ label(bestEff.team) }} · S = {{ fmtS(bestEff.efficiency) }}</span>
        </div>
        <svg :viewBox="`0 0 ${W} ${H}`" class="lbr-svg" preserveAspectRatio="xMidYMin meet">
          <rect :x="M.l" :y="M.t" :width="PW" :height="PHE" class="lbr-bg" />
          <rect :x="M.l" :y="M.t + PHE + 4" :width="PW" :height="ZERO_BAND - 4" class="lbr-zero" />
          <text :x="M.l + PW - 6" :y="M.t + PH - 7" text-anchor="end" class="lbr-zero-label">exact fit: E = 0</text>
          <g class="lbr-grid">
            <line v-for="tk in xTicks" :key="'x' + tk.v" :x1="tk.x" :x2="tk.x" :y1="M.t" :y2="M.t + PH" />
            <line v-for="tk in eTicks" :key="'y' + tk.v" :x1="M.l" :x2="M.l + PW" :y1="tk.y" :y2="tk.y" />
          </g>
          <text v-for="tk in xTicks" :key="'xl' + tk.v" :x="tk.x" :y="M.t + PH + 15" text-anchor="middle" class="lbr-tick">{{ tk.label }}</text>
          <text v-for="tk in eTicks" :key="'yl' + tk.v" :x="M.l - 6" :y="tk.y + 3.5" text-anchor="end" class="lbr-tick">{{ tk.label }}</text>
          <text :x="M.l + PW / 2" :y="H - 6" text-anchor="middle" class="lbr-axis">size P (MB)</text>
          <text :transform="`translate(13 ${M.t + PHE / 2}) rotate(-90)`" text-anchor="middle" class="lbr-axis">errors E on the 5 km grid</text>
          <path v-for="c in isoCurves" :key="c.k" :d="c.d" class="lbr-iso" :class="{ main: c.k === 1 }" />
          <g v-for="p in visible" :key="p.i" :transform="`translate(${sx(p.size_mb)} ${syE(p.errors)})`" @mouseenter="hover = { p, award: 'eff' }" @mouseleave="hover = null">
            <circle v-if="age(p) < NEW_WINDOW" :r="5 + 10 * (1 - age(p) / NEW_WINDOW)" class="lbr-pulse" :style="{ stroke: color(p.team), opacity: 1 - age(p) / NEW_WINDOW }" />
            <circle :r="teamBest.eff.has(p.i) ? 5.5 : 3.6" :fill="color(p.team)" :class="['lbr-dot', { best: teamBest.eff.has(p.i), lead: bestEff && bestEff.i === p.i }]" />
          </g>
          <text v-if="bestEff" :x="sx(bestEff.size_mb) + 9" :y="syE(bestEff.errors) - 7" class="lbr-lead-label">{{ label(bestEff.team) }}</text>
        </svg>
      </div>

      <!-- Overparameterized Interpolator -->
      <div v-if="props.only !== 'eff'" class="lbr-panel">
        <div class="lbr-head">
          <span class="lbr-award">Overparameterized Interpolator</span>
          <span v-if="bestInt" class="lbr-leader"><i :style="{ background: color(bestInt.team) }" />{{ label(bestInt.team) }} · {{ (bestInt.interpolator * 100).toFixed(1) }}%</span>
        </div>
        <svg :viewBox="`0 0 ${W} ${H}`" class="lbr-svg" preserveAspectRatio="xMidYMin meet">
          <rect :x="M.l" :y="M.t" :width="PW" :height="PH" class="lbr-bg" />
          <g class="lbr-grid">
            <line v-for="tk in xTicks" :key="'x' + tk.v" :x1="tk.x" :x2="tk.x" :y1="M.t" :y2="M.t + PH" />
            <line v-for="tk in aTicks" :key="'y' + tk.v" :x1="M.l" :x2="M.l + PW" :y1="tk.y" :y2="tk.y" />
          </g>
          <text v-for="tk in xTicks" :key="'xl' + tk.v" :x="tk.x" :y="M.t + PH + 15" text-anchor="middle" class="lbr-tick">{{ tk.label }}</text>
          <text v-for="tk in aTicks" :key="'yl' + tk.v" :x="M.l - 6" :y="tk.y + 3.5" text-anchor="end" class="lbr-tick">{{ tk.label }}</text>
          <text :x="M.l + PW / 2" :y="H - 6" text-anchor="middle" class="lbr-axis">size P (MB)</text>
          <text :transform="`translate(13 ${M.t + PH / 2}) rotate(-90)`" text-anchor="middle" class="lbr-axis">accuracy on held-out points</text>
          <line v-if="bestInt" :x1="M.l" :x2="M.l + PW" :y1="syA(bestInt.interpolator)" :y2="syA(bestInt.interpolator)" class="lbr-iso main" />
          <g v-for="p in visible" :key="p.i" :transform="`translate(${sx(p.size_mb)} ${syA(p.interpolator)})`" @mouseenter="hover = { p, award: 'int' }" @mouseleave="hover = null">
            <circle v-if="age(p) < NEW_WINDOW" :r="5 + 10 * (1 - age(p) / NEW_WINDOW)" class="lbr-pulse" :style="{ stroke: color(p.team), opacity: 1 - age(p) / NEW_WINDOW }" />
            <circle :r="teamBest.int.has(p.i) ? 5.5 : 3.6" :fill="color(p.team)" :class="['lbr-dot', { best: teamBest.int.has(p.i), lead: bestInt && bestInt.i === p.i }]" />
          </g>
          <text v-if="bestInt" :x="sx(bestInt.size_mb) + 9" :y="syA(bestInt.interpolator) - 7" class="lbr-lead-label">{{ label(bestInt.team) }}</text>
        </svg>
      </div>
    </div>

    <div class="lbr-legend">
      <span v-for="t in teams" :key="t"><i :style="{ background: color(t) }" />{{ label(t) }}</span>
      <span class="lbr-legend-note">large dots: each team's best · dotted: equal score S = P + E² (best, 10×, 100×)</span>
    </div>

    <div class="lbr-time">
      <button class="lbr-play" type="button" :aria-label="playing ? 'Pause' : 'Play'" @click="toggle">
        <carbon-pause-filled v-if="playing" /><carbon-play-filled-alt v-else />
      </button>
      <div class="lbr-slider">
        <div class="lbr-track">
          <div class="lbr-fill" :style="{ width: `${(now - t0) / (t1 - t0) * 100}%` }" />
          <i v-for="(s, k) in subTicks" :key="k" class="lbr-subtick" :style="{ left: `${s.f * 100}%`, background: s.c }" />
          <i v-for="h in hourTicks" :key="'h' + h.f" class="lbr-hour" :style="{ left: `${h.f * 100}%` }"><b v-if="h.label">{{ h.label }}</b></i>
        </div>
        <input type="range" :min="t0" :max="t1" :step="STEP" :value="now" aria-label="Submission time" @input="onInput" />
      </div>
      <div class="lbr-clock"><strong>{{ fmtTime(now) }}</strong><span>{{ visible.length }} / {{ pts.length }} submissions</span></div>
    </div>

    <div v-if="hover" class="lbr-tip">
      <strong :style="{ color: color(hover.p.team) }">{{ label(hover.p.team) }}</strong> · {{ hover.p.name }}<br>
      P = {{ fmtNum(hover.p.size_mb) }} MB · E = {{ fmtNum(hover.p.errors) }}<br>
      S = {{ fmtS(hover.p.efficiency) }} · accuracy {{ (hover.p.interpolator * 100).toFixed(1) }}%<br>
      <span>submitted {{ fmtTime(hover.p.t) }}</span>
    </div>
  </div>
</template>

<style scoped>
.lbr { position: absolute; left: 40px; right: 40px; top: 136px; bottom: 64px; display: flex; flex-direction: column; gap: 4px; }
.lbr-plots { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; min-height: 0; flex: 1; }
.lbr-plots.single { grid-template-columns: 1fr; }
.lbr-panel { display: flex; flex-direction: column; min-height: 0; }
.lbr-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; padding: 0 4px 0 58px; }
.lbr-award { font-size: .78rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
.lbr-leader { display: flex; align-items: center; gap: 5px; font-size: .64rem; font-weight: 700; color: var(--bonn-text, #333); font-variant-numeric: tabular-nums; }
.lbr-leader i, .lbr-legend i { display: inline-block; width: 9px; height: 9px; border-radius: 50%; }
.lbr-svg { display: block; flex: 1; min-height: 0; width: 100%; height: 100%; overflow: visible; }
.lbr-bg { fill: #f5f7f9; }
.lbr-zero { fill: #eaf4ec; }
.lbr-zero-label { font-size: 9px; font-weight: 600; fill: #2f7d32; }
.lbr-grid line { stroke: #dfe5ea; stroke-width: .8; }
.lbr-tick { font-size: 9.5px; fill: #6b7680; font-variant-numeric: tabular-nums; }
.lbr-axis { font-size: 10.5px; font-weight: 600; fill: #44515c; }
.lbr-iso { fill: none; stroke: #7d8a95; stroke-width: 1; stroke-dasharray: 2 3; opacity: .55; }
.lbr-iso.main { stroke: var(--bonn-blue, #00457c); opacity: .9; stroke-width: 1.3; }
.lbr-dot { stroke: #fff; stroke-width: 1; opacity: .38; transition: r .25s; cursor: pointer; }
.lbr-dot.best { opacity: 1; stroke-width: 1.4; }
.lbr-dot.lead { stroke: #111; stroke-width: 2; }
.lbr-pulse { fill: none; stroke-width: 1.6; pointer-events: none; }
.lbr-lead-label { font-size: 11px; font-weight: 800; fill: #111; paint-order: stroke; stroke: #fff; stroke-width: 3px; pointer-events: none; }
.lbr-legend { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; padding-left: 58px; font-size: .62rem; font-weight: 700; color: var(--bonn-text, #333); }
.lbr-legend span { display: inline-flex; align-items: center; gap: 5px; }
.lbr-legend-note { font-weight: 400; color: #6b7680; margin-left: auto; }
.lbr-time { display: flex; align-items: center; gap: 14px; margin-top: 6px; }
.lbr-play { flex: none; width: 34px; height: 34px; border: 0; border-radius: 50%; background: #ff7900; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1rem; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,.25); }
.lbr-slider { position: relative; flex: 1; height: 34px; }
.lbr-track { position: absolute; left: 0; right: 0; top: 9px; height: 10px; border-radius: 5px; background: #e6ebf0; }
.lbr-fill { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 5px; background: rgba(0, 69, 124, .18); }
.lbr-subtick { position: absolute; top: 1px; width: 2px; height: 8px; margin-left: -1px; border-radius: 1px; opacity: .85; }
.lbr-hour { position: absolute; top: 12px; width: 1px; height: 5px; background: #9aa6b0; }
.lbr-hour b { position: absolute; top: 6px; left: 0; transform: translateX(-50%); font-size: 9px; font-weight: 600; color: #6b7680; white-space: nowrap; }
.lbr-slider input { position: absolute; left: 0; right: 0; top: 0; width: 100%; height: 28px; margin: 0; background: transparent; -webkit-appearance: none; appearance: none; cursor: pointer; }
.lbr-slider input::-webkit-slider-runnable-track { height: 28px; background: transparent; }
.lbr-slider input::-moz-range-track { height: 28px; background: transparent; }
.lbr-slider input::-webkit-slider-thumb { -webkit-appearance: none; width: 6px; height: 28px; border-radius: 3px; background: var(--bonn-blue, #00457c); box-shadow: 0 0 0 2px #fff, 0 1px 4px rgba(0,0,0,.35); }
.lbr-slider input::-moz-range-thumb { width: 6px; height: 28px; border: 0; border-radius: 3px; background: var(--bonn-blue, #00457c); box-shadow: 0 0 0 2px #fff, 0 1px 4px rgba(0,0,0,.35); }
.lbr-clock { flex: none; width: 118px; display: flex; flex-direction: column; line-height: 1.2; }
.lbr-clock strong { font-size: .95rem; color: var(--bonn-blue, #00457c); font-variant-numeric: tabular-nums; }
.lbr-clock span { font-size: .58rem; color: #6b7680; font-variant-numeric: tabular-nums; }
.lbr-tip { position: absolute; right: 0; top: -6px; z-index: 5; padding: 6px 10px; border-radius: 6px; background: #fff; border: 1px solid #c9d3dc; box-shadow: 0 3px 10px rgba(0,0,0,.15); font-size: .6rem; line-height: 1.45; color: #333; pointer-events: none; }
.lbr-tip span { color: #6b7680; }
</style>
