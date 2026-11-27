---
addons:
  - "../"
download: true
exportFilename: slides
export:
  waitUntil: load
  wait: 1000
  timeout: 120000
title: Wie KI durch GeoGuessr-Spielen die Welt verstehen lernt
author: Marc Rußwurm
event: Dies Academicus 2026
date: 2026-12-02
license: CC BY-NC 4.0
lang: de
defaults:
  layout: bonn-content
layout: bonn-cover
subhead: Dies Academicus · 2. Dezember 2026
home: ../
---

# Wie KI durch GeoGuessr-Spielen die Welt verstehen lernt

<div class="mt-8 text-xl text-gray-600 font-semibold">
Marc Rußwurm · Universität Bonn
</div>

<!--
Begrüßung. Kurzer Ausblick: Satelliten beobachten die Erde, KI lernt daraus eine "mentale Weltkarte".
-->

---
class: course-intro
section: motivation
sectionTitle: Motivation
hide: true
---

# Title und Abstract - Guiding

Titel: Wie KI durch GeoGuessr-Spielen die Welt verstehen lernt
 
Abstract: In diesem Vortrag entdecken wir, wie Satelliten und andere Sensoren unsere Erde beobachten und wie künstliche Intelligenz aus diesen Daten erstaunliche Informationen gewinnen kann. Ähnlich wie beim Spiel GeoGuessr lernt KI, Muster, Formen und Landschaften zu erkennen und daraus eine Art mentale Weltkarte zu entwickeln. Wir zeigen, wie solche Weltkarten entstehen, welche verborgenen Zusammenhänge sie sichtbar machen und wie sie uns helfen können, unseren Planeten besser zu verstehen.

---
layout: bonn-section
sectionColor: "#00457c"
section: motivation
sectionTitle: Motivation
---

# Motivation and Setup

<img class="bonn-section-image-sm" src="./figures/course-introduction/image33.gif" alt="The rotating Earth" />

<!--
Block 1: our planet is dynamic, we have to take long-term decisions, we have enormous amounts of data, and we need AI to make use of it.
-->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Google Earth Engine Timelapse

<div class="browser-frame">
  <div class="browser-bar"><span></span><span></span><span></span><div class="browser-url">earthengine.google.com/timelapse/</div></div>
  <div class="browser-viewport">
    <iframe src="https://earthengine.google.com/timelapse/" title="Google Earth Engine Timelapse" frameborder="0" allow="fullscreen" allowfullscreen></iframe>
  </div>
</div>

<!--
DRAFT talking points (a): Our planet is a highly dynamic place. Natural processes: seasonal cycles of vegetation and snow, rivers that meander and shift their course over the years. Human influence: cities that grow, forests that disappear, agriculture that reshapes whole landscapes. Pick two or three places in the Timelapse and let the audience watch the change.

Live page, requires an internet connection. Iframe is rendered at desktop size (1400×545) and scaled down to 0.55.
-->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# The Earth faces global challenges

<div class="intro-challenges">
  <figure><img src="./figures/course-introduction/image3.gif" alt="Animated satellite time series of urban expansion" /><figcaption>Urbanization</figcaption></figure>
  <img class="intro-earth" src="./figures/course-introduction/image5.png" alt="The Earth viewed from space" />
  <figure><img src="./figures/course-introduction/image4.gif" alt="Animated satellite time series of deforestation" /><figcaption>Deforestation</figcaption></figure>
</div>

<div class="intro-message"><strong>We need to analyze geodata at large scale</strong><br />to inform policies on biodiversity, food security, human health, and livelihoods.</div>

<div class="intro-credit">Images: Google Earth Engine Time Series Gallery · Adapted from the Open Earth Monitor talk, October 2026.</div>

<!--
Our planet is faced with global challenges.

Click: Rapid uncontrolled urbanization leads to urban heat islands and air pollution with direct impact on human health.

Click: Deforestation without limits leads to biodiversity loss and the collapse of entire ecosystems.

Click: We need to analyze geodata at large scale to make informed decisions early, on the right policies that impact biodiversity, food security, human health and livelihoods.

Source: DETECT_Land_and_Climate_Seminar.pptx, slide 3 (notes); why_need_representations.pptx, slide 1. Original GIFs retained.
-->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Observing the Earth at unprecedented scales

<div class="intro-satellite-archive">
  <img src="./figures/course-introduction/image6.jpeg" alt="Timeline of Earth observation missions from ESA" />
  <div class="intro-archive-caption">Sentinel-2 archive: <strong>45 petabytes</strong><br />Growing by <strong>4 PB per year</strong><small>Figures reported in the October 2026 talk</small></div>
</div>

<div class="intro-credit">Image: European Space Agency · Archive figures reproduced from the source talk.</div>

<!-- Source: why_need_representations.pptx, slide 2. Figures are source-talk values, not a live estimate. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# ESA's Sentinel-2 Constellation

<div class="intro-sentinel2">
  <video controls muted loop playsinline preload="metadata"><source src="./figures/Sentinel-2.mp4" type="video/mp4" /></video>
  <figure><img src="./figures/sentinel2-satellite.jpg" alt="The Sentinel-2 satellite" /></figure>
</div>

<div class="intro-credit">Video and image: European Space Agency / Copernicus.</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# 4 PB per year = 2,000 laptops

<div class="laptop-grid" aria-label="2,000 laptop icons">
  <carbon-laptop v-for="i in 2000" :key="i" />
</div>

<div class="laptop-legend"><carbon-laptop /> = one laptop with a <strong>2 TB</strong> hard drive &nbsp;·&nbsp; <strong>2,000 × 2 TB = 4 PB</strong> of new Sentinel-2 data every year</div>

<!-- 4 PB / 2 TB = 2,000 laptops. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# One day of Sentinel-2 = months of movies

<div class="movie-day">
  <div class="movie-calc">
    <div class="movie-row"><span>Sentinel-2 data per day</span><strong>4 PB ÷ 365 ≈ 11 TB</strong></div>
    <div class="movie-laptops"><span>11 TB =</span><carbon-laptop v-for="i in 5" :key="i" /><span class="movie-half-laptop"><carbon-laptop /></span><span>5.5 laptops</span></div>
    <div class="movie-row"><span><em>2001: A Space Odyssey</em> in HD</span><strong>2.5 h ≈ 7.5 GB</strong></div>
    <div class="movie-result">
      <div><strong class="movie-big">≈ 1,500×</strong> the whole film</div>
      <div>= <strong class="movie-big">≈ 3,700 hours</strong> of video</div>
      <div>= <strong>5 months</strong> watching day and night</div>
    </div>
  </div>
  <img class="movie-poster" src="./figures/2001_poster.jpg" alt="Poster of 2001: A Space Odyssey" />
</div>

<div class="intro-credit">Assumptions: 4 PB/year Sentinel-2 archive growth; HD streaming at ~3 GB per hour; film runtime 149 min. Poster: 2001: A Space Odyssey (1968), MGM.</div>

<!--
11 TB/day ÷ 7.5 GB ≈ 1,470 screenings; 11,000 GB ÷ 3 GB/h ≈ 3,700 h ≈ 153 days.
-->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# We need effective representations of heterogeneous geodata

<div class="intro-representation-flow">
  <img class="intro-flow-earth" src="./figures/course-introduction/image33.gif" alt="The rotating Earth" />
  <div class="intro-flow-arrow" aria-hidden="true"></div>
  <div class="intro-geodata"><strong>Geodata</strong><div class="intro-stack"><img src="./figures/course-introduction/image28.png" alt="Geospatial image tile" /><img src="./figures/course-introduction/image29.png" alt="Additional geospatial observations" /><img src="./figures/course-introduction/image30.png" alt="Geospatial data layer" /><img src="./figures/course-introduction/image31.png" alt="Map data layer" /></div></div>
  <div class="intro-embedding"><strong>Intelligent<br />models</strong><carbon-bot class="intro-model-icon" aria-label="Robot representing an AI model" /></div>
  <strong class="intro-decisions">Informed<br />decisions</strong>
</div>
<div class="intro-flow-captions"><span>Geospatial data from ground, air, and space<br />at enormous scale</span><span>Modern AI models<br />with deep neural networks</span> </div>

<!-- Source: why_need_representations.pptx, slide 10. Original images and animated globe retained. Source data-store and arrow geometry reconstructed in editable HTML/CSS. Source describes thousands of petabytes; phrased qualitatively here without introducing a new estimate. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Finding meteorites in Antarctic blue ice

<div class="intro-antarctica">
  <div><div class="intro-person"><img src="./figures/course-introduction/image12.png" alt="Veronica Tollenaar" /><span>Veronica Tollenaar<br />Vrije Universiteit Brussel</span></div><img class="intro-ice-detail" src="./figures/course-introduction/image11.png" alt="Blue-ice prediction, uncertainty, radar backscatter, and satellite imagery" /></div>
  <img class="intro-ice-map" src="./figures/course-introduction/image10.png" alt="Antarctic blue-ice mapping results and regional detail maps" />
</div>
<div class="intro-credit">Tollenaar, V., Zekollari, H., Pattyn, F., Rußwurm, M., Kellenberger, B., Lhermitte, S., Izeboud, M., &amp; Tuia, D. (2024). Where the White Continent Is Blue: Deep Learning Locates Bare Ice in Antarctica. <em>Geophysical Research Letters</em>, 51(3), e2023GL106285. <a href="https://doi.org/10.1029/2023GL106285">doi:10.1029/2023GL106285</a></div>

<!-- Source: why_need_representations.pptx, slide 4. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Pollution monitoring

<div class="intro-two-images">
  <figure><img src="./figures/course-introduction/image7.png" alt="Plastic litter at Cuttings Beach, Durban" /><figcaption>Cuttings Beach, Durban, South Africa<br />Image: Lisa Guastella</figcaption></figure>
  <figure><img src="./figures/course-introduction/image8.png" alt="Examples of entangled plastics and free-floating plastics among water hyacinths" /></figure>
</div>
<div class="intro-person"><img src="./figures/course-introduction/image9.png" alt="Giel Hagenbeek" /><span>Giel Hagenbeek · Wageningen University &amp; Research</span></div>
<div class="intro-credit">Hagenbeek, G. W., van Emmerik, et al., including Rußwurm, M. (2026). Exploring transferability of plastic-water hyacinth interaction and detection in rivers. <em>iScience</em>, 29(6).</div>

<!-- Source: why_need_representations.pptx, slide 3. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Detecting litter in open waters

<div class="intro-marine">
  <figure><img src="./figures/course-introduction/image7.png" alt="Marine litter washed ashore at Cuttings Beach" /><figcaption>Cuttings Beach, Durban · Image: Lisa Guastella</figcaption><div class="intro-satellite-label"><img src="./figures/course-introduction/image14.svg" alt="Satellite" />Sentinel-2 satellite</div></figure>
  <video controls muted loop playsinline preload="none" poster="./figures/course-introduction/image13.png" aria-label="Marine debris detection demonstration"><source src="./figures/course-introduction/marine-debris.mp4" type="video/mp4" /></video>
</div>
<div class="intro-credit">Rußwurm, M., Venkatesa, S. J., &amp; Tuia, D. (2023). Large-scale detection of marine debris in coastal areas with Sentinel-2. <em>iScience</em>, 26(12). <a href="https://go.epfl.ch/marinedebrisdetector">Marine debris detector</a></div>

<!-- Source: why_need_representations.pptx, slide 5. Original movie remuxed without re-encoding; controls allow deliberate playback. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Tracking litter patches across sensors

<div class="intro-person intro-person-right"><img src="./figures/course-introduction/image17.png" alt="Gabrielė Tijūnaitytė" /><span>Gabrielė Tijūnaitytė · Wageningen, Bonn</span></div>
<div class="intro-tracking"><img src="./figures/course-introduction/image16.png" alt="Marine litter patches observed in overlapping satellite acquisitions" /><img src="./figures/course-introduction/image15.png" alt="Dual-encoder model for matching patches across sensors" /></div>
<div class="intro-credit">Tijūnaitytė, G., Dalsasso, E., &amp; Rußwurm, M. (2026). Cross-Sensor Matching of Marine Litter Patches in Satellite Double Acquisitions. ECCV Marine Vision Workshop (MaVi).</div>

<!-- Source: why_need_representations.pptx, slide 6. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Text-based image retrieval on camera traps

<div class="intro-retrieval">
  <div><p>Trained on the Snapshot Serengeti camera-trap dataset (Swanson et al., 2015) with more than <strong>seven million images</strong>.</p><div class="intro-person"><img src="./figures/course-introduction/image19.jpg" alt="Valentin Gabeff" /><span>Valentin Gabeff · EPFL</span></div></div>
  <img src="./figures/course-introduction/image18.png" alt="WildCLIP models connect camera-trap images with text descriptions for retrieval" />
</div>
<div class="intro-credit">Gabeff, V., Rußwurm, M., Tuia, D., &amp; Mathis, A. (2024). WildCLIP: Scene and animal attribute retrieval from camera trap data with domain-adapted vision-language models. <em>International Journal of Computer Vision</em>, 132(9), 3770–3786.</div>

<!-- Source: why_need_representations.pptx, slide 7. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Tree species classification

<div class="intro-person intro-person-right"><img src="./figures/course-introduction/image21.jpeg" alt="Takayuki Ishikawa" /><span>Takayuki Ishikawa · WUR MSc student</span></div>
<div class="intro-trees"><img src="./figures/course-introduction/tree-species-chart.svg" alt="Comparison of tree-species classification results using deep embeddings" /><img src="./figures/course-introduction/image22.png" alt="Detailed tree-species map of a forest region" /><img src="./figures/course-introduction/image20.png" alt="Dutch Forest Inventory locations and the detailed study region" /></div>
<div class="intro-credit">Ishikawa, T., Bonannella, C., Lerink, B. J. W., &amp; Rußwurm, M. (2026). Assessing the effectiveness of deep embeddings for tree species classification in the Dutch Forest Inventory. <em>Science of Remote Sensing</em>, 14, 100498. <a href="https://doi.org/10.1016/j.srs.2026.100498">doi:10.1016/j.srs.2026.100498</a></div>

<!-- Source: why_need_representations.pptx, slide 8. Source chart recovered from the PDF embedded in image23.emf and converted to SVG; original EMF also retained. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Forest change in the Swiss Alps

<p class="intro-forest-summary">Historic aerial photos (1946–2020) reveal forest gains at high altitudes as the tree line advances upwards with a warming climate.</p>

<div class="intro-forest">
  <div class="intro-data"><strong>Historic aerial imagery</strong><br>2,660 tiles<br>1 km × 1 km<br>12–20 time steps</div>
  <img src="./figures/course-introduction/image25.png" alt="Forest gains across a sequence of aerial photographs from 1946 to 2020" />
</div>
<div class="intro-credit">Thien-Anh Nguyen · EPFL · Research example reproduced from the source talk, slide 9.</div>

<!-- Source: why_need_representations.pptx, slide 9. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# We need models to make informed decisions

<div class="gap-flow">
  <div class="gap-data">
    <img class="gap-earth" src="./figures/gap/earth.png" alt="The Earth viewed from space" />
    <div v-click class="gap-caption"><strong>thousands of petabytes</strong><br />in satellite &amp; weather data<small>UNECA, 2023 &amp; ESA, 2025</small></div>
  </div>
  <div class="gap-arrow" aria-hidden="true"></div>
  <div class="gap-models">
    <div v-click class="gap-box gap-box-supervised"><img src="./figures/gap/icon-supervised.svg" alt="" /><span>Models used in practice are <strong>strongly supervised</strong></span></div>
    <div v-click class="gap-box gap-box-fm"><img src="./figures/gap/icon-foundation-model.svg" alt="" /><span>Geospatial AI &ldquo;Foundation&rdquo; Models are still often <strong>outperformed by supervised baselines</strong><small>Marsocci et al., 2025; Xu et al., 2025</small></span></div>
  </div>
  <strong class="gap-decisions">informed<br />decisions</strong>
</div>

<div v-click class="gap-message">We are <strong>not making use</strong> of geodata to its full potential</div>

<div class="intro-credit">Adapted from the DETECT Land &amp; Climate Seminar talk, October 2026 (slide 13).</div>

<!--
To decide well, we need models that can understand the complete Earth system in space and time.

Click: But we cannot make use of the thousands of petabytes of geospatial data that are now publicly available.

Click: The vast majority of methods used in practice are still strongly supervised by manual feature engineering and data annotation.

Click: Modern pre-trained geospatial AI foundation models should be able to extract patterns from terabytes and petabytes of data, but they fall behind expectations: in benchmarks they are outperformed by simple supervised baselines in a majority of tasks.

Click: The bottleneck is that a large fraction of this data remains effectively dark data: it is stored, but not truly used.

Source: DETECT_Land_and_Climate_Seminar.pptx, slide 13 (notes lightly edited). Images extracted from the original slide into figures/gap/.
-->

---
layout: bonn-section
sectionColor: "#2f7d32"
section: foundation-models
sectionTitle: Foundation Models
---

# Geospatial Foundation Models

<img class="bonn-section-image-sm" src="./figures/mmearth.png" alt="Geospatial foundation model overview" />

<!--
TODO Block 2 (to be discussed): no ChatGPT/Claude-style breakthrough in geospatial AI yet, even though we need it. Candidate slides: PANGAEA benchmark, agriculture 3:3 example, "Hot take: why do foundation models fail?" (DETECT/Barcelona decks), plus the mmearth / AlphaEarth slides currently further down.
-->

---
layout: bonn-section
sectionColor: "#ff7900"
section: geoguessr
sectionTitle: GeoGuessr
---
# Is GeoGuessr the Solution?


<div class="flex flex-col items-center self-center justify-self-center">
  <iframe
    width="186"
    height="330"
    src="https://www.youtube.com/embed/5ZOU68rYkWA?rel=0"
    title="YouTube Short: a mental representation of a place"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen
    class="rounded-xl"
  ></iframe>
  <div class="mt-1 text-[0.65rem] leading-snug text-gray-500">
    Video: Just Exploring It, via <a href="https://youtube.com/shorts/5ZOU68rYkWA" target="_blank" rel="noopener noreferrer">YouTube Shorts</a>
  </div>
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# GeoGuessR

<div class="flex flex-col items-center mt-1">
  <img
    src="./figures/geoguessr.png"
    class="h-[280px] w-auto rounded-xl border border-gray-200 shadow-sm"
    alt="GeoGuessr start page with an avatar standing on a globe and menus for single-player, multiplayer, and daily challenge"
  />
  <a
    href="https://www.geoguessr.com/"
    target="_blank"
    rel="noopener noreferrer"
    class="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-800 px-5 py-2 text-[0.95rem] font-semibold text-white no-underline shadow hover:bg-blue-700"
    style="border-bottom: none;"
  >📍 Play GeoGuessR</a>
  <div class="mt-1 text-[0.6rem] leading-snug text-gray-500">Screenshot: geoguessr.com</div>
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Geolocalization is a Strong Objective

<div class="mt-2 grid grid-cols-[210px_1fr] gap-8 items-start">

<div class="relative h-[340px] w-[191px] overflow-hidden rounded-lg shadow">
  <video controls muted playsinline preload="metadata" poster="./figures/rainbolt-poster.jpg" class="h-full w-full object-cover">
    <source src="./figures/rainbolt.mp4" type="video/mp4" />
  </video>
  <!-- hides the burned-in caption of the original short -->
  <div class="pointer-events-none absolute inset-x-0 bg-white" style="top: 38.7%; height: 9.5%;"></div>
</div>

<div>
  <div class="flex items-center gap-6">
    <svg viewBox="0 0 100 60" class="h-[70px] w-[90px]" aria-hidden="true"><path d="M2 18 H58 V2 L98 30 L58 58 V42 H2 Z" fill="#5f625f" stroke="#222" stroke-width="2" /></svg>
    <img src="./figures/icon-brain.svg" class="h-[90px] w-[90px]" alt="Brain" />
    <img src="./figures/icon-map.svg" class="h-[90px] w-[90px]" alt="Map" />
  </div>

  <div class="mt-8 text-right text-2xl leading-snug">
    Detailed <strong><em>mental map</em></strong><br />
    allows Trevor Rainbolt to<br />
    connect unique <strong>concepts</strong><br />
    to precise locations
  </div>

  <div class="mt-6 flex items-end justify-between text-[0.7rem] leading-snug text-gray-600">
    <img src="./figures/geoguessr-logo.png" class="h-[40px] w-auto" alt="GeoGuessr" />
    <div>
      Trevor Rainbolt – Professional GeoGuessr player<br />
      YouTube Short: <a href="https://youtube.com/shorts/OV6SYabHM_w" target="_blank" rel="noopener noreferrer">youtube.com/shorts/OV6SYabHM_w</a>
    </div>
  </div>
</div>

</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Geolocalization to Learn a Mental Map

<div class="mt-5 flex justify-center">
  <img
    src="./figures/geolocalization1.svg"
    class="h-[370px] w-full object-contain rounded-xl"
    alt="Geolocalization overview"
  />
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Mental Representation of a Place

## Think of a place you visited on vacation.
Not the country or city name first — think of the actual place.
What do you remember?

<div class="relative w-full h-[200px]">
  <img
    src="./figures/brain_representation/00-Base_Layer.svg"
    class="absolute inset-0 w-full h-full object-contain"
    alt="Place representation base sketch"
  />
  <img
    src="./figures/brain_representation/01-Mental_Representations.svg"
    class="absolute inset-0 w-full h-full object-contain"
    alt="Mental representations overlay"
  />
</div>

<blockquote>
We feel mental representations as "intuitions" and "memories" of things/places.
</blockquote>

<div class="slide-citation">
  <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3789138/" target="_blank" rel="noopener noreferrer">
    Preston, A. R., &amp; Eichenbaum, H. (2013). Interplay of hippocampus and prefrontal cortex in memory. <em>Current Biology</em>, 23(17), R764-R773.
  </a>
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# History: When was this city founded?

<div class="grid grid-cols-2 gap-8 mt-2 items-center">

<div class="flex h-full flex-col">
  <img
    src="./figures/palmanova.png"
    class="w-full h-[360px] object-contain rounded-xl"
    alt="Aerial view of Palmanova"
  />
</div>

<div class="space-y-3">

  <div class="space-y-1.5 text-base leading-tight text-gray-700">
    <div class="flex items-center gap-2">
      <span class="inline-flex h-4 w-4 items-center justify-center border border-gray-400 rounded-sm"></span>
      <span>282 CE (Roman/Antique)</span>
    </div>
    <div class="flex items-center gap-2">
      <span class="inline-flex h-4 w-4 items-center justify-center border border-gray-400 rounded-sm"></span>
      <span>1153 CE (Midieval)</span>
    </div>
    <div class="relative flex items-center gap-2">
      <span class="inline-flex h-4 w-4 items-center justify-center border border-gray-400 rounded-sm"></span>
      <span>1593 CE (Renaissance)</span>
      <div v-click class="absolute -inset-x-2 -inset-y-1 flex items-center gap-2 rounded border-l-5 border-yellow-400 bg-yellow-50 px-2 py-1 text-blue-800 font-bold">
        <span class="inline-flex h-4 w-4 items-center justify-center border border-blue-800 rounded-sm text-xs leading-none">✓</span>
        <span>1593 CE (Renaissance)</span>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <span class="inline-flex h-4 w-4 items-center justify-center border border-gray-400 rounded-sm"></span>
      <span>1975 CE (Modern)</span>
    </div>
  </div>

  <div v-click class="rounded-xl border bg-white p-3 shadow">
    <img
      src="./figures/palmanova.svg"
      class="w-full h-[230px] object-contain"
      alt="Illustration connecting visible city form with mental representation and world knowledge"
    />
  </div>

</div>

</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Biodiversity: Which Agricultural Landscape supports more Diverse Bird Populations?

<div class="grid grid-cols-[1.15fr_0.85fr] gap-8 mt-6 items-start">

<div>
  <img
    src="./figures/engist_fr_ch.png"
    class="w-full h-[370px] object-contain object-top rounded-xl"
    alt="Border region between France and Switzerland near Lake Geneva"
  />
</div>

<div class="space-y-5">

  <div class="space-y-2 text-xl leading-tight text-gray-700">
    <div class="relative flex items-center gap-3">
      <span class="inline-flex h-5 w-5 items-center justify-center border border-gray-400 rounded-sm"></span>
      <span>France</span>
      <div v-click class="absolute -inset-x-3 -inset-y-2 flex items-center gap-3 rounded border-l-5 border-yellow-400 bg-yellow-50 px-3 py-2 text-blue-800 font-bold">
        <span class="inline-flex h-5 w-5 items-center justify-center border border-blue-800 rounded-sm text-sm leading-none">✓</span>
        <span>France</span>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <span class="inline-flex h-5 w-5 items-center justify-center border border-gray-400 rounded-sm"></span>
      <span>Switzerland</span>
    </div>
  </div>

  <blockquote v-click>
    The border region between Switzerland (right) and France (left) at Chavannes-des-Bois, near Lake Geneva. Swiss fields and forests seem very artificial, while French landscapes are uneven and broken up by hedges and smooth forest transitions.
  </blockquote>

</div>

</div>

<div class="slide-citation">
  <a href="https://www.sciencedirect.com/science/article/pii/S0921800923001179" target="_blank" rel="noopener noreferrer">
    Engist, D., Finger, R., Knaus, P., Guélat, J., &amp; Wuepper, D. (2023). Agricultural systems and biodiversity: evidence from European borders and bird populations. <em>Ecological Economics</em>, 209, 107854.
  </a>
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Geolocalization as Retrieval Problem

<div class="mt-3 flex justify-center">
  <img
    src="./figures/geoloc-retrieval.png"
    class="h-[360px] w-full object-contain"
    alt="An image encoder and a location encoder (longitude, latitude, time) map into a shared space of geospatial Earth embeddings, where similar places are close and different places are far apart"
  />
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Learning a Map Representation

<div class="mt-5 flex justify-center">
  <img
    src="./figures/geoloc_embedding.svg"
    class="h-[370px] w-full object-contain rounded-xl"
    alt="An image encoder and a location encoder map an aerial image and its location (longitude, latitude, time) into a shared embedding"
  />
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# SatCLIP: Learning What Makes a Place Unique

## Satellite Contrastive Location-Image Pretraining

<div class="mt-2 flex justify-center">
  <img
    src="./figures/satclip-training.png"
    class="h-[310px] w-full object-contain"
    alt="Contrastive learning: satellite image patches and their coordinates are encoded by an image encoder and a location encoder, and the embeddings are matched"
  />
</div>

<div class="slide-citation">
  <a href="https://arxiv.org/abs/2311.17179" target="_blank" rel="noopener noreferrer">
    Klemmer, K., Rolf, E., Robinson, C., Mackey, L., &amp; Rußwurm, M. (2025). SatCLIP: Global, general-purpose location embeddings with satellite imagery. <em>AAAI 2025</em>.
  </a>
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# SatCLIP: Learning What Makes a Place Unique

## Satellite Contrastive Location-Image Pretraining

<div class="mt-2 flex justify-center">
  <img
    src="./figures/satclip-encoder.png"
    class="h-[310px] w-full object-contain"
    alt="The SatCLIP location encoder maps coordinates to embeddings; embedding similarity is visualised as a map of the Earth"
  />
</div>

<div class="slide-citation">
  <a href="https://arxiv.org/abs/2311.17179" target="_blank" rel="noopener noreferrer">
    Klemmer, K., Rolf, E., Robinson, C., Mackey, L., &amp; Rußwurm, M. (2025). SatCLIP: Global, general-purpose location embeddings with satellite imagery. <em>AAAI 2025</em>.
  </a>
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Satellite Contrastive Location-Image Pre-training (SatCLIP)

<div class="mt-5 flex justify-center">
  <img
    src="./figures/satclip.svg"
    class="h-[370px] w-full object-contain rounded-xl"
    alt="SatCLIP overview"
  />
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# SatCLIP Encoder for Implicit Embeddings

<div class="mt-5 flex justify-center">
  <img
    src="./figures/satclip2.png"
    class="h-[370px] w-full object-contain rounded-xl"
    alt="SatCLIP details"
  />
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Geospatial Foundation Models

## Encode a place through Deep Models

<div class="mt-5 flex justify-center">
  <img
    src="./figures/mmearth.png"
    class="h-[320px] w-full object-contain rounded-xl"
    alt="Geospatial foundation model overview"
  />
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Alpha Earth Embeddings

<div class="mt-5 flex justify-center">
  <img
    src="./figures/aef2.png"
    class="h-[360px] w-full object-contain rounded-xl"
    alt="AlphaEarth Foundations embedding field overview"
  />
</div>

<div class="slide-citation">
  <a href="https://arxiv.org/abs/2507.22291" target="_blank" rel="noopener noreferrer">
    Brown, C. F., Kazmierski, M. R., Pasquarella, V. J., Rucklidge, W. J., Samsikova, M., Zhang, C., ... &amp; Kohli, P. (2025). Alphaearth foundations: An embedding field model for accurate and efficient global mapping from sparse label data. <em>arXiv preprint arXiv:2507.22291</em>.
  </a>
</div>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Alpha Earth Embedding Explorer

<iframe
  class="mt-4 h-[350px] w-full rounded-xl shadow"
  src="https://ee-marcrusswurm.projects.earthengine.app/view/cosine-aef"
  title="Alpha Earth embedding cosine similarity Earth Engine app"
  frameborder="0"
  allowfullscreen>
</iframe>

---
section: geoguessr
sectionTitle: GeoGuessr
---
# OlmoEarth Embeddings

<div class="browser-frame">
  <div class="browser-bar"><span></span><span></span><span></span><div class="browser-url">olmoearth.allenai.org/embeddings</div></div>
  <div class="browser-viewport">
    <iframe src="https://olmoearth.allenai.org/embeddings?disableOsano=true#map=15.62/50.72531/7.08381&amp;s=zdY67DoJAFAV_hUx9QxZFFm_nd2wo1oX4QtA1khDCvxuh1fLMmWImBnQjvFDs8NybK8IdJZx9d2oQarTIhdGjRhiPaCmEAeXhLxHhFtBC6JffoxMRdc7Z1BSyM6nd5nklzqaZyf-AzK7A_JxfvarWxrYPvkVoUQ6x8YmP_burk8WTxKamZJ4_" title="OlmoEarth embeddings explorer" frameborder="0" allow="fullscreen" allowfullscreen></iframe>
  </div>
</div>

<!-- Live page, requires an internet connection. Map view centred on Bonn. disableOsano=true hides the cookie banner; the terms dialog must be accepted once in the presenting browser. -->

---
section: geoguessr
sectionTitle: GeoGuessr
---
# Takeaways - Same city, different maps

<div class="grid grid-cols-3 gap-4 mt-5">
  <img
    src="./figures/mentalmap.jpeg"
    class="w-full h-[220px] object-cover rounded-xl border"
    alt="Mental map of Munich"
  />
  <img v-click
    src="./figures/ubahnmunich.jpg"
    class="w-full h-[220px] object-cover rounded-xl border"
    alt="Munich U-Bahn map"
  />
  <img v-click
    src="./figures/munich.png"
    class="w-full h-[220px] object-cover rounded-xl border"
    alt="Map of Munich"
  />
</div>

<blockquote v-click class="blockquite1">
We need to select or learn a suitable representation for the problem-at-hand.
</blockquote>

<!-- Timelapse GIF candidates (1984–2022), two per slide. To be integrated into the motivation section later. -->

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Timelapse: Meandering rivers

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/iquitos.gif" alt="Landsat time series 1984–2022: Iquitos, Peru" /><figcaption>Iquitos, Peru</figcaption></figure>
  <figure><img src="./figures/timelapse/kosi.gif" alt="Landsat time series 1984–2022: Kosi River, Bihar, India" /><figcaption>Kosi River, Bihar, India</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Timelapse: Urbanization

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/vegas.gif" alt="Landsat time series 1984–2022: Las Vegas, Nevada, USA" /><figcaption>Las Vegas, Nevada, USA</figcaption></figure>
  <figure><img src="./figures/timelapse/dubai.gif" alt="Landsat time series 1984–2022: Coastal expansion, Dubai, UAE" /><figcaption>Coastal expansion, Dubai, UAE</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Timelapse: Urbanization

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/dalian.gif" alt="Landsat time series 1984–2022: Dalian, Liaoning, China" /><figcaption>Dalian, Liaoning, China</figcaption></figure>
  <figure><img src="./figures/timelapse/myanmar.gif" alt="Landsat time series 1984–2022: Naypyitaw, Myanmar" /><figcaption>Naypyitaw, Myanmar</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Timelapse: Glacial retreat and a shrinking lake

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/columbia.gif" alt="Landsat time series 1984–2022: Columbia Glacier, Alaska, USA" /><figcaption>Columbia Glacier, Alaska, USA</figcaption></figure>
  <figure><img src="./figures/timelapse/aral.gif" alt="Landsat time series 1984–2022: Aral Sea, Kazakhstan and Uzbekistan" /><figcaption>Aral Sea, Kazakhstan and Uzbekistan</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Timelapse: Deforestation

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/rondonia.gif" alt="Landsat time series 1984–2022: Rondônia, Brazil" /><figcaption>Rondônia, Brazil</figcaption></figure>
  <figure><img src="./figures/timelapse/nuflo.gif" alt="Landsat time series 1984–2022: Ñuflo de Chávez, Bolivia" /><figcaption>Ñuflo de Chávez, Bolivia</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Timelapse: Deforestation

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/teles-pires.gif" alt="Landsat time series 1984–2022: Teles Pires River, Brazil" /><figcaption>Teles Pires River, Brazil</figcaption></figure>
  <figure><img src="./figures/timelapse/toliara.gif" alt="Landsat time series 1984–2022: Toliara and Saint Augustin, Madagascar" /><figcaption>Toliara and Saint Augustin, Madagascar</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Timelapse: Irrigation and bushfires

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/saudi.gif" alt="Landsat time series 1984–2022: Irrigation, Saudi Arabia" /><figcaption>Irrigation, Saudi Arabia</figcaption></figure>
  <figure><img src="./figures/timelapse/yellabinna.gif" alt="Landsat time series 1984–2022: Bushfires, Yellabinna, South Australia" /><figcaption>Bushfires, Yellabinna, South Australia</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Timelapse: Mining

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/ft-mcmurray.gif" alt="Landsat time series 1984–2022: Oil sands, Alberta, Canada" /><figcaption>Oil sands, Alberta, Canada</figcaption></figure>
  <figure><img src="./figures/timelapse/chile.gif" alt="Landsat time series 1984–2022: Copper mine, Chuquicamata, Chile" /><figcaption>Copper mine, Chuquicamata, Chile</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
---
# Timelapse: Construction

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/schonefeld.gif" alt="Landsat time series 1984–2022: Berlin Brandenburg Airport, Germany" /><figcaption>Berlin Brandenburg Airport, Germany</figcaption></figure>
  <figure><img src="./figures/timelapse/sf.gif" alt="Landsat time series 1984–2022: Bay Bridge, California, USA" /><figcaption>Bay Bridge, California, USA</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>
