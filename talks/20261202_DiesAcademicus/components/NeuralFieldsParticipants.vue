<script setup lang="ts">
// Participants of the Neural Earth Fields hackathon (neuralearthfields.github.io): carousel with the
// twelve participants + the website's map of Europe with a line from each institution to Bonn.
// Hovering a card (or a dot on the map) highlights that participant's line to Bonn, as on the website.
import { onMounted, ref, watch } from 'vue'
import people from '../figures/act5/participants.json'
import mapSvg from '../figures/act5/participants-map.svg?raw'

const photos = import.meta.glob('../figures/act5/participants/*.jpg', { eager: true, import: 'default' }) as Record<string, string>
const list = people.map(p => ({ ...p, src: photos[`../figures/act5/participants/${p.photo}`] }))

const active = ref<string | null>(null) // hovered or clicked participant id
const mapEl = ref<HTMLDivElement>()

function highlight() {
  const root = mapEl.value?.querySelector('svg'); if (!root) return
  root.classList.toggle('has-active', !!active.value)
  root.querySelectorAll('[data-participant]').forEach(el => el.classList.toggle('is-active', el.getAttribute('data-participant') === active.value))
}
watch(active, highlight)
onMounted(() => {
  highlight()
  mapEl.value?.querySelectorAll('.map-site').forEach((el) => {
    const id = el.getAttribute('data-participant')
    el.addEventListener('mouseenter', () => { active.value = id })
    el.addEventListener('mouseleave', () => { active.value = null })
  })
})
</script>

<template>
  <div class="nef">
    <div class="nef-grid">
      <div v-for="p in list" :key="p.id" class="nef-card" :class="{ on: active === p.id }" @mouseenter="active = p.id" @mouseleave="active = null">
        <img class="nef-photo" :src="p.src" :alt="p.name" />
        <div class="nef-txt">
          <div class="nef-name">{{ p.name }}</div>
          <div class="nef-place">{{ p.place }}</div>
        </div>
      </div>
    </div>
    <div ref="mapEl" class="nef-map" v-html="mapSvg" />
  </div>
</template>

<style scoped>
.nef { display: grid; grid-template-columns: 1.15fr 1fr; gap: 22px; align-items: stretch; height: 100%; }
.nef-grid { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 1fr; gap: 8px; }
.nef-card { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 10px; background: #f3f6f9; border: 1.5px solid transparent; transition: border-color .15s, background .15s; min-width: 0; }
.nef-card.on { border-color: #ff7900; background: #fff4ea; }
.nef-photo { flex: 0 0 auto; width: 42px; height: 42px; border-radius: 50%; object-fit: cover; object-position: center top; border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.2); }
.nef-txt { min-width: 0; }
.nef-name { font-size: .66rem; font-weight: 700; line-height: 1.2; color: var(--bonn-blue, #00457c); }
.nef-place { font-size: .56rem; line-height: 1.25; color: var(--bonn-muted, #666); }
.nef-map { min-height: 0; display: flex; align-items: center; justify-content: center; }
.nef-map :deep(svg) { display: block; width: auto; height: 100%; max-width: 100%; border-radius: 10px; background: #eef3f8; }
.nef-map :deep(.map-country) { fill: #ffffff; stroke: #c3d0dc; stroke-width: .6; }
.nef-map :deep(.map-country--active) { fill: #d5e5f4; stroke: #8fb1d1; }
.nef-map :deep(.map-link) { fill: none; stroke: var(--bonn-blue, #00457c); stroke-width: 1.2; opacity: .55; transition: opacity .2s; }
.nef-map :deep(.map-link--offmap) { stroke-dasharray: 4 4; }
.nef-map :deep(.map-hit) { fill: transparent; }
.nef-map :deep(.map-dot) { fill: var(--bonn-blue, #00457c); }
.nef-map :deep(.map-site) { cursor: pointer; }
.nef-map :deep(.map-arrow) { fill: #ff7900; }
.nef-map :deep(.map-bonn__halo) { fill: rgba(255, 121, 0, .2); }
.nef-map :deep(.map-bonn__dot) { fill: #ff7900; }
.nef-map :deep(.map-label) { fill: #5b6b7a; font-size: 11px; font-weight: 600; }
.nef-map :deep(.map-label--offmap) { fill: var(--bonn-blue, #00457c); }
.nef-map :deep(.map-label--bonn) { fill: #ff7900; font-size: 14px; font-weight: 700; }
.nef-map :deep(.has-active .map-link) { opacity: .25; }
.nef-map :deep(.has-active .map-link.is-active) { opacity: 1; stroke: #ff7900; stroke-width: 2.4; marker-end: url(#map-arrow); }
.nef-map :deep(.map-site.is-active .map-dot) { fill: #ff7900; r: 5; }
.nef-map :deep(.map-site.is-active .map-label--offmap) { fill: #ff7900; }
</style>
