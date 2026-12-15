<script setup lang="ts">
// Explicit discrete geospatial database  ──encode──▶  geospatial implicit neural representation (INR).
// Drawn on a 1300 x 640 canvas and scaled to the slide (prop `scale`).
import { computed } from 'vue'

const props = withDefaults(defineProps<{ scale?: number }>(), { scale: 0.4 })

// neural network: input (lon, lat, …) → two hidden layers → value
const layers = [
  [{ x: 90, y: 150 }, { x: 90, y: 200 }, { x: 90, y: 250 }],
  [{ x: 190, y: 110 }, { x: 190, y: 170 }, { x: 190, y: 230 }, { x: 190, y: 290 }],
  [{ x: 295, y: 110 }, { x: 295, y: 170 }, { x: 295, y: 230 }, { x: 295, y: 290 }],
  [{ x: 372, y: 200 }],
]
const edges = computed(() => layers.slice(0, -1).flatMap((l, i) => l.flatMap(a => layers[i + 1].map(b => ({ a, b })))))
const nodes = layers.flat()
</script>

<template>
  <div class="ps-box" :style="{ width: `${1300 * props.scale}px`, height: `${640 * props.scale}px` }">
  <div class="ps" :style="{ transform: `scale(${props.scale})` }">
    <!-- left: explicit discrete geospatial database -->
    <div class="ps-card ps-db">
      <div class="ps-card-title">Explicit discrete<br>Geospatial Database</div>
      <svg class="ps-cyl" viewBox="0 0 300 290" aria-hidden="true">
        <g fill="none" stroke="#fff" stroke-width="4.5">
          <ellipse cx="150" cy="48" rx="144" ry="44" />
          <path d="M6 48 V240 A144 44 0 0 0 294 240 V48" />
        </g>
        <text class="ps-rot" transform="translate(28 228) rotate(-90)">geospatial</text>
        <text class="ps-rot" transform="translate(54 228) rotate(-90)">primitives</text>
        <!-- point -->
        <circle cx="150" cy="122" r="13" fill="#fff" />
        <!-- line -->
        <g stroke="#fff" stroke-width="5" fill="#fff"><line x1="82" y1="166" x2="126" y2="150" /><circle cx="82" cy="166" r="9" /><circle cx="126" cy="150" r="9" /></g>
        <!-- polygon -->
        <g stroke="#fff" stroke-width="5" fill="#fff" stroke-linejoin="round"><path d="M160 172 L140 192 L175 197 Z" /><circle cx="160" cy="172" r="9" /><circle cx="140" cy="192" r="9" /><circle cx="175" cy="197" r="9" /></g>
        <!-- raster: 3x3 grid in perspective -->
        <g transform="translate(130 210) matrix(1 0.42 -1 0.42 0 0)" fill="none" stroke="#fff" stroke-width="3.2" stroke-linejoin="round">
          <rect x="0" y="0" width="66" height="66" />
          <path d="M22 0 V66 M44 0 V66 M0 22 H66 M0 44 H66" />
        </g>
        <text class="ps-prim" x="195" y="122">point</text>
        <text class="ps-prim" x="195" y="160">line</text>
        <text class="ps-prim" x="195" y="198">polygon</text>
        <text class="ps-prim" x="195" y="246">raster</text>
      </svg>
      <img class="ps-earth ps-earth-voxel" src="../figures/inr/voxel-earth.webp" alt="Earth built from blocks: a discrete representation">
    </div>

    <!-- middle: arrow -->
    <svg class="ps-arrow" viewBox="0 0 330 270" aria-hidden="true">
      <defs>
        <linearGradient id="ps-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stop-color="#5f625f" />
          <stop offset="1" stop-color="#00457c" />
        </linearGradient>
      </defs>
      <path d="M0 68 H200 V0 L325 135 L200 270 V202 H0 Z" fill="url(#ps-grad)" />
      <text x="150" y="152" text-anchor="middle" class="ps-arrow-label">encode</text>
    </svg>

    <!-- right: geospatial implicit neural representation -->
    <div class="ps-right">
      <div class="ps-card ps-inr">
        <div class="ps-card-title">Geospatial Implicit<br>Neural Representation<br>(INR)</div>
        <div class="ps-net">
          <img class="ps-net-globe" src="../figures/inr/embedding-globe.webp" alt="">
          <svg viewBox="0 0 440 400" aria-hidden="true">
            <g stroke="#e8e8e8" stroke-width="3.5" opacity=".85">
              <line v-for="(e, i) in edges" :key="i" :x1="e.a.x" :y1="e.a.y" :x2="e.b.x" :y2="e.b.y" />
            </g>
            <circle v-for="(n, i) in nodes" :key="i" :cx="n.x" :cy="n.y" r="16" fill="#5f625f" stroke="#e8e8e8" stroke-width="4" />
            <text class="ps-rot ps-io" transform="translate(36 258) rotate(-90)">coordinates</text>
            <text class="ps-rot ps-io" transform="translate(412 230) rotate(-90)">value</text>
          </svg>
        </div>
        <img class="ps-earth ps-earth-real" src="../figures/inr/earth.webp" alt="Photograph-like Earth: a continuous representation">
      </div>
    </div>
  </div>
  </div>
</template>

<style scoped>
.ps-box { position: relative; }
.ps { position: absolute; left: 0; top: 0; width: 1300px; height: 640px; transform-origin: 0 0; font-family: inherit; }
.ps > *, .ps-right > * { position: absolute; }

.ps-card { width: 440px; height: 525px; border-radius: 24px; color: #fff; }
.ps-card-title { position: absolute; left: 0; right: 0; top: 18px; text-align: center; font-size: 37px; font-weight: 700; line-height: 1.22; }
.ps-db { left: 0; top: 0; background: var(--bonn-muted, #5f625f); }
.ps-inr { left: 770px; top: 0; background: var(--bonn-blue, #00457c); }

.ps-cyl { position: absolute; left: 66px; top: 178px; width: 300px; height: 290px; overflow: visible; }
.ps-rot { fill: #fff; font-size: 21px; }
.ps-prim { fill: #fff; font-size: 22px; font-weight: 700; }

.ps-earth { position: absolute; border-radius: 50%; border: 6px solid #fff; box-shadow: 0 4px 14px rgba(0,0,0,.35); object-fit: cover; }
.ps-earth-voxel { left: 340px; top: 420px; width: 186px; height: 186px; }
.ps-earth-real { left: 320px; top: 420px; width: 186px; height: 186px; background: #fff; }

.ps-arrow { left: 440px; top: 140px; width: 330px; height: 270px; }
.ps-arrow-label { fill: #fff; font-size: 50px; font-weight: 600; }

.ps-net { position: absolute; left: 10px; top: 140px; width: 440px; height: 400px; }
.ps-net-globe { position: absolute; left: 75px; top: 45px; width: 290px; height: 290px; border-radius: 50%; opacity: .55; background: rgba(255,255,255,.25); }
.ps-net svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ps-io { font-size: 22px; }
</style>
