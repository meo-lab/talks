<script setup lang="ts">
// Explicit vs. implicit Earth embeddings – converted from Presentation3.pptx (slide 1) to SVG by
// scratch/pptx2svg.py: shapes, isometric layer stacks, duotone images and equation fallbacks as in PowerPoint.
// Inlined (not <img>) so the text uses the slide font; image file names are mapped to Vite URLs.
import svg from '../figures/embeddings/explicit-implicit.svg?raw'
import brain from '../figures/icon-brain.svg?url'
import map from '../figures/icon-map.svg?url'

const imgs = import.meta.glob('../figures/embeddings/explicit-implicit-img*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const html = svg
  .replace(/href="(explicit-implicit-img\d+\.png)"/g, (_, f) => `href="${imgs[`../figures/embeddings/${f}`]}"`)
  .replace('href="ICON_BRAIN"', `href="${brain}"`)
  .replace('href="ICON_MAP"', `href="${map}"`)
</script>

<template>
  <div class="eif" v-html="html" />
</template>

<style scoped>
.eif { width: 100%; }
.eif :deep(svg) { display: block; width: 100%; height: auto; overflow: visible; }
</style>
