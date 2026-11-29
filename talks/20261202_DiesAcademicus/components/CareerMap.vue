<script setup lang="ts">
// Map of Europe (same base map as the hackathon slide) with my career path circling in on Bonn.
// SVG generated from the country paths of figures/act5/participants-map.svg (projection fitted on the participant sites).
import mapSvg from '../figures/intro/career-map.svg?raw'
</script>

<template>
  <div class="cm" v-html="mapSvg" />
</template>

<style scoped>
.cm { height: 100%; display: flex; align-items: center; justify-content: center; }
.cm :deep(svg) { display: block; width: 100%; height: auto; max-height: 100%; border-radius: 10px; }
.cm :deep(.cm-sea) { fill: #eef3f8; }
.cm :deep(.cm-country) { fill: #fff; stroke: #c3d0dc; stroke-width: .35; }
.cm :deep(.cm-country--on) { fill: #d5e5f4; stroke: #8fb1d1; }
.cm :deep(.cm-stay) { fill: none; stroke: #5b6b7a; stroke-width: .7; stroke-dasharray: 2.5 1.8; }
.cm :deep(.cm-arrowhead) { fill: #5b6b7a; }
.cm :deep(.cm-stay-dot) { fill: #5b6b7a; }
.cm :deep(.cm-stay-label) { fill: #5b6b7a; font-size: 5.6px; font-weight: 600; font-style: italic; }
.cm :deep(.cm-route) { fill: none; stroke: var(--bonn-blue, #00457c); stroke-width: 2; stroke-linecap: round; }
.cm :deep(.cm-route--last) { stroke: #ff7900; }
.cm :deep(.cm-arrowhead-main) { fill: #ff7900; }
.cm :deep(.cm-dot-small) { fill: var(--bonn-blue, #00457c); }
.cm :deep(.cm-station circle) { fill: var(--bonn-blue, #00457c); stroke: #fff; stroke-width: 1; }
.cm :deep(.cm-station text) { fill: #fff; font-size: 6.2px; font-weight: 700; text-anchor: middle; }
.cm :deep(.cm-station--bonn circle) { fill: #ff7900; }
.cm :deep(.cm-bonn-halo) { fill: rgba(255, 121, 0, .22); }
.cm :deep(.cm-label) { fill: var(--bonn-blue, #00457c); font-size: 6.6px; font-weight: 700; paint-order: stroke; stroke: rgba(255,255,255,.85); stroke-width: 1.6px; }
.cm :deep(.cm-label--bonn) { fill: #ff7900; font-size: 9px; }
.cm :deep(.cm-sub) { fill: #5b6b7a; font-size: 5.2px; font-weight: 600; paint-order: stroke; stroke: rgba(255,255,255,.85); stroke-width: 1.4px; }
.cm :deep(.cm-sub--bonn) { fill: #ff7900; }
</style>
