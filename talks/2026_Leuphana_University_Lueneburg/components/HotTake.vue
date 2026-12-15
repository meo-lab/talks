<script setup lang="ts">
// Diagrams of the "Hot Take: Why do foundation models fail?" slides (Open Earth Monitor – Global
// Workshop 2026, Hot_Take.pptx, slides 2–5), redrawn from the PowerPoint shape positions.
// Coordinates are those of the 960 × 540 PowerPoint slide, shifted up by 90 px (the stage starts
// below the title); the stage is scaled to the slide with `scale`.
//   view 'blocks'   – slide 2: the Earth in discrete "Minecraft" blocks (Lüneburg: geodata left, Minecraft world right)
//   view 'encoders' – slide 3: one encoder/tokenizer per data source
//   view 'fields'   – slide 4: the Earth as continuous geospatial fields (step 1: location as the key)
//   view 'network'  – slide 5: one location encoder network for all fields
import { computed } from 'vue'

const props = withDefaults(defineProps<{ view: 'blocks' | 'encoders' | 'fields' | 'network', step?: number, scale?: number }>(), { step: 0, scale: 0.8 })

const W = 960
const H = 420
// the encoders and blocks views have no headings in the stage (title and subtitle are on the slide): crop its empty top
const cropTop = computed(() => props.view === 'encoders' ? 105 : props.view === 'blocks' ? 85 : 0)
const F = '../figures/hottake/'

// the geodata "database": a cylinder with the stack of example data, at (x, y)
const cylinder = computed(() => ({
  blocks: { x: 60, y: 129 },
  encoders: { x: 71, y: 155 },
  fields: { x: 340, y: 98 },
  network: null,
}[props.view]))
const stack = [
  { src: 'vector-buildings.png', x: 74, y: 95, w: 63, h: 58 },
  { src: 'raster-aerial.png', x: 64, y: 109, w: 59, h: 58 },
  { src: 'raster-sentinel.png', x: 44, y: 123, w: 61, h: 58 },
  { src: 'sar-complex.png', x: 27, y: 137, w: 62, h: 59 },
  { src: 'lidar-tracks.jpg', x: 12, y: 151, w: 62, h: 56 },
]
const kinds = [
  ['vector data', '(e.g., buildings)'],
  ['raster data', '(at various res.)'],
  ['complex numbers', '(phase & amplitude)'],
  ['point tracks', '(e.g., from lidar)'],
]
const labelPos = computed(() => ({
  blocks: { x: 238, ys: [130, 183, 242, 301] },
  encoders: { x: 242, ys: [132, 184, 244, 302] },
  fields: { x: 786, ys: [98, 151, 221, 284] },
  network: { x: 786, ys: [112, 165, 235, 298] },
}[props.view]))

// right column of the field views: one example per kind of data, with a location pin
const examples = ['vector-buildings.png', 'raster-sentinel.png', 'sar-complex.png', 'lidar-tracks.jpg']
const exampleYs = computed(() => props.view === 'fields' ? [87, 151, 214, 282] : [101, 165, 228, 295])
const pinYs = computed(() => props.view === 'fields' ? [134, 190, 255, 327] : [97, 153, 217, 289])
// elbow connectors from the Earth (fields) or the network (network) to the examples
const connectors = computed(() => {
  const from = props.view === 'fields' ? { x: 218, y: 222 } : { x: 258, y: 260 }
  const ends = props.view === 'fields' ? [124, 177, 246, 310] : [137, 190, 260, 323]
  const mid = (from.x + 786) / 2
  return ends.map(y => `M${from.x} ${from.y} H${mid} V${y} H786`)
})
const earth = computed(() => props.view === 'fields' ? { x: 40, y: 120 } : { x: 81, y: 159 })

// the small neural network of the location encoder (slide 5), in stage coordinates
const layers = [
  [248.8, 274.4, 300.1].map(y => ({ x: 384, y })),
  [225.8, 257.9, 289.9, 322].map(y => ({ x: 437, y })),
  [225.8, 257.9, 289.9, 322].map(y => ({ x: 493, y })),
  [{ x: 539.6, y: 274.4 }],
]
const edges = layers.slice(0, -1).flatMap((l, i) => l.flatMap(a => layers[i + 1].map(b => ({ a, b }))))
const nodes = layers.flat()
</script>

<template>
  <div class="ht-box" :style="{ width: `${W * scale}px`, height: `${(H - cropTop) * scale}px` }">
    <div class="ht" :class="`ht-${view}`" :style="{ width: `${W}px`, height: `${H}px`, top: `${-cropTop * scale}px`, transform: `scale(${scale})` }">
      <!-- ── slide 2: the Earth in discrete "Minecraft" blocks ── -->
      <template v-if="view === 'blocks'">
        <img class="ht-round" :src="`${F}minecraft-earth.jpg`" alt="The Earth built from cubes, like a Minecraft world" style="left: 620px; top: 97px; width: 272px; height: 272px">
      </template>

      <!-- ── slide 3: one encoder per data source ── -->
      <template v-if="view === 'encoders'">
        <div v-for="y in [127, 215, 306]" :key="y" class="ht-cube" :style="{ left: '450px', top: `${y}px` }">
          <svg viewBox="0 0 84 76" aria-hidden="true">
            <path class="ht-cube-top" d="M2 16 L18 2 H82 L66 16 Z" />
            <path class="ht-cube-side" d="M66 16 L82 2 V60 L66 74 Z" />
            <rect class="ht-cube-front" x="2" y="16" width="64" height="58" rx="2" />
          </svg>
          <span>Data<br>Cube</span>
        </div>
        <template v-for="(y, i) in [189, 233, 281, 326]" :key="i">
          <div class="ht-arrow" :style="{ left: '557px', top: `${y}px`, width: '130px' }" />
          <div class="ht-enc" :style="{ left: '557px', top: `${y - 24}px` }">Encoder/Tokenizer</div>
        </template>
        <div class="ht-fm" style="left: 738px; top: 164px; width: 172px; height: 168px">
          <img :src="`${F}robot.svg`" alt="" class="ht-robot">
          <span>Geospatial AI “Foundation” Models</span>
          <img :src="`${F}robot.svg`" alt="" class="ht-robot">
        </div>
      </template>

      <!-- ── slides 4 and 5: continuous fields ── -->
      <template v-if="view === 'fields' || view === 'network'">
        <svg class="ht-lines" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
          <path v-for="(d, i) in connectors" :key="i" :d="d" />
        </svg>
        <img v-for="(src, i) in examples" :key="src" class="ht-thumb" :src="`${F}${src}`" alt="" :style="{ left: '691px', top: `${exampleYs[i]}px` }">
        <img class="ht-earth" :src="`${F}earth.png`" alt="The Earth" :style="{ left: `${earth.x}px`, top: `${earth.y}px` }">
      </template>
      <template v-if="view === 'fields'">
        <div class="ht-head ht-head-sm" style="left: 40px; top: 4px; width: 230px">our World is continuous</div>
        <div class="ht-head ht-head-sm" style="left: 318px; top: 4px; width: 250px">we sense it in discrete intervals</div>
        <div class="ht-head ht-head-sm" style="left: 600px; top: 4px; width: 360px">we should think of geodata samples from continuous geospatial fields.</div>
      </template>
      <div v-if="view === 'network' || (view === 'fields' && step >= 1)" class="ht-location" :class="{ 'ht-appear': view === 'fields' }">
        <img v-for="(y, i) in pinYs" :key="i" class="ht-pin" :src="`${F}marker-small.svg`" alt="" :style="{ left: '698px', top: `${y}px` }">
        <div class="ht-loc-label" :style="{ left: `${earth.x + 48}px`, top: `${earth.y - 29}px` }">location</div>
        <img class="ht-marker" :src="`${F}marker.svg`" alt="" :style="{ left: `${earth.x + 45}px`, top: `${earth.y + (view === 'fields' ? 53 : 2)}px` }">
        <div class="ht-coords" :style="{ left: `${earth.x}px`, top: `${earth.y + (view === 'fields' ? 128 : 77)}px` }">longitude, latitude, radius, time</div>
      </div>
      <template v-if="view === 'fields' && step >= 1">
        <div class="ht-key-arrow ht-appear" style="left: 59px; top: 359px" />
        <div class="ht-key ht-appear" style="left: 144px; top: 356px; width: 686px; height: 56px">Location and coordinates are the (primary) key to join all geodata</div>
      </template>
      <template v-if="view === 'network'">
        <div class="ht-head ht-center" style="left: 230px; top: 38px; width: 450px">A single encoder for<br>heterogeneous geospatial fields</div>
        <div class="ht-net" style="left: 336px; top: 130px; width: 231px; height: 229px"><span>Location Encoder Neural Networks</span></div>
        <img class="ht-net-map" :src="`${F}location-encoder-map.png`" alt="" style="left: 378px; top: 197px; width: 152px; height: 150px">
        <svg class="ht-lines ht-nn" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
          <line v-for="(e, i) in edges" :key="i" :x1="e.a.x" :y1="e.a.y" :x2="e.b.x" :y2="e.b.y" />
          <circle v-for="(n, i) in nodes" :key="`n${i}`" :cx="n.x" :cy="n.y" r="8.3" />
        </svg>
        <div class="ht-small ht-vert" style="left: 360px; top: 274px">coordinates</div>
        <div class="ht-small ht-vert" style="left: 556px; top: 274px">value</div>
      </template>

      <!-- the geodata database (slides 2–4) -->
      <div v-if="cylinder" class="ht-db" :style="{ left: `${cylinder.x}px`, top: `${cylinder.y}px` }">
        <svg viewBox="0 0 156 223" aria-hidden="true">
          <path d="M2 24 V199 A76 22 0 0 0 154 199 V24" />
          <ellipse cx="78" cy="24" rx="76" ry="22" />
        </svg>
        <div class="ht-db-label">geodata</div>
        <img v-for="s in stack" :key="s.src" :src="`${F}${s.src}`" alt="" :style="{ left: `${s.x}px`, top: `${s.y}px`, width: `${s.w}px`, height: `${s.h}px` }">
      </div>
      <img v-if="view === 'fields'" class="ht-round" :src="`${F}minecraft-earth.jpg`" alt="" style="left: 438px; top: 253px; width: 88px; height: 88px">

      <!-- kinds of geodata -->
      <div v-for="(k, i) in kinds" :key="k[0]" class="ht-kind" :style="{ left: `${labelPos.x}px`, top: `${labelPos.ys[i]}px` }"><strong>{{ k[0] }}</strong><span>{{ k[1] }}</span></div>
    </div>
  </div>
</template>

<style scoped>
/* colours as in DiscreteToImplicit: Bonn grey cards for discrete data, Bonn blue for networks, yellow accents */
.ht-box { position: relative; margin: 0 auto; }
.ht { position: absolute; left: 0; top: 0; transform-origin: 0 0; font-family: inherit; color: #222; }
.ht > *, .ht-location > * { position: absolute; }
.ht img { max-width: none; }
.ht-head { font-size: 26px; font-weight: 700; line-height: 1.2; color: var(--bonn-blue, #00457c); }
.ht-center { text-align: center; }
.ht-head-sm { font-size: 22px; }
.ht-round { border-radius: 50%; object-fit: cover; border: 5px solid #fff; box-shadow: 0 4px 16px rgba(0,0,0,.3); }

/* kinds of geodata: light cards with a blue edge */
.ht-kind { display: flex; flex-direction: column; padding: 3px 12px 4px 10px; border-left: 5px solid var(--bonn-blue, #00457c); border-radius: 0 8px 8px 0; background: #eef3f8; white-space: nowrap; line-height: 1.15; }
.ht-kind strong { font-size: 19px; color: var(--bonn-blue, #00457c); }
.ht-kind span { font-size: 15px; color: var(--bonn-muted, #5f625f); }

/* geodata database: grey cylinder, white text */
.ht-db { width: 156px; height: 223px; }
.ht-db > * { position: absolute; }
.ht-db svg { left: 0; top: 0; width: 156px; height: 223px; overflow: visible; filter: drop-shadow(0 4px 10px rgba(0,0,0,.25)); }
.ht-db svg path { fill: var(--bonn-muted, #5f625f); stroke: #fff; stroke-width: 2.5; }
.ht-db svg ellipse { fill: #80837f; stroke: #fff; stroke-width: 2.5; }
.ht-db-label { left: 0; right: 0; top: 48px; text-align: center; font-size: 24px; font-weight: 700; color: #fff; }
.ht-db img, .ht-thumb { object-fit: cover; border: 2px solid #fff; border-radius: 4px; box-shadow: 0 2px 6px rgba(0,0,0,.35); }
.ht-thumb { width: 62px; height: 58px; }

/* data cubes, encoders, foundation model */
.ht-cube { width: 84px; height: 76px; }
.ht-cube svg { position: absolute; inset: 0; width: 100%; height: 100%; filter: drop-shadow(0 3px 6px rgba(0,0,0,.2)); }
.ht-cube-top { fill: #fdd65e; }
.ht-cube-side { fill: #d99c00; }
.ht-cube-front { fill: var(--bonn-yellow, #fcba00); }
.ht-cube span { position: absolute; left: 2px; top: 16px; width: 64px; height: 58px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 17px; font-weight: 700; line-height: 1.1; color: #222; }
.ht-arrow { height: 4px; border-radius: 2px; background: var(--bonn-blue, #00457c); }
.ht-arrow::after { content: ""; position: absolute; right: -4px; top: -6px; border: 8px solid transparent; border-left: 13px solid var(--bonn-blue, #00457c); border-right-width: 0; }
.ht-enc { width: 139px; font-size: 16px; font-weight: 700; text-align: center; color: var(--bonn-blue, #00457c); }
.ht-fm { display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 10px; box-sizing: border-box; border-radius: 18px; background: var(--bonn-muted, #5f625f); box-shadow: 0 4px 14px rgba(0,0,0,.25); text-align: center; font-size: 21px; font-weight: 700; line-height: 1.15; color: #fff; }
.ht-robot { width: 42px; height: 42px; }

/* continuous fields */
.ht-lines { left: 0; top: 0; width: 960px; height: 420px; overflow: visible; }
.ht-lines path { fill: none; stroke: var(--bonn-blue, #00457c); stroke-width: 3; stroke-linejoin: round; opacity: .45; }
.ht-earth { width: 177px; height: 177px; border-radius: 50%; box-shadow: 0 6px 20px rgba(0,69,124,.35); }
.ht-pin { width: 44px; height: 44px; filter: drop-shadow(0 2px 3px rgba(0,0,0,.4)); }
.ht-marker { width: 85px; height: 85px; filter: drop-shadow(0 3px 4px rgba(0,0,0,.45)); }
.ht-location { left: 0; top: 0; width: 960px; height: 420px; pointer-events: none; }
.ht-loc-label { font-size: 22px; font-weight: 700; color: var(--bonn-blue, #00457c); }
.ht-coords { width: 177px; height: 48px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; text-align: center; padding: 2px 8px; border-radius: 12px; background: var(--bonn-yellow, #fcba00); box-shadow: 0 2px 8px rgba(0,0,0,.2); font-size: 17px; font-weight: 700; line-height: 1.1; color: #222; }
.ht-key-arrow { width: 68px; height: 52px; background: var(--bonn-yellow, #fcba00); clip-path: polygon(0 25%, 60% 25%, 60% 0, 100% 50%, 60% 100%, 60% 75%, 0 75%); }
.ht-key { display: flex; align-items: center; justify-content: center; white-space: nowrap; border-radius: 14px; background: linear-gradient(90deg, var(--bonn-muted, #5f625f), var(--bonn-blue, #00457c) 45%); box-shadow: 0 4px 14px rgba(0,0,0,.25); color: #fff; font-size: 21px; font-weight: 700; }

/* location encoder network: blue card as the INR in DiscreteToImplicit */
.ht-net { box-sizing: border-box; padding-top: 10px; border-radius: 18px; background: var(--bonn-blue, #00457c); box-shadow: 0 4px 14px rgba(0,0,0,.25); color: #fff; text-align: center; font-size: 21px; font-weight: 700; line-height: 1.15; }
.ht-net span { display: block; padding: 0 14px; }
.ht-net-map { border-radius: 50%; object-fit: cover; opacity: .55; }
.ht-nn line { stroke: #e8e8e8; stroke-width: 1.6; opacity: .85; }
.ht-nn circle { fill: var(--bonn-muted, #5f625f); stroke: #e8e8e8; stroke-width: 2; }
.ht-vert { transform: translate(-50%, -50%) rotate(-90deg); white-space: nowrap; }
.ht-small { font-size: 15px; color: #fff; }
.ht-appear { animation: ht-in .5s ease both; }
@keyframes ht-in { from { opacity: 0; } to { opacity: 1; } }
</style>
