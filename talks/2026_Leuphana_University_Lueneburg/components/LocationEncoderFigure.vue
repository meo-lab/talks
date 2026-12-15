<script setup lang="ts">
// Key figures of the two location-encoder papers, rebuilt from the papers' own figure SVGs
// (graphics cut out of the arXiv figures, TeX text replaced by slide text):
//   mode 'sh'      – Rußwurm et al., ICLR 2024 (arXiv:2310.06743), Fig. 2a + 2b joined:
//                    weights × spherical-harmonic basis functions, summed; more basis functions (L)
//                    → finer resolution, a deeper network (SIREN) → sharper still
//   mode 'slepian' – Rao et al., ICML 2026 (arXiv:2602.00392), Fig. 2, simplified:
//                    global SH (coarse) + Slepian functions concentrated on a region → hybrid
//                    embedding → network → high resolution in the region, global context elsewhere
const props = withDefaults(defineProps<{ mode: 'sh' | 'slepian', step?: number, scale?: number }>(), { step: 1, scale: 1 })
// bundled by Vite (runtime-built '../figures/…' paths only work on the dev server, not in the published build)
const assetUrls = import.meta.glob('../figures/location-encoders/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const U = (name: string) => assetUrls[`../figures/location-encoders/${name}`]
const Ls = [5, 10, 20]
</script>

<template>
  <div class="lef-box" :style="{ width: `${860 * scale}px`, height: `${270 * scale}px` }">
    <div class="lef" :style="{ transform: `scale(${scale})` }">
      <!-- ───────── spherical harmonics (ICLR 2024) ───────── -->
      <template v-if="mode === 'sh'">
        <div class="lef-panel lef-sh" style="left: 0; top: 46px; width: 178px; height: 178px">
          <div class="lef-panel-head">weights <i>w<sub>l</sub><sup>m</sup></i></div>
          <img :src="U(`sh-weights.svg`)" alt="Learned weight for each spherical harmonic, arranged as a pyramid, with a colour bar from −3 to 3" style="left: 7px; top: 34px; width: 164px; height: 134px">
        </div>
        <div class="lef-op" style="left: 182px; top: 120px">×</div>
        <div class="lef-panel lef-sh" style="left: 204px; top: 46px; width: 190px; height: 178px">
          <div class="lef-panel-head">spherical harmonics <i>Y<sub>l</sub><sup>m</sup></i></div>
          <img :src="U(`sh-basis.svg`)" alt="Spherical harmonic basis functions of degree l = 0, 1, 2 arranged as a pyramid" style="left: 10px; top: 36px; width: 140px; height: 96px">
          <div class="lef-deg" style="top: 40px">l = 0</div>
          <div class="lef-deg" style="top: 72px">l = 1</div>
          <div class="lef-deg" style="top: 104px">l = 2</div>
          <div class="lef-more">⋮ up to degree <i>L</i></div>
        </div>
        <svg class="lef-svg" viewBox="0 0 860 270" aria-hidden="true">
          <circle cx="420" cy="135" r="17" class="lef-sum" />
          <path d="M394 135 H403" class="lef-line" />
          <!-- Σ → the Linear(SH) row (centred on Σ at step 0, moved up at step 1) -->
          <path d="M437 135 H471" class="lef-line lef-fade" :class="{ 'lef-hidden': step >= 1 }" marker-end="url(#lef-head)" />
          <path d="M437 135 H447 Q453 135 453 129 V102 Q453 96 459 96 H471" class="lef-line lef-fade" :class="{ 'lef-hidden': step < 1 }" marker-end="url(#lef-head)" />
          <defs>
            <marker id="lef-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#222" /></marker>
            <marker id="lef-head-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#00457c" /></marker>
          </defs>
        </svg>
        <div class="lef-sum-label" style="left: 403px; top: 120px">Σ</div>

        <!-- takeaway 1: more basis functions (Linear row; starts centred on Σ, moves up when SIREN appears) -->
        <div class="lef-move" :style="{ transform: `translateY(${step >= 1 ? 0 : 39}px)` }">
          <svg class="lef-svg" viewBox="0 0 860 270" aria-hidden="true"><path d="M520 18 H826" class="lef-line lef-arrow-blue" marker-end="url(#lef-head-blue)" /></svg>
          <div class="lef-axis" style="left: 520px; top: 0; width: 300px">more basis functions <i>L</i> → finer resolution</div>
          <div v-for="(L, i) in Ls" :key="L" class="lef-col" :style="{ left: `${500 + i * 110}px`, top: '24px' }"><i>L</i> = {{ L }}</div>
          <div class="lef-row" style="left: 488px; top: 96px">Linear(SH)</div>
          <img v-for="(L, i) in Ls" :key="`l${L}`" class="lef-globe" :src="U(`sh-linear-L${L}.svg`)" :alt="`Land–ocean map from a linear model of spherical harmonics up to degree ${L}`" :style="{ left: `${500 + i * 110}px`, top: '42px' }">
        </div>

        <!-- takeaway 2: a deeper network (SIREN row) -->
        <div class="lef-fade" :class="{ 'lef-hidden': step < 1 }" style="left: 0; top: 0; width: 860px; height: 270px">
          <svg class="lef-svg" viewBox="0 0 860 270" aria-hidden="true"><path d="M842 48 V258" class="lef-line lef-arrow-blue" marker-end="url(#lef-head-blue)" /></svg>
          <div class="lef-axis lef-axis-v" style="left: 857px; top: 153px">deeper network → finer resolution</div>
          <div class="lef-row" style="left: 488px; top: 208px">SIREN(SH)</div>
          <img v-for="(L, i) in Ls" :key="`s${L}`" class="lef-globe" :src="U(`sh-siren-L${L}.svg`)" :alt="`Land–ocean map from a SIREN network on spherical harmonics up to degree ${L}`" :style="{ left: `${500 + i * 110}px`, top: '154px' }">
        </div>
      </template>

      <!-- ───────── Slepian functions (ICML 2026) ───────── -->
      <template v-else>
        <svg class="lef-svg" viewBox="0 0 860 270" aria-hidden="true">
          <defs>
            <marker id="lef-head2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#222" /></marker>
          </defs>
          <!-- one arrow style throughout: straight segments, rounded corners, filled heads -->
          <circle cx="62" cy="135" r="4" fill="#222" />
          <path d="M62 131 V72 Q62 64 70 64 H80" class="lef-line" marker-end="url(#lef-head2)" />
          <path d="M62 139 V197 Q62 205 70 205 H80" class="lef-line" marker-end="url(#lef-head2)" />
          <path d="M306 100 H345" class="lef-line" marker-end="url(#lef-head2)" />
          <path d="M306 214 H345" class="lef-line" marker-end="url(#lef-head2)" />
          <path d="M384 150 H411" class="lef-line" marker-end="url(#lef-head2)" />
          <path d="M531 147 H576" class="lef-line" marker-end="url(#lef-head2)" />
        </svg>
        <div class="lef-coord" style="left: -6px; top: 121px; width: 60px; text-align: right">(φ, λ)</div>
        <div class="lef-panel lef-sh" style="left: 82px; top: 0; width: 224px; height: 128px">
          <div class="lef-panel-head">Spherical harmonics<span class="lef-sub">global · coarse resolution</span></div>
          <img :src="U(`slepian-sh.svg`)" alt="Global spherical harmonic basis functions of low degree" style="left: 50px; top: 44px; width: 132px; height: 78px">
        </div>
        <div class="lef-panel lef-sl" style="left: 82px; top: 150px; width: 224px; height: 110px">
          <div class="lef-panel-head">Slepian functions<span class="lef-sub">concentrated on the region of interest</span></div>
          <img :src="U(`slepian-g.svg`)" alt="Slepian functions g1 to g4, concentrated inside a circular region of interest" style="left: 12px; top: 50px; width: 200px; height: 48px">
        </div>
        <img :src="U(`slepian-embedding.svg`)" alt="Hybrid embedding: spherical harmonic features (blue) concatenated with Slepian features (green)" style="left: 336px; top: 34px; width: 46px; height: 230px">
        <div class="lef-label" style="left: 309px; top: 0; width: 100px">hybrid<br>embedding</div>
        <img :src="U(`slepian-network.svg`)" alt="Neural network" style="left: 408px; top: 30px; width: 140px; height: 225px">
        <div class="lef-label" style="left: 418px; top: 8px; width: 120px">neural network</div>
        <img :src="U(`slepian-output.svg`)" alt="Output map: high resolution inside the region of interest, coarse context on the rest of the globe" style="left: 572px; top: 22px; width: 236px; height: 236px">
        <div class="lef-label lef-label-left" style="left: 560px; top: 0; width: 200px">high resolution in the region</div>
        <div class="lef-label lef-label-left" style="left: 640px; top: 252px; width: 220px">global context elsewhere</div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.lef-box { position: relative; margin: 0 auto; }
.lef { position: absolute; left: 0; top: 0; width: 860px; height: 270px; transform-origin: 0 0; color: #222; }
.lef > *, .lef-panel > * { position: absolute; }
.lef img { max-width: none; }
.lef-svg { left: 0; top: 0; width: 860px; height: 270px; overflow: visible; }
.lef-line { fill: none; stroke: #222; stroke-width: 1.6; }
.lef-arrow-blue { stroke: var(--bonn-blue, #00457c); stroke-width: 2.5; }
.lef-sum { fill: #fff; stroke: #222; stroke-width: 1.6; }
.lef-sum-label { width: 34px; text-align: center; font-size: 22px; line-height: 30px; }
.lef-op { font-size: 24px; color: #5f625f; }

.lef-panel { border-radius: 12px; }
.lef-sh { background: #e8f0f8; border: 1.5px solid #9fbad6; }
.lef-sl { background: #ecf7ea; border: 1.5px solid #8cc48a; }
.lef-panel-head { left: 0; right: 0; top: 7px; text-align: center; font-size: 14px; font-weight: 700; color: var(--bonn-blue, #00457c); }
.lef-sl .lef-panel-head { color: #2e7d32; }
.lef-sub { display: block; font-size: 11.5px; font-weight: 400; color: #5f625f; }
.lef-panel i, .lef i { font-family: 'Times New Roman', serif; font-style: italic; }
.lef-deg { left: 152px; font-size: 13px; color: #5f625f; }
.lef-more { left: 0; right: 0; bottom: 12px; text-align: center; font-size: 13px; color: #5f625f; }

.lef-axis { font-size: 14px; font-weight: 700; color: var(--bonn-blue, #00457c); text-align: center; }
.lef-col { width: 108px; text-align: center; font-size: 14px; font-weight: 700; }
.lef-row { transform: translate(-50%, -50%) rotate(-90deg); transform-origin: center; font-size: 14px; font-weight: 700; white-space: nowrap; }
.lef-globe { width: 108px; height: 108px; }
.lef-move, .lef .lef-fade:not(path) { position: absolute; left: 0; top: 0; width: 860px; height: 270px; }
.lef-move > *, .lef-fade > * { position: absolute; }
.lef-move { transition: transform .7s ease; }
.lef-fade { transition: opacity .6s ease .3s; }
.lef-hidden { opacity: 0; transition-delay: 0s; }
.lef-axis-v { transform: translate(-50%, -50%) rotate(90deg); white-space: nowrap; }

.lef-coord { font-family: 'Times New Roman', serif; font-style: italic; font-size: 19px; }
.lef-label { text-align: center; font-size: 13px; font-weight: 700; color: var(--bonn-blue, #00457c); }
.lef-label-left { text-align: left; }
</style>
