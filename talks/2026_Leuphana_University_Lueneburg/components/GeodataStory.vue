<script setup lang="ts">
// One narrative, one stage (built from the Hot_Take.pptx diagrams, slides 2–5):
//   step 0 – geodata as discrete rasters, polygons, lines, points … like a Minecraft world
//   step 1 – problem: heterogeneous geodata → data cubes, one encoder/tokenizer per modality
//   step 2 – the world is continuous; geodata are samples of it (the Earth comes in from the left)
//   step 3 – location is the primary key that joins all geodata (said by the slide subtitle)
//   step 4 – a single location encoder replaces the database: one network for all fields
// Stage coordinates: 960 × 400 px, scaled with `scale`. Elements move/fade with CSS transitions.
import { computed } from 'vue'

const props = withDefaults(defineProps<{ step?: number, scale?: number }>(), { step: 0, scale: 0.8 })
const W = 960
const H = 400
// bundled by Vite (runtime-built '../figures/…' paths only work on the dev server, not in the published build)
const assetUrls = import.meta.glob('../figures/hottake/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const U = (name: string) => assetUrls[`../figures/hottake/${name}`]
const s = computed(() => props.step)

// geodata database: left (steps 0–1), centre (steps 2–3), gone (step 4)
const db = computed(() => s.value <= 1 ? { x: 40, y: 72, o: 1 } : { x: 340, y: 62, o: s.value >= 4 ? 0 : 1 })
const stack = [
  { src: 'vector-buildings.png', x: 74, y: 95, w: 63, h: 58 },
  { src: 'raster-aerial.png', x: 64, y: 109, w: 59, h: 58 },
  { src: 'raster-sentinel.png', x: 44, y: 123, w: 61, h: 58 },
  { src: 'sar-complex.png', x: 27, y: 137, w: 62, h: 59 },
  { src: 'lidar-tracks.jpg', x: 12, y: 151, w: 62, h: 56 },
]
// kinds of geodata: next to the database (steps 0–1), at the right with an example each (steps 2–4)
const kinds = [
  ['vector data', '(e.g., buildings)'],
  ['raster data', '(at various res.)'],
  ['complex numbers', '(phase & amplitude)'],
  ['point tracks', '(e.g., from lidar)'],
]
const kindPos = computed(() => s.value <= 1
  ? { x: 218, ys: [73, 126, 185, 244] }
  : { x: 786, ys: [52, 115, 182, 248] })
const examples = ['vector-buildings.png', 'raster-sentinel.png', 'sar-complex.png', 'lidar-tracks.jpg']
const exampleYs = [44, 108, 172, 238]
const rowY = exampleYs.map(y => y + 29) // centre of each example row

// connectors: Earth → (database | network) → each example
const earth = { x: 40, y: 92, d: 177 }
const connectors = computed(() => {
  const x0 = earth.x + earth.d, y0 = earth.y + earth.d / 2
  const mid = 640
  return rowY.map(y => `M${x0} ${y0} H${mid - 12} Q${mid} ${y0} ${mid} ${y0 + Math.sign(y - y0) * 12} V${y - Math.sign(y - y0) * 12} Q${mid} ${y} ${mid + 12} ${y} H691`)
})

// step 1: the "foundation model" pipeline
const cubeYs = [52, 140, 228]
const encYs = [112, 156, 204, 248]
</script>

<template>
  <div class="gs-box" :style="{ width: `${W * scale}px`, height: `${H * scale}px` }">
    <div class="gs" :style="{ width: `${W}px`, height: `${H}px`, transform: `scale(${scale})` }">
      <!-- step 0: the Minecraft world -->
      <img class="gs-round gs-fade" :class="{ off: s !== 0 }" :src="U(`minecraft-earth.jpg`)" alt="The Earth built from cubes, like a Minecraft world" style="left: 620px; top: 52px; width: 272px; height: 272px">

      <!-- step 1: data cubes → one encoder/tokenizer each → "foundation" models -->
      <div class="gs-fade" :class="{ off: s !== 1 }">
        <div v-for="(y, i) in cubeYs" :key="y" class="gs-cube" :style="{ left: '450px', top: `${y}px`, transitionDelay: `${s === 1 ? 0.3 * i : 0}s` }">
          <svg viewBox="0 0 84 76" aria-hidden="true">
            <path class="gs-cube-top" d="M2 16 L18 2 H82 L66 16 Z" />
            <path class="gs-cube-side" d="M66 16 L82 2 V60 L66 74 Z" />
            <rect class="gs-cube-front" x="2" y="16" width="64" height="58" rx="2" />
          </svg>
          <span>Data<br>Cube</span>
        </div>
        <template v-for="(y, i) in encYs" :key="i">
          <div class="gs-arrow" :style="{ left: '557px', top: `${y}px`, width: '130px' }" />
          <div class="gs-enc" :style="{ left: '557px', top: `${y - 24}px` }">Encoder/Tokenizer</div>
        </template>
        <div class="gs-fm" style="left: 738px; top: 92px; width: 172px; height: 168px">
          <img :src="U(`robot.svg`)" alt="" class="gs-robot">
          <span>Geospatial AI “Foundation” Models</span>
          <img :src="U(`robot.svg`)" alt="" class="gs-robot">
        </div>
      </div>

      <!-- steps 2–4: connectors from the continuous world to the samples -->
      <svg class="gs-lines" :class="{ drawn: s >= 2 }" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
        <path v-for="(d, i) in connectors" :key="i" :d="d" pathLength="1" :style="{ transitionDelay: `${s >= 2 ? 0.6 + 0.2 * i : 0}s` }" />
      </svg>
      <img v-for="(src, i) in examples" :key="src" class="gs-thumb" :class="{ off: s < 2 }" :src="U(`${src}`)" alt="" :style="{ left: '691px', top: `${exampleYs[i]}px`, transitionDelay: `${s >= 2 ? 1.0 + 0.2 * i : 0}s` }">
      <img class="gs-earth" :class="{ off: s < 2 }" :src="U(`earth.png`)" alt="The Earth – a continuous world" :style="{ left: `${earth.x}px`, top: `${earth.y}px`, width: `${earth.d}px`, height: `${earth.d}px` }">

      <!-- step 3: location is the key -->
      <div class="gs-fade" :class="{ off: s < 3 }">
        <img v-for="(y, i) in rowY" :key="i" class="gs-pin" :src="U(`marker-small.svg`)" alt="" :style="{ left: '701px', top: `${y - 44}px` }">
        <img class="gs-marker" :src="U(`marker.svg`)" alt="" :style="{ left: `${earth.x + 46}px`, top: `${earth.y + 20}px` }">
        <div class="gs-coords" :style="{ left: `${earth.x}px`, top: `${earth.y + earth.d + 10}px` }">longitude, latitude, radius, time</div>
      </div>
      <!-- "Location is the primary key to join all geodata" is the slide subtitle at step 3 -->

      <!-- step 4: one location encoder instead of the database -->
      <div class="gs-net gs-fade" :class="{ off: s < 4 }" style="left: 336px; top: 58px; width: 231px; height: 229px">
        <img class="gs-net-map" :src="U(`location-encoder-map.png`)" alt="">
        <span>Location Encoder<br>Neural Network</span>
        <svg viewBox="0 0 231 229" aria-hidden="true">
          <g class="gs-nn">
            <line v-for="(e, i) in [[48, 118, 101, 95], [48, 118, 101, 127], [48, 118, 101, 159], [48, 118, 101, 191], [48, 144, 101, 95], [48, 144, 101, 127], [48, 144, 101, 159], [48, 144, 101, 191], [48, 170, 101, 95], [48, 170, 101, 127], [48, 170, 101, 159], [48, 170, 101, 191], [101, 95, 157, 95], [101, 95, 157, 127], [101, 95, 157, 159], [101, 95, 157, 191], [101, 127, 157, 95], [101, 127, 157, 127], [101, 127, 157, 159], [101, 127, 157, 191], [101, 159, 157, 95], [101, 159, 157, 127], [101, 159, 157, 159], [101, 159, 157, 191], [101, 191, 157, 95], [101, 191, 157, 127], [101, 191, 157, 159], [101, 191, 157, 191], [157, 95, 204, 144], [157, 127, 204, 144], [157, 159, 204, 144], [157, 191, 204, 144]]" :key="i" :x1="e[0]" :y1="e[1]" :x2="e[2]" :y2="e[3]" />
            <circle v-for="(n, i) in [[48, 118], [48, 144], [48, 170], [101, 95], [101, 127], [101, 159], [101, 191], [157, 95], [157, 127], [157, 159], [157, 191], [204, 144]]" :key="`n${i}`" :cx="n[0]" :cy="n[1]" r="8.3" />
          </g>
        </svg>
      </div>

      <!-- geodata database (steps 0–3) -->
      <div class="gs-db" :style="{ left: `${db.x}px`, top: `${db.y}px`, opacity: db.o }">
        <svg viewBox="0 0 156 223" aria-hidden="true">
          <path d="M2 24 V199 A76 22 0 0 0 154 199 V24" />
          <ellipse cx="78" cy="24" rx="76" ry="22" />
        </svg>
        <div class="gs-db-label">geodata</div>
        <img v-for="st in stack" :key="st.src" :src="U(`${st.src}`)" alt="" :style="{ left: `${st.x}px`, top: `${st.y}px`, width: `${st.w}px`, height: `${st.h}px` }">
      </div>

      <!-- kinds of geodata -->
      <div v-for="(k, i) in kinds" :key="k[0]" class="gs-kind" :style="{ left: `${kindPos.x}px`, top: `${kindPos.ys[i]}px` }"><strong>{{ k[0] }}</strong><span>{{ k[1] }}</span></div>
    </div>
  </div>
</template>

<style scoped>
.gs-box { position: relative; margin: 0 auto; }
.gs { position: absolute; left: 0; top: 0; transform-origin: 0 0; color: #222; }
.gs > *, .gs-fade > * { position: absolute; }
.gs img { max-width: none; }
.gs-fade { left: 0; top: 0; width: 960px; height: 400px; pointer-events: none; transition: opacity 1s ease; }
.gs-fade.off { opacity: 0; }

/* Minecraft world */
.gs-round { border-radius: 50%; object-fit: cover; border: 5px solid #fff; box-shadow: 0 4px 16px rgba(0,0,0,.3); }

/* database and kinds (move between steps) */
.gs-db { width: 156px; height: 223px; transition: left 1.5s ease, top 1.5s ease, opacity 1s ease; }
.gs-db > * { position: absolute; }
.gs-db svg { left: 0; top: 0; width: 156px; height: 223px; overflow: visible; filter: drop-shadow(0 4px 10px rgba(0,0,0,.25)); }
.gs-db svg path { fill: var(--bonn-muted, #5f625f); stroke: #fff; stroke-width: 2.5; }
.gs-db svg ellipse { fill: #80837f; stroke: #fff; stroke-width: 2.5; }
.gs-db-label { left: 0; right: 0; top: 48px; text-align: center; font-size: 24px; font-weight: 700; color: #fff; }
.gs-db img, .gs-thumb { object-fit: cover; border: 2px solid #fff; border-radius: 4px; box-shadow: 0 2px 6px rgba(0,0,0,.35); }
.gs-thumb { width: 62px; height: 58px; transition: opacity .8s ease; }
.gs-thumb.off { opacity: 0; }
.gs-kind { display: flex; flex-direction: column; padding: 3px 12px 4px 10px; border-left: 5px solid var(--bonn-blue, #00457c); border-radius: 0 8px 8px 0; background: #eef3f8; white-space: nowrap; line-height: 1.15; transition: left 1.5s ease, top 1.5s ease; }
.gs-kind strong { font-size: 19px; color: var(--bonn-blue, #00457c); }
.gs-kind span { font-size: 15px; color: var(--bonn-muted, #5f625f); }

/* step 1 pipeline */
.gs-cube { width: 84px; height: 76px; transition: opacity .8s ease; }
.gs-cube svg { position: absolute; inset: 0; width: 100%; height: 100%; filter: drop-shadow(0 3px 6px rgba(0,0,0,.2)); }
.gs-cube-top { fill: #fdd65e; }
.gs-cube-side { fill: #d99c00; }
.gs-cube-front { fill: var(--bonn-yellow, #fcba00); }
.gs-cube span { position: absolute; left: 2px; top: 16px; width: 64px; height: 58px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 17px; font-weight: 700; line-height: 1.1; }
.gs-arrow { height: 4px; border-radius: 2px; background: var(--bonn-blue, #00457c); }
.gs-arrow::after { content: ""; position: absolute; right: -4px; top: -6px; border: 8px solid transparent; border-left: 13px solid var(--bonn-blue, #00457c); border-right-width: 0; }
.gs-enc { width: 139px; font-size: 16px; font-weight: 700; text-align: center; color: var(--bonn-blue, #00457c); }
.gs-fm { display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 10px; box-sizing: border-box; border-radius: 18px; background: var(--bonn-muted, #5f625f); box-shadow: 0 4px 14px rgba(0,0,0,.25); text-align: center; font-size: 21px; font-weight: 700; line-height: 1.15; color: #fff; }
.gs-robot { width: 42px; height: 42px; }

/* steps 2–4: continuous world */
.gs-lines { left: 0; top: 0; width: 960px; height: 400px; overflow: visible; }
.gs-lines path { fill: none; stroke: var(--bonn-blue, #00457c); stroke-width: 3; stroke-linejoin: round; opacity: .45; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 1.5s ease; }
.gs-lines.drawn path { stroke-dashoffset: 0; }
.gs-earth { border-radius: 50%; box-shadow: 0 6px 20px rgba(0,69,124,.35); transition: transform 1.5s ease, opacity 1.5s ease; }
.gs-earth.off { opacity: 0; transform: translateX(-120px); }
.gs-pin { width: 44px; height: 44px; filter: drop-shadow(0 2px 3px rgba(0,0,0,.4)); }
.gs-marker { width: 85px; height: 85px; filter: drop-shadow(0 3px 4px rgba(0,0,0,.45)); }
.gs-coords { width: 177px; height: 48px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; text-align: center; padding: 2px 8px; border-radius: 12px; background: var(--bonn-yellow, #fcba00); box-shadow: 0 2px 8px rgba(0,0,0,.2); font-size: 17px; font-weight: 700; line-height: 1.1; }
.gs-key { display: flex; align-items: center; justify-content: center; gap: 16px; border-radius: 14px; background: linear-gradient(90deg, var(--bonn-muted, #5f625f), var(--bonn-blue, #00457c) 45%); box-shadow: 0 4px 14px rgba(0,0,0,.25); color: #fff; font-size: 22px; font-weight: 700; white-space: nowrap; }
.gs-key > .gs-key-arrow { position: static; flex: none; }
.gs-key-arrow { width: 40px; height: 30px; background: var(--bonn-yellow, #fcba00); clip-path: polygon(0 25%, 60% 25%, 60% 0, 100% 50%, 60% 100%, 60% 75%, 0 75%); }

/* step 4: location encoder */
.gs-net { box-sizing: border-box; padding-top: 10px; border-radius: 18px; background: var(--bonn-blue, #00457c); box-shadow: 0 4px 14px rgba(0,0,0,.25); color: #fff; text-align: center; font-size: 21px; font-weight: 700; line-height: 1.15; }
.gs-net span { position: relative; display: block; }
.gs-net-map { position: absolute; left: 42px; top: 67px; width: 152px; height: 150px; border-radius: 50%; object-fit: cover; opacity: .55; }
.gs-net svg { position: absolute; left: 0; top: 0; width: 231px; height: 229px; }
.gs-nn line { stroke: #e8e8e8; stroke-width: 1.6; opacity: .85; }
.gs-nn circle { fill: var(--bonn-muted, #5f625f); stroke: #e8e8e8; stroke-width: 2; }
</style>
