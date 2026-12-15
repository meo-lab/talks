<script setup lang="ts">
// Our world → geodata → models of our world → informed decisions, built up over three clicks.
// step 0: only the globe ("Our world")
// step 1: an arrow grows from the globe, geodata appears at its tip (geodata)
// step 2: the arrow grows on to the models of our world (models)
// step 3: the arrow grows on and "Informed decisions" appears at the end
// step 4: a box marks geodata + models as the core research of the MEO Lab
// arrows end just before the node they point at, nothing overlaps them
import { computed } from 'vue'

const props = withDefaults(defineProps<{ step?: number }>(), { step: 0 })

// geometry in px inside a 900 × 350 stage, axis at y = 115 (Lüneburg: wider, with bullet lists below the nodes)
const AXIS = 115
const GAP = 12  // space between an arrow and the thing it points at
const HEAD = 16 // arrowhead length, drawn beyond the end of a segment
const globe = computed(() => ({ cx: 75, d: 150 }))
const geodata = { left: 190, width: 230, visLeft: 240, visRight: 370 } // node box and the visible stack
const model = { left: 440, width: 230, visLeft: 495, visRight: 615 }   // node box and the visible model box
const decisions = { left: 690, width: 210, visLeft: 740, visRight: 850 }

const segments = computed(() => {
  const start = globe.value.cx + globe.value.d / 2 + GAP
  const end = (x: number) => x - GAP - HEAD
  // each segment grows from its start point when its step is reached
  const grow = (from: number, to: number, from_step: number) =>
    props.step >= from_step ? { from, to, show: true } : { from, to: from, show: false }
  return [
    grow(start, end(geodata.visLeft), 1),            // our world → geodata
    grow(geodata.visRight + GAP, end(model.visLeft), 2), // geodata → models
    grow(model.visRight + GAP, end(decisions.visLeft), 3), // models → informed decisions
  ]
})
</script>

<template>
  <div class="w2d" :style="{ '--axis': `${AXIS}px`, '--label': `${AXIS - globe.d / 2 - 28}px` }">
    <div
      v-for="(s, i) in segments"
      :key="i"
      class="w2d-arrow"
      :class="{ 'is-hidden': !s.show }"
      :style="{ left: `${s.from}px`, width: `${Math.max(0, s.to - s.from)}px` }"
    />

    <div class="w2d-globe" :style="{ left: `${globe.cx - globe.d / 2}px`, width: `${globe.d}px`, height: `${globe.d}px`, top: `${AXIS - globe.d / 2}px` }">
      <div class="w2d-globe-clip">
        <!-- EPIC disk fills 890/1080 of the video frame: scale the video so the disk exactly fills the circle -->
        <video src="../figures/act1/epic-rotating-earth.mp4" autoplay muted loop playsinline preload="auto" aria-label="The Earth rotating, from DSCOVR EPIC images of 21 June 2026" />
      </div>
      <span class="w2d-label w2d-label-above">Our world</span>
    </div>

    <div class="w2d-node w2d-geodata" :class="{ 'is-hidden': step < 1 }" :style="{ left: `${geodata.left}px`, width: `${geodata.width}px` }">
      <span class="w2d-label">Geodata</span>
      <div class="w2d-stack">
        <img src="../figures/course-introduction/image28.png" alt="Geospatial image tile" />
        <img src="../figures/course-introduction/image29.png" alt="Additional geospatial observations" />
        <img src="../figures/course-introduction/image30.png" alt="Geospatial data layer" />
        <div class="w2d-db"><carbon-data-base /></div>
      </div>
      <ul class="w2d-list">
        <li>1,000+ Earth observation satellites in orbit</li>
        <li>49 PB of Sentinel-2 data in the archive</li>
        <li>Retrieved within seconds with today's data infrastructure</li>
      </ul>
    </div>

    <div class="w2d-node w2d-model" :class="{ 'is-hidden': step < 2 }" :style="{ left: `${model.left}px`, width: `${model.width}px` }">
      <span class="w2d-label">Models</span>
      <div class="w2d-model-box"><carbon-machine-learning-model /></div>
      <ul class="w2d-list">
        <li>Classic feature engineering and machine learning</li>
        <li>Supervised deep learning</li>
        <li>Self-supervised learning and foundation models</li>
        <li><strong>Now: geospatial Earth embeddings</strong></li>
      </ul>
    </div>

    <div class="w2d-core" :class="{ 'is-hidden': step < 4 }" :style="{ left: `${geodata.left - 16}px`, width: `${model.left + model.width - geodata.left + 24}px` }">
      <span class="w2d-core-label">Core research of the MEO Lab</span>
    </div>

    <div class="w2d-node w2d-decisions" :class="{ 'is-hidden': step < 3 }" :style="{ left: `${decisions.left}px`, width: `${decisions.width}px` }">
      <span class="w2d-label">Informed decisions</span>
      <div class="w2d-decisions-box"><carbon-direction-fork /></div>
      <ul class="w2d-list">
        <li>Deforestation</li>
        <li>Policy</li>
        <li>Agricultural economics</li>
        <li>Climate change</li>
        <li>Urbanization</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
/* Lüneburg: centred on the slide, not on the content box that starts at the title */
.w2d { position: relative; width: 900px; height: 350px; left: 50%; margin-left: -450px; }
.w2d > * { transition: left .8s ease, top .8s ease, width .8s ease, height .8s ease, opacity .5s ease; }
.is-hidden { opacity: 0; pointer-events: none; }

.w2d-arrow { position: absolute; top: calc(var(--axis) - 5px); height: 10px; background: var(--bonn-blue); }
.w2d-arrow::after { content: ""; position: absolute; right: -14px; top: -9px; border: 14px solid transparent; border-left: 16px solid var(--bonn-blue); border-right-width: 0; }
.w2d-arrow:not(.is-hidden) { opacity: 1; }

.w2d-globe { position: absolute; z-index: 2; }
.w2d-globe-clip { position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: 50%; background: #000; box-shadow: 0 4px 14px rgba(0,0,0,.3); }
.w2d-globe-clip video { position: absolute; left: 50%; top: 50%; width: calc(100% * 1080 / 890); height: calc(100% * 1080 / 890); max-width: none; transform: translate(-50%, -50%); object-fit: cover; }

.w2d-node { position: absolute; top: 0; height: calc(2 * var(--axis)); z-index: 2; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
.w2d-node.is-hidden { transform: translateY(12px); }
.w2d-node { transform: none; transition: opacity .5s ease .55s, transform .5s ease .55s; }
.w2d-node.is-hidden { transition-delay: 0s; }

.w2d-label { color: var(--bonn-blue); font-size: 1.05rem; font-weight: 700; text-align: center; line-height: 1.15; white-space: nowrap; }
/* all labels share one line: 118 px above the axis (clears the globe, radius 90) */
.w2d-node > .w2d-label { position: absolute; top: var(--label); left: 50%; transform: translateX(-50%); }
.w2d-label-above { position: absolute; left: 50%; top: -28px; transform: translateX(-50%); }
.w2d-tag { padding: 2px 10px; border-radius: 99px; background: var(--bonn-yellow); color: #222; font-size: .62rem; font-weight: 700; letter-spacing: .04em; white-space: nowrap; }

.w2d-stack { position: relative; width: 130px; height: 120px; }
.w2d-stack img { position: absolute; width: 82px; height: 82px; max-width: none; object-fit: cover; border: 2px solid #fff; box-shadow: 0 2px 6px rgba(0,0,0,.25); }
.w2d-stack img:nth-child(1) { left: 0; top: 0; }
.w2d-stack img:nth-child(2) { left: 22px; top: 16px; }
.w2d-stack img:nth-child(3) { left: 44px; top: 32px; }
.w2d-db { position: absolute; right: -4px; bottom: -6px; display: flex; align-items: center; justify-content: center; width: 46px; height: 46px; border-radius: 50%; background: var(--bonn-blue); color: #fff; font-size: 1.6rem; box-shadow: 0 2px 6px rgba(0,0,0,.25); }

.w2d-model-box { display: flex; align-items: center; justify-content: center; width: 120px; height: 120px; border-radius: 14px; background: #5f625f; color: #fff; font-size: 4rem; box-shadow: 0 2px 8px rgba(0,0,0,.25); }

.w2d-decisions-box { display: flex; align-items: center; justify-content: center; width: 110px; height: 110px; border-radius: 14px; background: var(--bonn-blue); color: #fff; font-size: 3.8rem; box-shadow: 0 2px 8px rgba(0,0,0,.25); }
.w2d-list { position: absolute; top: calc(var(--axis) + 78px); left: 0; right: 0; margin: 0; padding-left: 1.1em; font-size: .72rem; line-height: 1.3; color: #333; }
.w2d-list li { margin: 0 0 3px; }
.w2d-core { position: absolute; top: -4px; bottom: 22px; z-index: 1; border: 3px dashed var(--bonn-yellow); border-radius: 16px; transition: opacity .5s ease; }
.w2d-core-label { position: absolute; top: -13px; left: 50%; transform: translateX(-50%); padding: 2px 12px; border-radius: 99px; background: var(--bonn-yellow); color: #222; font-size: .68rem; font-weight: 700; white-space: nowrap; }
.w2d-list strong { color: var(--bonn-blue); }
</style>
