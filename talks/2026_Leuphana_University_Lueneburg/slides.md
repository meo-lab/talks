---
addons:
  - "../"
download: true
exportFilename: slides
export:
  waitUntil: load
  wait: 1000
  timeout: 120000
title: "Earth Embeddings: Learning Mental Maps in Neural Nets"
author: Marc Rußwurm
event: "Visit · Leuphana University Lüneburg"
date: 2026-12-15
license: CC BY-NC 4.0
lang: en
defaults:
  layout: bonn-content
layout: bonn-cover
subhead: "Visit · Leuphana University Lüneburg"
---

# Earth Embeddings: Learning Mental Maps in Neural Nets

<div class="mt-8 text-xl text-gray-600 font-semibold">
Marc Rußwurm · University of Bonn
</div>

<div class="cover-date">15 December 2026</div>

<div class="cover-globe"><SatclipSimilarity globe-only /></div>

<a class="cover-link" href="https://meo-lab.com/talks/2026_Leuphana_University_Lueneburg/" target="_blank" rel="noopener noreferrer"><img src="./figures/closing/qr-meo-lab-talk.svg" alt="QR code to the slides" /><span><strong>Slides</strong>meo-lab.com/talks/2026_Leuphana_University_Lueneburg</span></a>

<style>
/* big rotating SatCLIP globe, top right */
/* fixed = relative to the (scaled) slide, not to the title panel */
.cover-globe { position: fixed; right: 80px; top: 86px; width: 300px; height: 300px; z-index: 5; }
.cover-link { position: fixed; left: 84px; bottom: 24px; opacity: .85; display: flex; align-items: flex-end; gap: 10px; z-index: 5; text-decoration: none; border-bottom: none !important; }
.course-intro .cover-link img, .cover-link img { width: 64px; height: 64px; }
.cover-link span { font-size: .9rem; line-height: 1.3; color: var(--bonn-muted, #5f625f); margin-bottom: -3px; }
.cover-link strong { display: block; color: var(--bonn-blue, #00457c); }
.cover-date { margin-top: 10px; font-size: .9rem; color: var(--bonn-muted, #5f625f); }
</style>

---
class: course-intro
section: opening
sectionTitle: Opening
---
# Introduction – Marc Rußwurm and the MEO Lab

<div class="narr">
  <div class="narr-me">
    <div class="narr-who">
      <img class="narr-photo" src="./figures/intro/staff-marc.jpg" alt="Portrait of Marc Rußwurm" />
      <div><strong>Marc Rußwurm</strong><span>Junior professor and<br>Emmy Noether group leader</span><em>Research stays: Oxford · Stanford · Vannes</em></div>
    </div>
    <CareerMap class="narr-map" />
  </div>
  <div class="narr-lab">
    <img class="narr-logo" src="./figures/intro/meo-lab-logo.png" alt="MEO Lab – Machine Learning in Earth Observation" />
    <img class="narr-group" src="./figures/intro/meo-lab-group.webp" alt="Group photo of the MEO Lab team, five people standing in the botanical garden next to Poppelsdorfer Schloss in autumn sunshine" />
  </div>
</div>

<style>
.narr { display: grid; grid-template-columns: 1.05fr 1fr; gap: 26px; height: 384px; margin-top: -4px; }
.narr-me { display: flex; flex-direction: column; gap: 8px; min-height: 0; }
.narr-who { display: flex; align-items: center; gap: 14px; }
.course-intro .narr-photo { width: 78px; height: 78px; border-radius: 50%; object-fit: cover; object-position: center top; border: 3px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,.22); }
.narr-who strong { display: block; font-size: 1rem; color: var(--bonn-blue, #00457c); }
.narr-who span { display: block; font-size: .7rem; line-height: 1.35; color: var(--bonn-text, #333); }
.narr-who em { display: block; margin-top: 2px; font-size: .6rem; color: var(--bonn-muted, #666); }
.narr-map { flex: 1; min-height: 0; align-items: flex-start !important; }
.narr-lab { display: flex; flex-direction: column; gap: 10px; min-height: 0; }
.course-intro .narr-logo { display: block; width: 100%; height: 70px; object-fit: contain; object-position: left center; }
.course-intro .narr-group { display: block; width: 100%; flex: 1; min-height: 0; object-fit: cover; object-position: 50% 62%; border-radius: 10px; box-shadow: 0 4px 14px rgba(0,0,0,.18); }
.narr-text { margin: 0; font-size: .74rem; line-height: 1.4; color: var(--bonn-text, #333); }
.narr-text b { color: var(--bonn-blue, #00457c); }
</style>

<!--
A few words about me: geodesy and geoinformation at TU Munich, with research stays in Oxford, Stanford and Vannes; environmental machine learning at EPFL in Lausanne; assistant professor for machine learning and remote sensing in Wageningen – and now junior professor and Emmy Noether group leader in Bonn. Looking at the map, I circled in on Bonn.

And I am not alone: I represent the MEO Lab – Machine Learning in Earth Observation – at the University of Bonn. The photo was taken in the botanical garden right next to Poppelsdorfer Schloss.
-->

---
class: course-intro
section: opening
sectionTitle: Opening
---
# Overview

<div class="ov">
  <div class="ov-card"><div class="ov-num">1</div><img class="ov-img" src="./figures/course-introduction/meteorite-valdes.jpg" alt="A meteorite on Antarctic blue ice" /><strong>Geospatial Challenges</strong><span>What do meteorites have to do with satellite data and machine learning?</span></div>
  <div class="ov-group">
    <div class="ov-group-head">Improving geospatial foundation models</div>
    <div class="ov-pair">
      <div class="ov-card"><div class="ov-num">2</div><img class="ov-img ov-round" src="./figures/hottake/minecraft-earth.jpg" alt="The Earth built from cubes, like a Minecraft world" /><strong>Continuous representations of space</strong><span>functional, not discrete</span></div>
      <div class="ov-card"><div class="ov-num">3</div><div class="ov-geo"><img class="ov-img ov-round" src="./figures/hottake/earth.png" alt="The Earth" /><img class="ov-logo" src="./figures/hottake/geoguessr-logo.png" alt="GeoGuessr logo" /></div><strong>Geodata-specific training objectives</strong><span>location as the key</span></div>
    </div>
  </div>
  <div class="ov-card"><div class="ov-num">4</div><div class="ov-ai"><img src="./figures/icon-brain.svg" alt="" /><img src="./figures/icon-map.svg" alt="" /></div><strong>Vision Forward</strong><span>How will AI assistants work on geospatial data?</span></div>
</div>

<div class="intro-credit">Meteorite: Maria Valdes · Minecraft Earth: Stable Diffusion Online, CC0 1.0 · GeoGuessr logo: Wikimedia Commons</div>

<style>
.ov { display: grid; grid-template-columns: 1fr 2.1fr 1fr; gap: 16px; margin: 20px -10px 0; align-items: end; }
.ov-card { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 24px 12px 14px; border-radius: 16px; background: #f3f6f9; border-top: 4px solid var(--bonn-blue, #00457c); text-align: center; min-height: 270px; box-sizing: border-box; }
.ov-num { position: absolute; top: -16px; left: 14px; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: var(--bonn-yellow, #fcba00); color: #222; font-weight: 700; }
.course-intro .ov-img { width: 120px; height: 120px; object-fit: cover; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,.2); }
.ov-icon { font-size: 3.2rem; color: var(--bonn-blue, #00457c); margin: 18px 0 14px; }
.ov-ai { width: 120px; height: 120px; display: flex; align-items: center; justify-content: center; gap: 8px; border-radius: 50%; background: var(--bonn-yellow, #fcba00); }
.course-intro .ov-ai img { width: 42px; height: 42px; }
.ov-card strong { font-size: .9rem; line-height: 1.25; color: var(--bonn-blue, #00457c); }
.ov-card span { font-size: .64rem; line-height: 1.4; color: var(--bonn-text, #333); }
.ov-group { display: flex; flex-direction: column; gap: 10px; }
.ov-group-head { padding: 6px 10px; border-radius: 10px; background: var(--bonn-blue, #00457c); color: #fff; text-align: center; font-size: .82rem; font-weight: 700; }
.ov-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.course-intro .ov-round { border-radius: 50%; }
.ov-geo { position: relative; width: 120px; height: 120px; }
.course-intro .ov-geo .ov-img { box-shadow: none; }
.course-intro .ov-logo { position: absolute; left: -10px; right: -10px; top: 50%; width: 140px; transform: translateY(-50%); }
.ov-fun { margin-top: auto; display: inline-flex; align-items: center; gap: 6px; padding: 2px 10px 2px 3px; border-radius: 99px; background: #fff; font-size: .56rem; font-style: italic; color: var(--bonn-muted, #5f625f); }
.course-intro .ov-fun img { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; }
</style>

<!--
What we will talk about today:
1. Geospatial challenges – what does finding meteorites have to do with satellite data and machine learning models?
2.–3. How to improve current geospatial foundation models:
2. Continuous, functional representations of space – instead of treating the world as discrete blocks (play less Minecraft).
3. Geodata-specific training objectives, with location as the key (think more like a GeoGuessr player).
4. Vision forward – how will AI assistants work on geospatial data?
-->

---
layout: bonn-section
sectionColor: "#00457c"
section: challenges
sectionTitle: Geospatial Challenges
---

# Our Amazing World

<div class="bonn-section-image amazing-globe">
  <video src="./figures/act1/epic-rotating-earth.mp4" autoplay muted loop playsinline preload="auto" aria-label="The Earth rotating, from DSCOVR EPIC images of 21 June 2026"></video>
</div>

<div class="bonn-section-citation">Globe: NASA EPIC Team, DSCOVR EPIC natural-colour images of 21 June 2026, interpolated between images.</div>

<style>
/* EPIC disk fills 890/1080 of the video frame: scale the video so the disk fills the circle */
.amazing-globe { position: relative; aspect-ratio: 1; width: min(calc(100% - 124px), 360px) !important; overflow: hidden; border-radius: 50%; box-shadow: 0 6px 22px rgba(0,0,0,.3); background: #000; }
.amazing-globe video { position: absolute; left: 50%; top: 50%; width: calc(100% * 1080 / 890); height: calc(100% * 1080 / 890); max-width: none; transform: translate(-50%, -50%); }
</style>

---
class: course-intro
section: challenges
sectionTitle: Geospatial Challenges
---
# Finding meteorites in Antarctic blue ice

<div class="intro-antarctica">
  <div>
    <div class="meteor-top">
      <figure class="meteor-photo"><img src="./figures/course-introduction/meteorite-valdes.jpg" alt="A meteorite on Antarctic blue ice" /><figcaption>Credit: Maria Valdes</figcaption></figure>
      <div>
        <p class="meteor-quote">“Scientists have recovered roughly 45,000 to 50,000 meteorites in Antarctica”<span><a href="https://science.nasa.gov/earth/earth-observatory/finding-meteorite-hotspots-in-antarctica-149554/">NASA Earth Observatory</a></span></p>
        <div class="intro-person"><img src="./figures/course-introduction/image12.png" alt="Veronica Tollenaar" /><span>Veronica Tollenaar<br />Vrije Universiteit Brussel</span></div>
      </div>
    </div>
    <img class="intro-ice-detail meteor-detail" src="./figures/course-introduction/image11.png" alt="Blue-ice prediction, uncertainty, radar backscatter, and satellite imagery" />
  </div>
  <img class="intro-ice-map" src="./figures/course-introduction/image10.png" alt="Antarctic blue-ice mapping results and regional detail maps" />
</div>
<div class="intro-credit">Tollenaar, V., Zekollari, H., Pattyn, F., Rußwurm, M., Kellenberger, B., Lhermitte, S., Izeboud, M., &amp; Tuia, D. (2024). Where the White Continent Is Blue: Deep Learning Locates Bare Ice in Antarctica. <em>Geophysical Research Letters</em>, 51(3), e2023GL106285. <a href="https://doi.org/10.1029/2023GL106285">doi:10.1029/2023GL106285</a></div>

<style>
.meteor-top { display: flex; gap: 18px; align-items: center; margin-bottom: 10px; }
.meteor-photo { margin: 0; width: 200px; flex: none; }
.meteor-photo img { width: 100%; display: block; border-radius: 3px; }
.meteor-photo figcaption { font-size: .45rem; color: #888; margin-top: 2px; }
.meteor-quote { font-size: .8rem; line-height: 1.35; color: var(--bonn-blue); font-weight: 600; margin: 0 0 6px; }
.meteor-quote span { display: block; font-size: .5rem; font-weight: 400; color: #888; margin-top: 3px; }
.meteor-quote a { color: #888; }
.course-intro .meteor-detail { max-height: 165px; }
</style>

<!-- Source: why_need_representations.pptx, slide 4. Lüneburg: NASA Earth Observatory statement and meteorite photo (Credit: Maria Valdes, phys.org 2023) added on request. -->

---
class: course-intro
section: challenges
sectionTitle: Geospatial Challenges
---
# Detecting litter in open waters

<div class="litter">
  <figure class="litter-beach"><img src="./figures/course-introduction/image7.png" alt="Marine litter washed ashore at Cuttings Beach" /><figcaption>Cuttings Beach, Durban · Image: Lisa Guastella</figcaption><div class="intro-satellite-label"><img src="./figures/course-introduction/image14.svg" alt="Satellite" />Sentinel-2 satellite</div></figure>
  <div class="litter-drift">
    <img src="./figures/course-introduction/image16.png" alt="Litter patches off Accra, Ghana, seen by PlanetScope and, 13 minutes later, by Sentinel-2: matching the patches between the two images shows how far and in which direction they drifted" />
    <div class="intro-person"><img src="./figures/course-introduction/image17.png" alt="Gabrielė Tijūnaitytė" /><span><strong>Gabrielė Tijūnaitytė</strong> · Wageningen, Bonn – matching litter patches between two satellites reveals their drift</span></div>
  </div>
</div>

<div class="intro-credit">Rußwurm, M., Venkatesa, S. J., &amp; Tuia, D. (2023). Large-scale detection of marine debris in coastal areas with Sentinel-2. <em>iScience</em>, 26(12). <a href="https://go.epfl.ch/marinedebrisdetector">Marine debris detector</a> · Tijūnaitytė, G., Dalsasso, E., &amp; Rußwurm, M. (2026). Cross-Sensor Matching of Marine Litter Patches in Satellite Double Acquisitions. ECCV Marine Vision Workshop (MaVi).</div>

<style>
.litter { display: grid; grid-template-columns: .8fr 1.35fr; gap: 26px; align-items: center; margin-top: 10px; }
.litter figure { margin: 0; }
.course-intro .litter-beach > img { width: 100%; max-height: 230px; object-fit: cover; border-radius: 6px; }
.litter-beach figcaption { font-size: .62rem; color: #555; margin-top: 4px; }
.course-intro .litter-drift > img { display: block; width: 100%; height: auto; border-radius: 6px; }
.litter-drift .intro-person { margin-top: 10px; }
.litter-drift .intro-person strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
Marine litter: plastic washed ashore (Durban), and floating in the open sea. Sentinel-2 can see larger floating patches.

Right: work by Gabrielė Tijūnaitytė (Wageningen, Bonn). Off Accra, Ghana, the same litter patches were captured twice within minutes – by PlanetScope at 09:58 and by Sentinel-2 at 10:11. Her model matches the patches between the two images (the small images on the right show one matched pair). The orange arrows show how far the patches drifted in those 13 minutes – from that we learn where the litter is going.
-->

---
class: course-intro
section: challenges
sectionTitle: Geospatial Challenges
---
# Tree species classification

<div class="intro-person intro-person-right"><img src="./figures/course-introduction/image21.jpeg" alt="Takayuki Ishikawa" /><span>Takayuki Ishikawa · WUR MSc student</span></div>
<div class="intro-trees trees-lue"><img src="./figures/course-introduction/tree-species-chart-left.svg" alt="Tree species classification task: National Forest Inventory plots and satellite image time series with two temporal profiles" /><img src="./figures/course-introduction/image22.png" alt="Detailed tree-species map of a forest region" /><img src="./figures/course-introduction/image20.png" alt="Dutch Forest Inventory locations and the detailed study region" /></div>
<div class="intro-credit">Ishikawa, T., Bonannella, C., Lerink, B. J. W., &amp; Rußwurm, M. (2026). Assessing the effectiveness of deep embeddings for tree species classification in the Dutch Forest Inventory. <em>Science of Remote Sensing</em>, 14, 100498. <a href="https://doi.org/10.1016/j.srs.2026.100498">doi:10.1016/j.srs.2026.100498</a></div>

<style>
/* Lüneburg: only the left column of the chart (task + time series), larger maps */
.course-intro .trees-lue { height: 292px; gap: 26px; margin-top: 0; }
.course-intro .trees-lue img, .course-intro .trees-lue img:first-child { width: auto; height: 100%; object-fit: contain; }
</style>

<!-- Source: why_need_representations.pptx, slide 8. Source chart recovered from the PDF embedded in image23.emf and converted to SVG; original EMF also retained. Lüneburg version: chart cropped to its left column (tree-species-chart-left.svg), maps enlarged. -->

---
class: course-intro
section: challenges
sectionTitle: Geospatial Challenges
---
# … and Many More
## Niche, challenging and important problems to address with geospatial data

<div class="slice-experts">
  <div class="slice-card slice-shown">
    <img class="slice-result" src="./figures/course-introduction/image10.png" alt="Map of blue ice in Antarctica" />
    <div class="slice-who"><img class="slice-face" src="./figures/course-introduction/image12.png" alt="Veronica Tollenaar" /><div><strong>Blue ice in Antarctica</strong><span>Veronica Tollenaar</span></div></div>
  </div>
  <div class="slice-card slice-shown">
    <img class="slice-result" src="./figures/course-introduction/image16.png" alt="Drifting litter patches off Accra" />
    <div class="slice-who"><img class="slice-face" src="./figures/course-introduction/image17.png" alt="Gabrielė Tijūnaitytė" /><div><strong>Marine litter drift</strong><span>Gabrielė Tijūnaitytė</span></div></div>
  </div>
  <div class="slice-card">
    <img class="slice-result" src="./figures/act3/slice-samselect.webp" alt="Sentinel-2 band combinations selected for spotting marine litter off Accra, Durban and at the Plastic Litter Project 2021" style="object-position: 50% 20%" />
    <div class="slice-who"><img class="slice-face" src="./figures/act3/joost-van-dalen.jpg" alt="Joost van Dalen" /><div><strong>Marine litter detection</strong><span>Joost van Dalen</span></div></div>
  </div>
  <div class="slice-card slice-shown">
    <img class="slice-result" src="./figures/act3/slice-trees.webp" alt="Map of tree species in a Dutch forest region" />
    <div class="slice-who"><img class="slice-face" src="./figures/course-introduction/image21.jpeg" alt="Takayuki Ishikawa" /><div><strong>Tree species</strong><span>Takayuki Ishikawa</span></div></div>
  </div>
  <div class="slice-card">
    <img class="slice-result slice-result-forest" src="./figures/act3/forest-gain-tce.webp" alt="Forest gain in the Swiss Alps mapped by a model" />
    <div class="slice-who"><img class="slice-face" src="./figures/act3/thien-anh-nguyen.jpeg" alt="Thien-Anh Nguyen" /><div><strong>Forest change in the Alps</strong><span>Thien-Anh Nguyen</span></div></div>
  </div>
  <div class="slice-card">
    <img class="slice-result" src="./figures/act3/slice-plastics.webp" alt="Plastic litter detected among water hyacinths in a river" />
    <div class="slice-who"><img class="slice-face" src="./figures/course-introduction/image9.png" alt="Giel Hagenbeek" /><div><strong>Plastics in rivers</strong><span>Giel Hagenbeek</span></div></div>
  </div>
  <div class="slice-card">
    <img class="slice-result" src="./figures/act3/slice-wildclip.webp" alt="Camera-trap photos of lions retrieved by a text query" />
    <div class="slice-who"><img class="slice-face" src="./figures/course-introduction/image19.jpg" alt="Valentin Gabeff" /><div><strong>Wildlife in camera traps</strong><span>Valentin Gabeff</span></div></div>
  </div>
  <div class="slice-card">
    <img class="slice-result" src="./figures/act3/slice-hydrology.webp" alt="River discharge during a flood event in September 2016: observations, LSTM predictions and a hydrological simulation" style="object-position: 50% 55%" />
    <div class="slice-who"><img class="slice-face" src="./figures/act3/corinna-frank.jpg" alt="Corinna Frank" /><div><strong>Hydrological modelling</strong><span>Corinna Frank</span></div></div>
  </div>
</div>

<style>
.slice-experts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 6px -20px 0; }
.slice-card { border-radius: 12px; background: #f3f6f9; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,.08); }
/* the three shown earlier in the talk */
.slice-shown { box-shadow: 0 0 0 3px var(--bonn-yellow, #fcba00), 0 2px 8px rgba(0,0,0,.15); }
.course-intro .slice-result { display: block; width: 100%; height: 100px; object-fit: cover; }
.course-intro .slice-result-forest { object-position: 100% 100%; }
.slice-who { display: flex; align-items: center; gap: 10px; padding: 8px 10px 9px; }
.course-intro .slice-face { flex: 0 0 auto; width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.2); }
.slice-who strong { display: block; font-size: .78rem; line-height: 1.2; color: var(--bonn-blue, #00457c); }
.slice-who span { display: block; font-size: .64rem; color: var(--bonn-muted, #666); }
</style>

<!--
Highlighted (yellow frame): the three applications shown before – blue ice, marine litter drift, tree species.
Source: 20261202_DiesAcademicus, slide 28 ("Expert-led studies use only a slice of the pile") – the cards only.

And there are many more applications – things we can analyse with geospatial data that we haven't even thought about, often very niche: blue ice in Antarctica (Veronica Tollenaar), marine litter drift (Gabrielė Tijūnaitytė), forest change in the Alps (Thien-Anh Nguyen), plastics in rivers (Giel Hagenbeek), wildlife in camera traps (Valentin Gabeff), tree species (Takayuki Ishikawa), marine litter detection (Joost van Dalen), hydrological modelling (Corinna Frank).
-->

---
class: course-intro
clicks: 4
section: challenges
sectionTitle: Geospatial Challenges
---
# Geodata and Models for Informed Decisions

<WorldToDecisions :step="$clicks" />

<div class="intro-credit">Globe: NASA EPIC Team, DSCOVR EPIC natural-colour images of 21 June 2026, interpolated between images. Satellites: OECD (2023), <em>The Space Economy in Figures</em> – more than 1,000 operational Earth observation and Earth science satellites as of late 2022.</div>

<!--
Merges "We need models to make informed decisions" and "We need effective representations of heterogeneous geodata" (both in the hidden appendix).

Our world. To take good decisions about our planet, we need to understand it. How do we get there?
Click: First, we need geodata – measurements of our environment, tied to coordinates. More than a thousand Earth observation satellites, petabytes of Sentinel-2 data, retrievable within seconds.
Click: Then we need models that turn these data into understanding – from classic feature engineering to deep learning, self-supervised foundation models, and now geospatial Earth embeddings.
Click: Only with both can we make informed decisions – on deforestation, policy, agricultural economics, climate change, urbanization.
Click: Geodata and models – that is the core research of the MEO Lab.
-->

---
class: course-intro
section: challenges
sectionTitle: Geospatial Challenges
---
# Remote Sensing Foundation Models (RSFMs)
## are the solution?

<div class="mm">
  <figure>
    <img src="./figures/dofa-foundation-model.webp" alt="Diagram of the DOFA foundation model: data from different sensors – aerial images, multispectral, hyperspectral and radar satellite images – flow into one unified multimodal Earth foundation model used for downstream tasks" />
    <figcaption><strong>DOFA</strong> – one model for many sensors<span class="mm-sub">trained on aerial RGB (NAIP), multispectral (Sentinel-2, Gaofen-2), hyperspectral (EnMAP) and radar (Sentinel-1) – the encoder adapts to each sensor's wavelengths</span></figcaption>
  </figure>
  <figure>
    <img src="./figures/alphaearth-embeddings.png" alt="AlphaEarth Foundations: a globe with a location in Mexico, a zoomed-in map coloured by three of the 64 embedding dimensions, the stack of 64 embedding fields A00 to A63, and the embedding vector A as a point on the 63-dimensional unit sphere" />
    <figcaption><strong>AlphaEarth Foundations</strong> – a 64-dim. embedding for every 10 m pixel<span class="mm-sub">trained on optical (Sentinel-2, Landsat 8/9), radar (Sentinel-1, ALOS PALSAR-2), lidar (GEDI), elevation (Copernicus DEM), climate (ERA5-Land), gravity (GRACE) and geotagged text (Wikipedia)</span></figcaption>
  </figure>
</div>

<div class="intro-credit">Left: Xiong, Z., et al. (2024). Neural plasticity-inspired multimodal foundation model for Earth observation (DOFA). arXiv:2403.15356; figure via the Esri ArcGIS Blog. · Right: Brown, C. F., et al. (2025). AlphaEarth Foundations: An embedding field model for accurate and efficient global mapping from sparse label data. arXiv:2507.22291.</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.course-intro .intro-credit { position: absolute; left: 72px; right: 100px; bottom: 42px; font-size: .54rem; line-height: 1.3; color: #666; }
.mm { display: grid; grid-template-columns: 2.02fr 2.81fr; gap: 28px; align-items: start; margin: 50px -40px 0 -20px; }
.mm figure { margin: 0; display: flex; flex-direction: column; align-items: center; min-width: 0; }
.course-intro .mm img { display: block; width: 100%; height: auto; }
.mm figcaption { margin-top: 14px; text-align: center; font-size: .8rem; color: var(--bonn-text, #333); }
.mm figcaption strong { color: var(--bonn-blue, #00457c); }
.mm-sub { display: block; margin-top: 6px; font-size: .62rem; line-height: 1.4; color: var(--bonn-muted, #666); }
</style>

<!--
Remote sensing is vision – but multi-modal: many sensors, many bands, many resolutions.
Left: DOFA takes data from many different sensors into one foundation model – trained on aerial RGB (NAIP), multispectral (Sentinel-2, Gaofen-2), hyperspectral (EnMAP) and radar (Sentinel-1) images; a hypernetwork generates the input layer from the wavelengths of each sensor's bands.
Right: AlphaEarth Foundations (Google DeepMind) is trained on many sources at once – optical (Sentinel-2, Landsat), radar (Sentinel-1, ALOS PALSAR-2), lidar (GEDI), elevation, climate (ERA5-Land), gravity (GRACE) and geotagged Wikipedia text – and turns all of this into an embedding field: for every 10 m pixel on Earth a 64-dimensional vector on the unit sphere – here three of the 64 dimensions shown as colours.
-->

---
class: course-intro
section: challenges
sectionTitle: Geospatial Challenges
---
# Remote Sensing Foundation Models (RSFMs)
## are outperformed by simple supervised baselines

<div class="pg-layout">
<div class="pg-wrap">
    <div class="pg">
    <div class="pg-title">PANGAEA: # datasets in top-2 (of 11)</div>
    <div class="pg-row sup"><span class="pg-name">UNet</span><span class="pg-track"><span class="pg-bar" style="width:100.0%"></span></span><span class="pg-val">6</span></div>
    <div class="pg-row"><span class="pg-name">Scale-MAE</span><span class="pg-track"><span class="pg-bar" style="width:50.0%"></span></span><span class="pg-val">3</span></div>
    <div class="pg-row"><span class="pg-name">CROMA</span><span class="pg-track"><span class="pg-bar" style="width:33.3%"></span></span><span class="pg-val">2</span></div>
    <div class="pg-row"><span class="pg-name">DOFA</span><span class="pg-track"><span class="pg-bar" style="width:33.3%"></span></span><span class="pg-val">2</span></div>
    <div class="pg-row"><span class="pg-name">RemoteCLIP</span><span class="pg-track"><span class="pg-bar" style="width:33.3%"></span></span><span class="pg-val">2</span></div>
    <div class="pg-row sup"><span class="pg-name">ViT</span><span class="pg-track"><span class="pg-bar" style="width:33.3%"></span></span><span class="pg-val">2</span></div>
    <div class="pg-row"><span class="pg-name">Prithvi</span><span class="pg-track"><span class="pg-bar" style="width:16.7%"></span></span><span class="pg-val">1</span></div>
    <div class="pg-row"><span class="pg-name">SpectralGPT</span><span class="pg-track"><span class="pg-bar" style="width:16.7%"></span></span><span class="pg-val">1</span></div>
    <div class="pg-row"><span class="pg-name">S12-DINO</span><span class="pg-track"><span class="pg-bar" style="width:16.7%"></span></span><span class="pg-val">1</span></div>
    <div class="pg-row"><span class="pg-name">SatlasNet</span><span class="pg-track"><span class="pg-bar" style="width:0.0%"></span></span><span class="pg-val">0</span></div>
    <div class="pg-more">+ 4 more foundation models with ≤ 1</div>
  </div>
  <div class="pg-legend"><span class="sup">supervised baseline</span><span>foundation model</span></div>
  <p class="objective-note">UNet: 15M parameters, no pretraining – foundation models: up to 350M</p>
  <p class="pg-cite">Marsocci, Jia, et al. (2026). PANGAEA. <em>IEEE GRSM</em>, Table 5 (100% labels)</p>
</div>
<div v-click class="pg-take">
  <p class="pg-take-head">Domain experts rightly remain <strong>skeptical</strong></p>
  <div class="pg-est"><span class="pg-est-tag">established</span>
    <ul><li>classic machine learning</li><li>feature engineering</li><li>supervised learning with annotations</li></ul>
  </div>
  <p class="pg-q">What holds current geospatial foundation models back?</p>
</div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.pg-cite { margin: 3px 0 0; font-size: .52rem; color: var(--bonn-muted, #666); }
.pg { width: 290px; height: 249px; box-sizing: border-box; padding: 8px 12px; border-radius: 8px; background: #f3f6f9; display: flex; flex-direction: column; justify-content: space-between; }
.pg-title { font-size: .62rem; font-weight: 700; color: var(--bonn-muted, #666); margin-bottom: 2px; }
.pg-row { display: grid; grid-template-columns: 74px 1fr 14px; align-items: center; gap: 6px; font-size: .62rem; line-height: 1; color: var(--bonn-text, #333); }
.pg-name { text-align: right; white-space: nowrap; }
.pg-track { height: 12px; }
.pg-bar { display: block; height: 100%; min-width: 2px; border-radius: 2px; background: var(--bonn-blue, #00457c); }
.pg-row.sup .pg-bar { background: var(--bonn-yellow, #f2c300); }
.pg-row.sup .pg-name, .pg-row.sup .pg-val { font-weight: 700; }
.pg-val { font-variant-numeric: tabular-nums; }
.pg-more { font-size: .56rem; font-style: italic; color: var(--bonn-muted, #666); padding-left: 80px; }
.pg-legend { display: flex; gap: 14px; margin-top: 8px; font-size: .62rem; color: var(--bonn-text, #333); }
.pg-legend span::before { content: ''; display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 5px; vertical-align: -1px; background: var(--bonn-blue, #00457c); }
.pg-legend span.sup::before { background: var(--bonn-yellow, #f2c300); }
.objective-note { margin: 6px 0 0; font-size: .62rem; color: var(--bonn-muted, #666); }
/* chart left, takeaway right */
.pg-layout { display: grid; grid-template-columns: 1fr 270px; gap: 24px; align-items: start; margin: 0 -20px 0 -10px; }
.pg-take { display: flex; flex-direction: column; gap: 12px; padding: 16px 16px; border-radius: 14px; background: #f3f6f9; border-top: 4px solid var(--bonn-blue, #00457c); margin-top: 6px; }
.pg-take-head { margin: 0; font-size: .9rem; line-height: 1.35; color: var(--bonn-text, #222); }
.pg-take-head strong { color: var(--bonn-blue, #00457c); }
.pg-est { padding: 8px 12px; border-radius: 10px; background: #fff; }
.pg-est-tag { display: inline-block; padding: 1px 10px; border-radius: 99px; background: var(--bonn-yellow, #fcba00); color: #222; font-size: .6rem; font-weight: 700; }
.pg-est ul { margin: 6px 0 0; padding-left: 1.1em; font-size: .7rem; line-height: 1.5; color: var(--bonn-text, #333); }
.pg-q { margin: 0; padding: 10px 12px; border-radius: 10px; background: var(--bonn-blue, #00457c); color: #fff; font-size: .82rem; font-weight: 700; line-height: 1.35; }
/* Lüneburg: the chart alone, scaled up */
.pg-wrap { display: flex; flex-direction: column; align-items: flex-start; margin-top: 6px; }
.pg-wrap .pg { width: 500px; height: 262px; padding: 8px 18px; }
.pg-wrap .pg-title, .pg-wrap .pg-row, .pg-wrap .pg-legend { font-size: .78rem; }
.pg-wrap .pg-row { grid-template-columns: 100px 1fr 20px; }
.pg-wrap .pg-track { height: 15px; }
.pg-wrap .pg-more { font-size: .66rem; padding-left: 106px; }
.pg-wrap .objective-note { font-size: .7rem; }
</style>

<!--
Source: 20261207_NEF_Hackathon, right column of "Remote Sensing FMs Are Trained to Answer:".

The benchmarks show it. PANGAEA compared 14 models on 11 datasets – floods, burn scars, crops, land cover, biomass. With full training labels, a plain UNet – 15 million parameters, trained from scratch, no pretraining – is among the top two on 6 of 11 datasets, more than any foundation model. Best foundation model, Scale-MAE: 3. The authors: foundation models "do not consistently outperform supervised models". On AI4SmallFarms the UNet reaches 46 mIoU, the best foundation model 27.
Fair caveat: with only 10% of the labels, CROMA leads (top-2 on 6) and the UNet drops to 2 – pretraining helps when labels are scarce. But the big promise does not hold yet.
Click – right: so domain experts rightly remain skeptical and use established methods – classic machine learning, feature engineering, supervised learning with annotations. Which raises the question: what holds the current geospatial foundation models back?
-->

---
class: course-intro
section: challenges
sectionTitle: Geospatial Challenges
hide: true
---
# Geospatial practitioners rightly rely on
## feature design and classic machine learning models

<div class="practice">
  <div class="practice-col">
    <carbon-settings-adjust class="practice-icon" />
    <div class="practice-head">Feature design +<br />classic machine learning</div>
    <ul>
      <li>Hand-designed features, e.g. spectral indices like NDVI</li>
      <li>Random forests, SVMs</li>
    </ul>
    <div class="practice-tag">most used</div>
  </div>
  <div v-click class="practice-col">
    <carbon-machine-learning-model class="practice-icon" />
    <div class="practice-head">Supervised<br />deep learning</div>
    <ul>
      <li>CNNs, U-Nets trained on task labels</li>
      <li>Sometimes initialised with pre-trained self-supervised models</li>
    </ul>
    <div class="practice-tag">for technology-savvy practitioners</div>
  </div>
  <div v-click class="practice-col practice-out">
    <carbon-earth class="practice-icon" />
    <div class="practice-head">Geospatial<br />foundation models</div>
    <ul>
      <li>Too experimental</li>
      <li>Too incomplete</li>
      <li>Too uncertain</li>
    </ul>
    <div class="practice-tag">rarely used</div>
    <svg class="practice-cross" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="8" y1="8" x2="92" y2="92" /><line x1="92" y1="8" x2="8" y2="92" /></svg>
  </div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.practice { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 26px; margin: 28px -10px 0; }
.practice-col { position: relative; display: flex; flex-direction: column; align-items: center; padding: 20px 18px 18px; border-radius: 14px; background: #f3f6f9; min-height: 270px; }
.practice-icon { font-size: 3rem; color: var(--bonn-blue, #00457c); }
.practice-head { margin: 10px 0 12px; text-align: center; font-size: 1rem; font-weight: 700; line-height: 1.25; color: var(--bonn-blue, #00457c); }
.practice-col ul { margin: 0; padding-left: 1.1em; font-size: .78rem; line-height: 1.4; color: var(--bonn-text, #333); }
.practice-col li { margin-bottom: 6px; }
.practice-tag { margin-top: auto; padding: 2px 12px; border-radius: 99px; background: var(--bonn-yellow, #fcba00); color: #222; font-size: .68rem; font-weight: 700; white-space: nowrap; }
.practice-out { background: #f1f1f1; }
.practice-out .practice-tag { background: #d6d7d6; color: #5f625f; }
.practice-out .practice-icon, .practice-out .practice-head, .practice-out ul { color: #8a8c8a; }
.practice-cross { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }
.practice-out > :not(.practice-cross) { position: relative; z-index: 1; }
.practice-out ul li { background: #f1f1f1; }
.practice-cross line { stroke: #c9cac9; stroke-width: 3; vector-effect: non-scaling-stroke; }
</style>

<!--
So what do geospatial practitioners actually use?
Left: most still – and rightly – rely on feature design – spectral indices like NDVI – and classic machine learning: random forests, SVMs.
Click – middle: the technology-savvy practitioners train supervised models – CNNs, U-Nets – on their task labels, sometimes starting from pre-trained self-supervised weights.
Click – right: geospatial foundation models are rarely used in practice – too experimental, too incomplete, too uncertain.
-->

---
class: course-intro
section: challenges
sectionTitle: Geospatial Challenges
hide: true
---
# There Is No ChatGPT for Our Planet – Yet

<div class="parallel">
  <div class="parallel-row">
    <div class="parallel-who"><carbon-chat /> The internet</div>
    <div class="parallel-cell"><carbon-data-base class="parallel-icon" /><span><strong>15+ years</strong> of text and images collected online</span></div>
    <div class="parallel-arrow" aria-hidden="true"></div>
    <div class="parallel-cell parallel-model"><carbon-machine-learning-model class="parallel-icon" /><span><strong>Large AI models</strong> – ChatGPT, Claude – learned from all of it, without hand-made labels</span></div>
    <div class="parallel-take"><div>“… and the detective is <span class="mask-tok">&lt;mask&gt;</span>”</div></div>
  </div>
  <div v-click class="parallel-row">
    <div class="parallel-who"><carbon-earth /> Our planet</div>
    <div class="parallel-cell"><carbon-satellite class="parallel-icon" /><span><strong>20+ years</strong> of satellite images of every place on Earth</span></div>
    <div class="parallel-arrow" aria-hidden="true"></div>
    <div class="parallel-cell parallel-model parallel-missing"><carbon-help class="parallel-icon" /><span>An intelligent model that learns from <strong>all geospatial data</strong> does not exist</span></div>
    <div v-click class="parallel-take"><div><s>What is under the <span class="mask-tok">&lt;mask&gt;</span>?</s></div><div><strong>What makes this place unique?</strong></div></div>
  </div>
</div>

<style>
.parallel { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-top: 4px; }
.parallel-row { display: flex; flex-direction: column; align-items: stretch; gap: 0; }
.parallel-who { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; font-size: 1rem; color: var(--bonn-blue, #00457c); margin-bottom: 10px; }
.parallel-who svg { font-size: 1.5rem; flex: 0 0 auto; }
.parallel-cell { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border-radius: 12px; background: #f3f6f9; font-size: .85rem; line-height: 1.4; color: var(--bonn-text, #333); min-height: 74px; }
.parallel-cell strong { color: var(--bonn-blue, #00457c); }
.parallel-icon { flex: 0 0 auto; font-size: 2.2rem; color: var(--bonn-blue, #00457c); }
.parallel-model { border: 2px solid var(--bonn-blue, #00457c); background: #fff; min-height: 94px; }
.parallel-missing { border-style: dashed; }
.parallel-arrow { align-self: center; width: 0; height: 24px; margin: 4px 0 12px; border-left: 4px solid var(--bonn-yellow, #fcba00); position: relative; }
.parallel-arrow::after { content: ""; position: absolute; left: -12px; bottom: -14px; border: 10px solid transparent; border-top: 16px solid var(--bonn-yellow, #fcba00); }
.parallel-take { margin-top: 14px; padding: 10px 16px; border-radius: 12px; background: #fff8dc; border-left: 6px solid var(--bonn-yellow, #f2c300); text-align: center; font-size: .95rem; line-height: 1.45; color: var(--bonn-text, #333); min-height: 66px; display: flex; flex-direction: column; justify-content: center; }
.parallel-take s { color: var(--bonn-muted, #5f625f); text-decoration-thickness: 2px; font-size: .85rem; }
.parallel-take s .mask-tok { background: #e3e4e3; color: var(--bonn-muted, #5f625f); font-weight: 400; text-decoration: line-through; }
.parallel-take strong { color: var(--bonn-blue, #00457c); }
.mask-tok { padding: 0 5px; border-radius: 4px; background: var(--bonn-yellow, #f2c300); color: #fff; font-weight: 700; }
.parallel-message { margin-top: 26px; text-align: center; font-size: 1.15rem; color: var(--bonn-text, #222); }
</style>

<!--
Language has seen this advance – geospatial data has not. The parallel to the internet.

For 15 years and more, we humans collected text and images on the internet – and for a long time, most of it was just lying there, used by search engines, not "understood". Then large AI models like ChatGPT and Claude learned from all of it – without anyone labelling the data by hand. That is what made them so powerful.
Click: Our planet has the same kind of archive: more than twenty years of satellite images of every place on Earth. But we use it piece by piece, study by study, with expert labels. A model that learns from all of it – a ChatGPT for our planet – does not exist yet. Technologically, it should be possible.
Click: The question is: how could such a model learn, without an expert labelling every image? The answer comes from a game.
-->

---
layout: bonn-section
sectionColor: "#00457c"
section: minecraft
sectionTitle: Less Minecraft
---

# What holds foundation models back? <span class="ht-n">#1</span><span class="ht-sub">We store the Earth in discrete data chunks – as in a Minecraft world</span>

<div class="ht-full"><img src="./figures/hottake/minecraft-earth.jpg" alt="The Earth built from cubes, like a Minecraft world" /></div>

<div class="bonn-section-citation ht-cite">Image: Stable Diffusion Online, CC0 1.0</div>

<style>
.ht-n { color: var(--bonn-yellow, #fcba00); }
.ht-sub { display: block; margin-top: 22px; font-size: 1.05rem; font-weight: 400; line-height: 1.4; opacity: .95; }
.ht-full { position: absolute; grid-column: 1 / -1; grid-row: 1 / -1; left: 50%; right: 0; top: 0; bottom: 0; overflow: hidden; z-index: 1; }
.course-intro .ht-full img, .ht-full img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ht-geo { display: flex; align-items: center; justify-content: center; background: #000; }
.ht-geo .ht-earth { width: 86%; height: auto; object-fit: contain; }
.ht-geo .ht-logo { position: absolute; left: 6%; right: 6%; top: 50%; width: 88%; height: auto; transform: translateY(-50%); object-fit: contain; }
.ht-cite { position: relative; z-index: 2; color: #fff !important; text-shadow: 0 1px 3px rgba(0,0,0,.8); }
</style>

<!--
What holds foundation models back? Reason number 1: we store the Earth in discrete data chunks – blocks, as in a Minecraft world.
-->

---
class: course-intro
section: minecraft
sectionTitle: Less Minecraft
clicks: 4
transition: fade
---
# {{ ['Geodata as Discrete Rasters, Polygons, Lines, and Points', 'Problem: Current Geodata Is Heterogeneous', 'Geodata Are Samples from the Earth’s Continuous Fields', 'Geodata Are Samples from the Earth’s Continuous Fields', 'Location Encoder Neural Networks as Universal Geodata Encoders'][$clicks] }}
## {{ ['Not so different to a Minecraft world', 'Heterogeneity creates complexity', '', 'Location is the primary key to join all geodata', 'Neural networks as implicit neural representations (INR) of geospatial information'][$clicks] }}

<div class="gs-wrap"><GeodataStory :step="$clicks" :scale="0.78" /></div>

<div v-if="$clicks === 0" class="intro-credit">Image right: Stable Diffusion Online, CC0 1.0</div>

<style>
/* stage at a fixed place, so a two-line title does not move the diagram between steps */
.gs-wrap { position: absolute; left: 0; right: 0; top: 214px; }
</style>

<!--
Source: Hot_Take.pptx (Open Earth Monitor – Global Workshop 2026), slides 2–5, as one animated story (components/GeodataStory.vue).

Geodata is discrete rasters, polygons, lines and points – not so different from a Minecraft world: vector data like building footprints, raster data in various resolutions, complex numbers from radar, point tracks from lidar.
Click: and that creates the problem: current geodata is heterogeneous, and this heterogeneity creates complexity. We build data cubes to align the different modalities, and need different encoders or tokenizers to put them into foundation models.
Click: the answer is to zoom out: our world on the left is continuous, and geodata are only samples from the Earth's continuous fields.
Click: then location – the coordinates – is the primary key that joins all geodata.
Click: location encoder neural networks as universal geodata encoders – neural networks as implicit neural representations (INR) of geospatial information: one single location encoder can represent all these heterogeneous fields. Geodata is only heterogeneous because we treat it as heterogeneous; with a location encoder as a unifying single encoder, we get something much simpler that naturally combines very different data modalities.
-->

---
class: course-intro
section: minecraft
sectionTitle: Less Minecraft
---
# Vision 1: Store the Earth in Neural Network Weights

<div class="ps-text ps-text-top">Moving away from discrete rasters, points, vectors, polygons …</div>
<div class="ps-fig"><DiscreteToImplicit :scale="0.46" /></div>
<div class="ps-text ps-text-bottom">… towards continuous geospatial fields in neural network weights</div>

<style>
.ps-text { font-size: 1.05rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
.ps-text-top { margin-top: 2px; }
.ps-text-bottom { text-align: right; margin-top: 4px; }
.ps-fig { display: flex; justify-content: center; margin-top: 6px; }
</style>

<!--
Source: Hot_Take.pptx, slide 6; diagram: components/DiscreteToImplicit.vue (also used on "Can GeoINRs Unlock Scaling Laws?").

Vision 1 – a paradigm shift: moving away from discrete rasters, points, vectors, polygons – the explicit, discrete geospatial database – towards continuous geospatial fields in neural network weights: geospatial implicit neural representations.
-->

---
class: course-intro
section: minecraft
sectionTitle: Less Minecraft
clicks: 1
---
# The Gap: The Earth as a Function – but at Low Resolution

<div class="gap2">
  <div class="gap2-col">
    <div class="gap2-head">Earth as a functional field – <strong>done for decades</strong></div>
    <img class="gap2-img" src="./figures/gap/gravity-anomalies-grace.jpg" alt="Two globes coloured by Earth's gravity field anomalies in milligals, from −50 to 50, measured by the GRACE satellite mission" />
    <ul>
      <li>e.g. Earth's gravity field in geodesy – a function on the sphere</li>
      <li>but: <strong>very low resolution</strong></li>
    </ul>
  </div>
  <div class="gap2-col" :class="{ 'gap2-dim': $clicks < 1 }">
    <div class="gap2-head">Neural networks are <strong>universal function approximators</strong></div>
    <div class="gap2-nn">
      <span class="gap2-io">(φ, λ)</span>
      <span class="gap2-arrow" aria-hidden="true"></span>
      <carbon-machine-learning-model class="gap2-icon" />
      <span class="gap2-arrow" aria-hidden="true"></span>
      <span class="gap2-io">value</span>
    </div>
    <div class="gap2-formula"><i>f</i><sub>θ</sub>(φ, λ) ≈ field(φ, λ)</div>
    <ul>
      <li>They approximate almost any function</li>
      <li><strong>Why not also functions on the sphere?</strong></li>
    </ul>
  </div>
</div>

<div class="intro-credit">Image: Earth's gravity field anomalies from the GRACE mission (NASA / German Aerospace Center), via Wikimedia Commons, public domain.</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.55rem; white-space: nowrap; }
.gap2 { display: grid; grid-template-columns: 1fr 1fr; gap: 34px; margin: 6px -10px 0; }
.gap2-col { display: flex; flex-direction: column; align-items: center; padding: 16px 18px; border-radius: 14px; background: #f3f6f9; transition: opacity .5s ease; }
.gap2-dim { opacity: 0; }
.gap2-head { text-align: center; font-size: .9rem; line-height: 1.35; color: var(--bonn-text, #333); margin-bottom: 12px; min-height: 2.7em; }
.gap2-head strong { color: var(--bonn-blue, #00457c); }
.course-intro .gap2-img { height: 165px; width: auto; border-radius: 6px; }
.gap2-col ul { margin: 12px 0 0; padding-left: 1.1em; font-size: .78rem; line-height: 1.45; align-self: stretch; }
.gap2-col li strong { color: var(--bonn-blue, #00457c); }
.gap2-nn { height: 120px; display: flex; align-items: center; gap: 12px; }
.gap2-icon { font-size: 5rem; color: var(--bonn-blue, #00457c); }
.gap2-io { font-family: 'Times New Roman', serif; font-style: italic; font-size: 1.15rem; color: #222; }
.gap2-arrow { position: relative; width: 34px; height: 3px; background: #222; }
.gap2-arrow::after { content: ""; position: absolute; right: -2px; top: -5px; border: 6.5px solid transparent; border-left: 10px solid #222; border-right-width: 0; }
.gap2-formula { margin-top: 10px; padding: 6px 16px; border-radius: 10px; background: #fff; font-family: 'Times New Roman', serif; font-size: 1.15rem; color: var(--bonn-blue, #00457c); }
</style>

<!--
The gap.
Left: expressing the Earth as a functional field is nothing new – geodesy has done it for decades, for example for Earth's gravity field: a smooth function on the sphere, here the gravity anomalies measured by the GRACE mission. But these functional representations of the Earth are very low resolution.
Click – right: neural networks are universal function approximators. So why not also approximate functions on the sphere – at high resolution?
-->

---
class: course-intro
section: minecraft
sectionTitle: Less Minecraft
clicks: 3
---
# Location encoders: Spherical Harmonics and Slepian Functions

<div class="enc-papers">
  <div class="enc-paper" :class="{ 'enc-on': $clicks === 1 || $clicks === 2, 'enc-off': $clicks === 3 }">
    <a href="https://openreview.net/forum?id=PudduufFLa" target="_blank" rel="noopener noreferrer"><img src="./figures/papers/s1p2-sh-siren.png" alt="First page of the paper" /></a>
    <div>
      <div class="enc-venue">ICLR 2024</div>
      <strong>Geographic Location Encoding with Spherical Harmonics and Sinusoidal Representation Networks</strong>
      <div class="enc-authors">Rußwurm, Klemmer, Rolf, Zbinden, Tuia</div>
    </div>
  </div>
  <div class="enc-paper" :class="{ 'enc-on': $clicks === 3, 'enc-off': $clicks === 1 || $clicks === 2 }">
    <a href="https://openreview.net/forum?id=eWQQ0tO0kB" target="_blank" rel="noopener noreferrer"><img src="./figures/papers/s1p4-slepian.png" alt="First page of the paper" /></a>
    <div>
      <div class="enc-venue">ICML 2026</div>
      <strong>Localized, High-resolution Geographic Representations with Slepian Functions</strong>
      <div class="enc-authors">Rao, Crasto, Ooms, Rolnick, Klemmer, Rußwurm</div>
    </div>
  </div>
</div>

<div class="enc-stage">
  <Transition name="enc-fade">
    <LocationEncoderFigure v-if="$clicks === 1 || $clicks === 2" key="sh" mode="sh" :step="$clicks - 1" :scale="0.96" class="enc-fig" />
    <LocationEncoderFigure v-else-if="$clicks >= 3" key="slepian" mode="slepian" :scale="0.96" class="enc-fig" />
  </Transition>
</div>

<div v-if="$clicks === 1 || $clicks === 2" class="intro-credit">Figure redrawn from Fig. 2 of Rußwurm, Klemmer, Rolf, Zbinden &amp; Tuia (2024). Geographic Location Encoding with Spherical Harmonics and Sinusoidal Representation Networks. <em>Proceedings of the International Conference on Learning Representations (ICLR)</em>.</div>
<div v-if="$clicks >= 3" class="intro-credit">Figure redrawn from Fig. 2 of Rao, Crasto, Ooms, Rolnick, Klemmer &amp; Rußwurm (2026). Localized, High-resolution Geographic Representations with Slepian Functions. <em>Proceedings of the International Conference on Machine Learning (ICML)</em>.</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.4rem; margin-bottom: 10px; white-space: nowrap; }
.enc-papers { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin: 0 -10px 6px; }
.enc-paper { display: grid; grid-template-columns: 48px 1fr; gap: 12px; align-items: start; }
.course-intro .enc-paper img { width: 48px; height: auto; border: 1px solid #c9d3dc; border-radius: 3px; box-shadow: 0 1px 4px rgba(0,0,0,.15); }
.enc-venue { display: inline-block; margin-bottom: 4px; padding: 1px 8px; border-radius: 99px; background: var(--bonn-yellow); color: #222; font-size: .6rem; font-weight: 700; }
.enc-paper strong { display: block; font-size: .7rem; line-height: 1.3; color: var(--bonn-blue); }
.enc-authors { margin-top: 2px; font-size: .6rem; color: var(--bonn-muted); }
.enc-paper { padding: 6px 10px; border-radius: 10px; border: 2px solid transparent; transition: opacity .4s, border-color .4s, background .4s; }
.enc-paper.enc-on { border-color: var(--bonn-blue); background: #eef3f8; }
.enc-paper.enc-off { opacity: .35; }
.enc-stage { position: relative; height: 262px; }
.enc-fig { position: absolute !important; left: 0; right: 0; top: 0; }
.enc-fade-enter-active, .enc-fade-leave-active { transition: opacity .5s ease; }
.enc-fade-enter-from, .enc-fade-leave-to { opacity: 0; }
</style>

<!--
Location encoders – the machine-learning side.
ICLR 2024: spherical harmonics as positional encoding on the sphere, combined with sinusoidal representation networks (SIREN).
ICML 2026: Slepian functions – localized, high-resolution geographic representations.
Click 1 – ICLR 2024: a location encoder as a weighted sum of spherical-harmonic basis functions. Takeaway 1: more basis functions (larger L) – finer resolution on the globe.
Click 2 – takeaway 2: a deeper network (SIREN) on top of the spherical harmonics – more parameters, even finer resolution.
Click 3 – ICML 2026: Slepian functions. We keep coarse global spherical harmonics and add Slepian functions – combinations of spherical harmonics that are concentrated on a region of interest. The hybrid embedding gives high resolution in the region and global context elsewhere.
-->

---
class: course-intro
section: minecraft
sectionTitle: Less Minecraft
---
# Neural Earth Fields Hackathon in Bonn

<div class="nefm-mission"><strong>Mission:</strong> encode global land cover in a neural network – as <strong>efficiently</strong> and as <strong>effectively</strong> as possible</div>
<p class="nef-facts">12 early-career researchers from across Europe · 7–8 December 2026 · University of Bonn · 24-hour sprint · <a href="https://neuralearthfields.github.io" target="_blank" rel="noopener noreferrer">neuralearthfields.github.io</a></p>

<div class="nef-stage"><NeuralFieldsParticipants /></div>

<div class="nef-sponsors">
  <div class="nef-sp-group">
    <span class="nef-sponsors-label">Financial sponsors</span>
    <div class="nef-sp-logos">
      <img src="./figures/sponsors/tra-modelling.webp" alt="TRA Modelling – University of Bonn" />
      <img src="./figures/sponsors/taylor-geospatial.svg" alt="Taylor Geospatial" />
      <span class="nef-sponsor-pair"><img src="./figures/sponsors/asterisk-labs.png" alt="Asterisk Labs" /><img src="./figures/sponsors/asterisk-labs_1.png" alt="Earth Compress" /><small>Asterisk Labs<br />through Earth Compress</small></span>
    </div>
  </div>
  <div class="nef-sp-sep" aria-hidden="true"></div>
  <div class="nef-sp-group">
    <span class="nef-sponsors-label">Supporters</span>
    <div class="nef-sp-logos">
      <img src="./figures/sponsors/uni-bonn.jpg" alt="University of Bonn" />
      <img src="./figures/sponsors/meo-lab.png" alt="MEO Lab" />
      <img src="./figures/sponsors/isprs.jpg" alt="ISPRS – information from imagery" />
      <img src="./figures/sponsors/impulse.png" alt="IMPULSE House" />
    </div>
  </div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.7rem; margin-bottom: 8px; }
.nefm-mission { margin: 0 0 4px; padding: 6px 14px; border-left: 5px solid var(--bonn-yellow, #fcba00); border-radius: 0 8px 8px 0; background: #fff8dc; font-size: .78rem; color: var(--bonn-text, #333); }
.nefm-mission strong { color: var(--bonn-blue, #00457c); }
.nef-facts { margin: 3px 0 0; font-size: .64rem; color: var(--bonn-text, #333); }
.nef-stage { position: absolute; left: 128px; right: 50px; top: 180px; bottom: 88px; }
.nef-sponsors { position: absolute; left: 128px; right: 180px; bottom: 28px; height: 54px; box-sizing: border-box; display: flex; align-items: center; gap: 18px; padding: 0 16px; border-radius: 10px; background: #f3f6f9; }
.nef-sp-group { display: flex; flex-direction: column; gap: 3px; }
.nef-sp-logos { display: flex; align-items: center; gap: 16px; }
.nef-sp-sep { align-self: stretch; width: 1.5px; margin: 8px 0; background: #d3dbe3; }
.nef-sponsors-label { font-size: .56rem; font-weight: 700; color: #ff7900; white-space: nowrap; text-transform: uppercase; letter-spacing: .04em; }
.course-intro .nef-sponsors img { height: 24px; width: auto; mix-blend-mode: multiply; }
.nef-sponsor-pair { display: flex; align-items: center; gap: 6px; }
.course-intro .nef-sponsor-pair img { height: 24px; }
.nef-sponsor-pair small { font-size: .5rem; line-height: 1.25; color: var(--bonn-text, #333); }
</style>

<!--
Source: 20261207_NEF_Hackathon, "Neural Earth Fields Hackathon in Bonn" (participants and sponsors).

To put this into practice, we organised the Neural Earth Fields hackathon in Bonn. The mission: encode global land cover – ESA WorldCover, sampled at 5.5 million locations – in a neural network, as efficiently and as effectively as possible.
We invited twelve early-career researchers from across Europe – and one from Colombia – for a 24-hour overnight sprint in six teams.
Hover over a participant card or a dot on the map: their line to Bonn lights up.
-->

---
class: course-intro
section: minecraft
sectionTitle: Less Minecraft
---
# A Night of Submissions: 5.5 Million Labels in 1.5 MB

<LeaderboardRace only="eff" autoplay class="lbm-race" />

<div class="lbm-side">
  <p>Store the land-cover map in as few values as possible: lowest <strong>S = P + E²</strong> on the 5 km grid (P: size in MB, E: wrong labels).</p>
  <div class="lbm-win">
    <div class="lbm-big">1.52 MB</div>
    <div class="lbm-small">0 errors on all <strong>5,504,940</strong> land-cover labels</div>
    <div class="lbm-team">Team 2 · submitted Tue 08:12</div>
  </div>
  <p class="lbm-note">197 submissions came in through the night.</p>
  <div class="lbm-photos">
    <img src="./figures/photos/night-1.webp" alt="Teams keep coding late in the evening under a large chandelier" />
    <img src="./figures/photos/night-2.webp" alt="Participants at laptops around white tables during the night" />
  </div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.7rem; margin-bottom: 18px; }
.lbm-race { left: 128px !important; right: 330px !important; }
.lbm-side { position: absolute; right: 50px; top: 176px; width: 260px; }
.lbm-award { font-size: .95rem; font-weight: 700; color: var(--bonn-blue, #00457c); margin-bottom: 6px; }
.lbm-side p { margin: 0 0 12px; font-size: .7rem; line-height: 1.45; color: var(--bonn-text, #333); }
.lbm-side p strong { color: var(--bonn-blue, #00457c); }
.lbm-win { padding: 12px 14px; border-radius: 12px; background: #eaf4ec; border-left: 5px solid #2f7d32; margin-bottom: 12px; }
.lbm-big { font-size: 2rem; font-weight: 800; line-height: 1; color: #2f7d32; }
.lbm-small { margin-top: 6px; font-size: .72rem; line-height: 1.35; color: var(--bonn-text, #333); }
.lbm-team { margin-top: 6px; font-size: .6rem; color: #6b7680; }
.lbm-note { font-size: .62rem !important; color: #6b7680 !important; }
.lbm-photos { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.course-intro .lbm-photos img { display: block; width: 100%; height: 92px; object-fit: cover; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,.18); }
</style>

<!--
Source: 20261207_NEF_Hackathon, "Leaderboard: A Night of Submissions" – here only the Most Efficient Overfitter.

The replay of the night starts as soon as the slide opens – every dot is a submission, new ones pulse, the large dots are each team's best so far.
Most Efficient Overfitter: errors E against size P, both on log scales; exact fits (E = 0) land in the green strip at the bottom. The dotted curves join points of equal score S = P + E².
By the morning, Team 2 stored all 5.5 million land-cover labels of the 5 km grid without a single error – in 1.52 MB of neural network weights.
Data: public leaderboard of the Neural Earth Fields competition (Hugging Face), times in Bonn time (CET).
-->

---
layout: bonn-section
sectionColor: "#00457c"
section: geoguessr
sectionTitle: More GeoGuessr
---

# What holds foundation models back? <span class="ht-n">#2</span><span class="ht-sub">We don’t use geospatial training objectives – we should think more like a GeoGuessr player</span>

<div class="ht-full ht-geo"><img class="ht-earth" src="./figures/hottake/earth.png" alt="The Earth" /><img class="ht-logo" src="./figures/hottake/geoguessr-logo.png" alt="GeoGuessr logo" /></div>

<div class="bonn-section-citation ht-cite">Earth and GeoGuessr logo: Wikimedia Commons</div>

<style>
.ht-n { color: var(--bonn-yellow, #fcba00); }
.ht-sub { display: block; margin-top: 22px; font-size: 1.05rem; font-weight: 400; line-height: 1.4; opacity: .95; }
.ht-full { position: absolute; grid-column: 1 / -1; grid-row: 1 / -1; left: 50%; right: 0; top: 0; bottom: 0; overflow: hidden; z-index: 1; }
.course-intro .ht-full img, .ht-full img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ht-geo { display: flex; align-items: center; justify-content: center; background: #000; }
.ht-geo .ht-earth { width: 86%; height: auto; object-fit: contain; }
.ht-geo .ht-logo { position: absolute; left: 6%; right: 6%; top: 50%; width: 88%; height: auto; transform: translateY(-50%); object-fit: contain; }
.ht-cite { position: relative; z-index: 2; color: #fff !important; text-shadow: 0 1px 3px rgba(0,0,0,.8); }
</style>

<!--
What holds foundation models back? Reason number 2: we don't use geospatial training objectives – we should think more about GeoGuessr.
-->

---
class: course-intro
section: geoguessr
sectionTitle: More GeoGuessr
---
# Let's Explore the World – GeoGuessr

<div class="pp">
  <div v-click="1" class="pp-line " style="left:374px;top:368px;width:310px;height:4px;--c:var(--bonn-blue)"></div>
  <div v-click="1" class="pp-line " style="left:680px;top:306px;width:4px;height:66px;--c:var(--bonn-blue)"></div>
  <div v-click="1" class="pp-line pp-arrow-right" style="left:680px;top:306px;width:20px;height:4px;--c:var(--bonn-blue)"></div>
  <div class="act4-video pp-video" style="left:194px;top:130px;width:180px;height:320px;">
    <video src="./figures/rainbolt.mp4" poster="./figures/rainbolt-poster.jpg" playsinline preload="auto" aria-label="YouTube short: Trevor Rainbolt plays GeoGuessr and recognises the island from the rocks in a single image"
      @click="e => { const v = e.currentTarget; if (v.paused) v.play(); else v.pause(); }"
      @play="e => e.currentTarget.parentElement.classList.add('is-playing')"
      @pause="e => e.currentTarget.parentElement.classList.remove('is-playing')"
      @ended="e => e.currentTarget.parentElement.classList.remove('is-playing')"></video>
    <!-- hides the burned-in caption of the original short -->
    <div class="act4-video-mask" aria-hidden="true"></div>
    <button class="act4-play" type="button" aria-label="Play video" @click="e => { const v = e.currentTarget.parentElement.querySelector('video'); v.muted = false; v.currentTime = v.ended ? 0 : v.currentTime; v.play(); }"><carbon-play-filled-alt /> Play</button>
  </div>
  <div v-click="1" class="pp-icon" style="left:473px;top:294px;width:111px;height:66px;background:#fff;"><carbon-view /></div>
  <div v-click="1" class="pp-label" style="left:484px;top:378px;width:90px;height:28px;">Vision</div>
  <div class="pp-geo" style="left:714px;top:220px;width:190px;height:120px;"><span>Geolocalization</span><img src="./figures/geoguessr-logo.png" alt="GeoGuessr logo" /></div>
</div>

<div class="intro-credit" style="left:400px;">Video: Trevor Rainbolt – professional GeoGuessr player · YouTube Short: <a href="https://youtube.com/shorts/OV6SYabHM_w" target="_blank" rel="noopener noreferrer">youtube.com/shorts/OV6SYabHM_w</a></div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.course-intro .intro-credit { position: absolute; left: 72px; right: 100px; bottom: 42px; font-size: .54rem; line-height: 1.3; color: #666; }
.pp { position: absolute; left: 0; top: 28px; width: 960px; height: 540px; transform: scale(1.0208); transform-origin: 0 0; pointer-events: none; }
.pp > * { position: absolute; pointer-events: auto; }
.pp-video { border-radius: 14px; overflow: hidden; box-shadow: 0 6px 22px rgba(0,0,0,.25); background: #000; }
.act4-video video { display: block; width: 100%; height: 100%; object-fit: cover; cursor: pointer; }
.act4-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; align-items: center; gap: 8px; padding: 12px 22px; border: 0; border-radius: 999px; background: var(--bonn-yellow); color: var(--bonn-blue); font-size: 1.05rem; font-weight: 700; box-shadow: 0 4px 16px rgba(0,0,0,.35); cursor: pointer; z-index: 3; transition: opacity .3s ease, transform .2s ease; }
.act4-play:hover { transform: translate(-50%, -50%) scale(1.05); }
.act4-play svg { font-size: 1.3rem; }
.act4-video.is-playing .act4-play { opacity: 0; pointer-events: none; }
.act4-video-mask { position: absolute; left: 0; right: 0; top: 38.7%; height: 9.5%; background: #fff; pointer-events: none; }
.intro-credit a { color: inherit; border-bottom: 1px solid currentColor; }
.pp-text { color: var(--bonn-blue); font-size: 18px; line-height: 1.3; }
.pp-label { display: flex; align-items: center; justify-content: center; color: var(--bonn-blue); font-size: 17px; font-weight: 600; }
.pp-icon { display: flex; align-items: center; justify-content: center; color: var(--bonn-blue); }
.pp-icon svg { width: 100%; height: 100%; }
.pp-icons { display: flex; align-items: center; justify-content: center; gap: 14px; }
.course-intro .pp-icons img { width: 66px; height: 66px; }
.pp-line { background: var(--c); }
.pp-arrow-down::after, .pp-arrow-up::after, .pp-arrow-right::after { content: ""; position: absolute; border: 8px solid transparent; }
.pp-arrow-down::after { left: 50%; bottom: -14px; transform: translateX(-50%); border-top: 12px solid var(--c); }
.pp-arrow-up::after { left: 50%; top: -14px; transform: translateX(-50%); border-bottom: 12px solid var(--c); }
.pp-arrow-right::after { right: -14px; top: 50%; transform: translateY(-50%); border-left: 12px solid var(--c); }
.pp-geo { display: flex; flex-direction: column; gap: 12px; align-items: center; justify-content: center; border-radius: 16px; background: var(--bonn-blue); color: #fff; font-size: 22px; font-weight: 600; }
.course-intro .pp-geo img { width: 160px; height: auto; }
.pp-enc { clip-path: polygon(0 0, 100% 20%, 100% 80%, 0 100%); display: flex; align-items: center; justify-content: center; color: #fff; }
.pp-enc svg { width: 62%; height: 62%; margin-right: 10%; }
.pp-head { color: var(--bonn-blue); font-size: 20px; font-weight: 600; text-align: center; line-height: 1.15; }
.pp-vec { display: flex; flex-direction: column; gap: 4px; }
.pp-vec b { display: flex; align-items: center; justify-content: center; width: 22px; height: 22px; border: 2px solid var(--bonn-blue); border-radius: 5px; background: #fff; color: var(--bonn-blue); font-size: 12px; font-style: italic; font-weight: 400; }
.pp-vec b sub { font-size: 8px; }
.pp-space-axis { background: var(--bonn-muted); }
.pp-axislabel { color: var(--bonn-blue); font-size: 17px; font-style: italic; }
.pp-point { width: 26px; height: 26px; border-radius: 50%; overflow: hidden; border: 3px solid var(--c); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.course-intro .pp-point img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pp-small { font-size: 12px; line-height: 1.15; }
</style>

<!--
Source: 20261207_NEF_Hackathon, "Let's Explore the World – GeoGuessr" (vision part only).

Let's dissect what Trevor Rainbolt is doing – two things at once.
Top (blue) – vision: he looks at the image – Poppelsdorfer Schloss from above – and sees concepts: a palace with a round courtyard, formal gardens, a moat and a tree-lined avenue, large old buildings.
Bottom (yellow) – mental mapping or context: he compares what he sees with his memory and intuition of places: a baroque palace from the 18th century, in a German university town in the Rhineland, a mid-sized city.
Where both come together – that is the answer: Bonn, Poppelsdorfer Schloss. (The same place as at the very beginning of the talk.)
Next slide: we can teach exactly this to AI models.
-->

---
class: course-intro
section: geoguessr
sectionTitle: More GeoGuessr
---
# Vision: We Can Now Extract Highly Descriptive Patterns in Pixel Embeddings

<div class="pp">
  <div class="pp-line pp-arrow-right" style="left:415px;top:274px;width:127px;height:4px;--c:var(--bonn-blue)"></div>
  <img src="./figures/dino/rocks.webp" alt="Still frame from the GeoGuessr video: rocky ground, green bushes and trees, and shallow water in front" style="left:125px;top:164px;width:290px;height:221px;object-fit:cover;border-radius:6px;box-shadow:0 2px 10px rgba(0,0,0,.2);" />
  <div class="pp-enc pp-enc-sm" style="left:428px;top:222px;width:106px;height:108px;background:var(--bonn-blue);"><carbon-view /><span>Vision<br />Encoder</span></div>
  <div class="pp-dino" style="left:560px;top:164px;width:290px;height:249px;"><DinoSimilarity :demo="[[0.80, 0.91], [0.33, 0.70], [0.72, 0.38]]" /></div>
</div>

<div class="intro-credit" style="left:72px;right:120px;">Image: still frame from the Trevor Rainbolt YouTube short · Image encoder: DINOv2 with registers, ViT-B/14 (Oquab et al., TMLR 2024; Darcet et al., ICLR 2024) · colours: first three principal components of the patch embeddings</div>

<style>
.pp-enc-sm { padding-right: 6px; gap: 2px; }
.pp-enc-sm svg { width: 30px; height: 30px; }
.pp-enc-sm span { font-size: 12px; }
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.course-intro .intro-credit { position: absolute; left: 72px; right: 100px; bottom: 42px; font-size: .54rem; line-height: 1.3; color: #666; }
.pp { position: absolute; left: 0; top: 28px; width: 960px; height: 540px; transform: scale(1.0208); transform-origin: 0 0; pointer-events: none; }
.pp > * { position: absolute; pointer-events: auto; }
.pp-text { color: var(--bonn-blue); font-size: 18px; line-height: 1.3; }
.pp-label { display: flex; align-items: center; justify-content: center; background: var(--bonn-yellow); color: var(--bonn-blue); font-size: 17px; font-weight: 600; }
.pp-icon { display: flex; align-items: center; justify-content: center; color: var(--bonn-blue); }
.pp-icon svg { width: 100%; height: 100%; }
.pp-line { background: var(--c); }
.pp-arrow-down::after, .pp-arrow-up::after, .pp-arrow-right::after { content: ""; position: absolute; border: 8px solid transparent; }
.pp-arrow-down::after { left: 50%; bottom: -14px; transform: translateX(-50%); border-top: 12px solid var(--c); }
.pp-arrow-up::after { left: 50%; top: -14px; transform: translateX(-50%); border-bottom: 12px solid var(--c); }
.pp-arrow-right::after { right: -14px; top: 50%; transform: translateY(-50%); border-left: 12px solid var(--c); }
.pp-geo { display: flex; align-items: center; justify-content: center; border-radius: 16px; background: #000; color: #fff; font-size: 22px; font-weight: 600; }
.pp-enc { clip-path: polygon(0 0, 100% 20%, 100% 80%, 0 100%); display: flex; flex-direction: column; gap: 4px; align-items: center; justify-content: center; padding-right: 14px; color: #fff; }
.pp-enc svg { width: 40px; height: 40px; }
.pp-enc span { font-size: 14px; font-weight: 600; line-height: 1.15; text-align: center; }
.pp-head { color: var(--bonn-blue); font-size: 20px; font-weight: 600; text-align: center; line-height: 1.15; }
.pp-vec { display: flex; flex-direction: column; gap: 4px; }
.pp-vec b { display: flex; align-items: center; justify-content: center; width: 22px; height: 22px; border: 2px solid var(--bonn-blue); border-radius: 5px; background: #fff; color: var(--bonn-blue); font-size: 12px; font-style: italic; font-weight: 400; }
.pp-vec b sub { font-size: 8px; }
.pp-space-axis { background: var(--bonn-muted); }
.pp-axislabel { color: var(--bonn-blue); font-size: 17px; font-style: italic; }
.pp-point { width: 26px; height: 26px; border-radius: 50%; overflow: hidden; border: 3px solid var(--c); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.course-intro .pp-point img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pp-small { font-size: 12px; line-height: 1.15; }
</style>

<!--
Interactive – works offline (data is in the slide, about 0.5 MB).
Zoom into the vision branch: the image encoder (here DINOv2, a self-supervised vision model) turns the image into an embedding – in fact one embedding for every 14×14 pixel patch.
Right: the first three principal components of these patch embeddings shown as colours. Without any labels, the model separates sky and trees, the bush, the rocks and the water.
The cursor clicks by itself (after a few seconds of PCA): the single rock in the water, the rocky beach, the bushes – every patch the model considers similar lights up in yellow – all the rocks, including the single rock in the water. The slider sets the similarity threshold. "PCA" / "Photo" switch back.
These are the concepts – rocks, vegetation, water – that the mental map then has to connect to places.
-->

---
class: course-intro
section: geoguessr
sectionTitle: More GeoGuessr
---
# Pixel-wise Earth Embeddings from Geospatial Foundation Models
## AlphaEarth (Google DeepMind) compresses petabytes of geodata into terabytes of embeddings

<div class="pp">
  <div class="pp-line pp-arrow-right" style="left:415px;top:274px;width:127px;height:4px;--c:var(--bonn-blue)"></div>
  <img src="./figures/dino/bonn-s2.webp" alt="Sentinel-2 true-colour image of Bonn-Poppelsdorf, 19 June 2025: houses, streets, parks and the Botanic Garden" style="left:175px;top:156px;width:240px;height:240px;object-fit:cover;image-rendering:pixelated;border-radius:6px;box-shadow:0 2px 10px rgba(0,0,0,.2);" />
  <div class="pp-enc pp-enc-sm" style="left:428px;top:222px;width:106px;height:108px;background:var(--bonn-blue);"><carbon-view /><span>AlphaEarth<br />Embedding</span></div>
  <div class="pp-dino" style="left:560px;top:156px;width:240px;height:268px;"><DinoSimilarity name="bonn-aef" :demo="[[0.76, 0.68], [0.12, 0.43], [0.90, 0.10], [0.10, 0.90]]" /></div>
</div>

<div class="intro-credit" style="left:72px;right:120px;">Image: Copernicus Sentinel-2, Bonn-Poppelsdorf, 19 June 2025 (true colour, 160 × 160 pixels of 10 m) · Earth embeddings: “The AlphaEarth Foundations Satellite Embedding dataset is produced by Google and Google DeepMind.” Annual 2025, 64 dimensions per 10 m pixel, CC BY 4.0, via Source Cooperative (tge-labs/aef) · colours: first three principal components</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.55rem; white-space: nowrap; }
.course-intro .bonn-content h2 { white-space: nowrap; font-size: .95rem; }
.pp-enc-sm { padding-right: 6px; gap: 2px; }
.pp-enc-sm svg { width: 30px; height: 30px; }
.pp-enc-sm span { font-size: 12px; }

.course-intro .intro-credit { position: absolute; left: 72px; right: 100px; bottom: 42px; font-size: .54rem; line-height: 1.3; color: #666; }
.pp { position: absolute; left: 0; top: 28px; width: 960px; height: 540px; transform: scale(1.0208); transform-origin: 0 0; pointer-events: none; }
.pp > * { position: absolute; pointer-events: auto; }
.pp-text { color: var(--bonn-blue); font-size: 18px; line-height: 1.3; }
.pp-label { display: flex; align-items: center; justify-content: center; background: var(--bonn-yellow); color: var(--bonn-blue); font-size: 17px; font-weight: 600; }
.pp-icon { display: flex; align-items: center; justify-content: center; color: var(--bonn-blue); }
.pp-icon svg { width: 100%; height: 100%; }
.pp-line { background: var(--c); }
.pp-arrow-down::after, .pp-arrow-up::after, .pp-arrow-right::after { content: ""; position: absolute; border: 8px solid transparent; }
.pp-arrow-down::after { left: 50%; bottom: -14px; transform: translateX(-50%); border-top: 12px solid var(--c); }
.pp-arrow-up::after { left: 50%; top: -14px; transform: translateX(-50%); border-bottom: 12px solid var(--c); }
.pp-arrow-right::after { right: -14px; top: 50%; transform: translateY(-50%); border-left: 12px solid var(--c); }
.pp-geo { display: flex; align-items: center; justify-content: center; border-radius: 16px; background: #000; color: #fff; font-size: 22px; font-weight: 600; }
.pp-enc { clip-path: polygon(0 0, 100% 20%, 100% 80%, 0 100%); display: flex; flex-direction: column; gap: 4px; align-items: center; justify-content: center; padding-right: 14px; color: #fff; }
.pp-enc svg { width: 40px; height: 40px; }
.pp-enc span { font-size: 14px; font-weight: 600; line-height: 1.15; text-align: center; }
.pp-head { color: var(--bonn-blue); font-size: 20px; font-weight: 600; text-align: center; line-height: 1.15; }
.pp-vec { display: flex; flex-direction: column; gap: 4px; }
.pp-vec b { display: flex; align-items: center; justify-content: center; width: 22px; height: 22px; border: 2px solid var(--bonn-blue); border-radius: 5px; background: #fff; color: var(--bonn-blue); font-size: 12px; font-style: italic; font-weight: 400; }
.pp-vec b sub { font-size: 8px; }
.pp-space-axis { background: var(--bonn-muted); }
.pp-axislabel { color: var(--bonn-blue); font-size: 17px; font-style: italic; }
.pp-point { width: 26px; height: 26px; border-radius: 50%; overflow: hidden; border: 3px solid var(--c); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.course-intro .pp-point img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pp-small { font-size: 12px; line-height: 1.15; }
</style>

<!--
Interactive – works offline (data is in the slide, about 1.7 MB).
The same idea as for the photo – but now with Earth embeddings: AlphaEarth Foundations (Google DeepMind) gives a 64-dimensional embedding for every 10 m pixel on Earth, here for Bonn-Poppelsdorf (1.6 × 1.6 km, the same extent as the Sentinel-2 image on the left, year 2025).
Right: the first three principal components of the embeddings as colours – built-up blocks, streets, trees, parks and the Botanic Garden separate without any labels.
The cursor clicks by itself on the regions with the strongest principal-component colours – every pixel with a similar embedding lights up in yellow. These are explicit Earth embeddings, stored per pixel – later we turn to implicit ones (SatCLIP). The slider sets the similarity threshold. "PCA" / "Photo" switch back.
Pixel-wise Earth embeddings from geospatial foundation models provide similar descriptive patterns – globally, at high resolution. AlphaEarth (Google DeepMind) compresses petabytes of geodata into terabytes of embeddings.
-->

---
class: course-intro
section: geoguessr
sectionTitle: More GeoGuessr
---
<!-- no title: the two questions are the slide -->

<div class="objective">
  <div class="objective-col">
    <div class="objective-head">Current geo-foundation models are trained to answer:<br /><strong>What is under this mask?</strong></div>
    <div class="objective-img">
      <img src="./figures/act3/city-aerial.webp" alt="Aerial image of a European city centre with a yellow square masking part of it" />
      <div class="objective-mask">?</div>
    </div>
    <div class="objective-level">low-level, simple features and patterns</div>
    <div class="objective-chips"><span>“regular city blocks”</span><span>“gabled roofs”</span><span>“dense housing”</span></div>
  </div>
  <div v-click="1" class="objective-col">
    <div class="objective-head">What if we ask:<br /><strong>What makes this place unique?</strong></div>
    <div class="objective-img">
      <img src="./figures/act3/city-aerial.webp" alt="The same aerial image with a dotted yellow line tracing the zigzag outline of the old star fortress around the city centre" />
      <svg v-click="2" class="objective-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="83.6,100 73.5,84.6 52.8,79.6 45.7,64.4 24.6,54.4 37.1,34.5 37.2,28.1 37.2,21.7 37.3,15.3 51.1,7.1 54.5,2.1" /></svg>
    </div>
    <div v-click="2" class="objective-level objective-level-high">high-level, detailed, complex features</div>
    <div class="objective-chips"><span>“European city layout”</span><span v-click="2">“star fortress”</span><span v-click="2">“&gt; 300 years old”</span></div>
  </div>
</div>

<style>
.objective { position: absolute; left: 110px; right: 80px; top: 48px; display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
.objective-col { display: flex; flex-direction: column; align-items: center; }
.objective-head { text-align: center; font-size: .9rem; line-height: 1.35; color: var(--bonn-text, #333); margin-bottom: 8px; }
.objective-head strong { font-size: 1.15rem; color: var(--bonn-blue, #00457c); }
.objective-img { position: relative; width: 320px; height: 312px; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,.2); }
.course-intro .objective-img img { display: block; width: 100%; height: 100%; }
.objective-mask { position: absolute; left: 32.5%; top: 32.3%; width: 36.8%; height: 37.7%; background: #eab90c; display: flex; align-items: center; justify-content: center; font-size: 2.6rem; font-weight: 700; color: #fff; }
.objective-outline { position: absolute; inset: 0; width: 100%; height: 100%; }
.objective-outline polyline { fill: none; stroke: #eab90c; stroke-width: 6; stroke-dasharray: .1 11; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.objective-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 10px; }
.objective-chips span { white-space: nowrap; padding: 3px 8px; border-radius: 12px; background: #f3f6f9; font-size: .68rem; color: var(--bonn-text, #333); }
.objective-level { margin-top: 12px; padding: 2px 12px; border-radius: 99px; background: #e8e8e8; font-size: .72rem; font-weight: 700; color: var(--bonn-muted, #5f625f); }
.objective-level-high { background: var(--bonn-yellow, #fcba00); color: #222; }
</style>

<!--
Current geospatial models extract simple, low-level patterns – because we don't use geospatial training objectives.

Current geospatial models extract simple, low-level patterns.
Left: current geo-foundation models are trained to answer: what is under this mask? (masked auto-encoding, borrowed from language and computer vision). But look at this city: you can guess very accurately what is under the mask – regular city blocks, gabled roofs, dense housing – just the same as in the neighbourhood. The model learns simple, low-level concepts.
Click – right: what if we ask instead: what makes this place unique?
Click: the star fortress appears – its zigzag outline, more than 300 years old: high-level, detailed, complex features, and how much knowledge we associate with them. Here: a European city layout, the zigzag outline of an old star fortress (the dotted line), more than 300 years old. That is the kind of knowledge that makes a place a place – and that we need a model to learn. High-level, detailed, complex features instead of low-level, simple patterns. And this is where the mental map of the GeoGuessr player comes in.
-->

---
class: course-intro
section: geoguessr
sectionTitle: More GeoGuessr
---
# GeoGuessr – Let's Explore the World!

<div class="pp">
  <div v-click="1" class="pp-line " style="left:374px;top:208px;width:310px;height:4px;--c:var(--bonn-yellow)"></div>
  <div v-click="1" class="pp-line " style="left:680px;top:208px;width:4px;height:46px;--c:var(--bonn-yellow)"></div>
  <div v-click="1" class="pp-line pp-arrow-right" style="left:680px;top:250px;width:20px;height:4px;--c:var(--bonn-yellow)"></div>
  <div class="pp-line " style="left:374px;top:368px;width:310px;height:4px;--c:var(--bonn-blue)"></div>
  <div class="pp-line " style="left:680px;top:306px;width:4px;height:66px;--c:var(--bonn-blue)"></div>
  <div class="pp-line pp-arrow-right" style="left:680px;top:306px;width:20px;height:4px;--c:var(--bonn-blue)"></div>
  <div class="act4-video pp-video" style="left:194px;top:130px;width:180px;height:320px;">
    <video src="./figures/rainbolt.mp4" poster="./figures/rainbolt-poster.jpg" playsinline preload="auto" aria-label="YouTube short: Trevor Rainbolt plays GeoGuessr and recognises the island from the rocks in a single image"
      @click="e => { const v = e.currentTarget; if (v.paused) v.play(); else v.pause(); }"
      @play="e => e.currentTarget.parentElement.classList.add('is-playing')"
      @pause="e => e.currentTarget.parentElement.classList.remove('is-playing')"
      @ended="e => e.currentTarget.parentElement.classList.remove('is-playing')"></video>
    <!-- hides the burned-in caption of the original short -->
    <div class="act4-video-mask" aria-hidden="true"></div>
    <button class="act4-play" type="button" aria-label="Play video" @click="e => { const v = e.currentTarget.parentElement.querySelector('video'); v.muted = false; v.currentTime = v.ended ? 0 : v.currentTime; v.play(); }"><carbon-play-filled-alt /> Play</button>
  </div>
  <div class="pp-icon" style="left:473px;top:294px;width:111px;height:66px;background:#fff;"><carbon-view /></div>
  <div class="pp-label" style="left:484px;top:378px;width:90px;height:28px;">Vision</div>
  <div v-click="1" class="pp-icons" style="left:454px;top:134px;width:150px;height:66px;"><img src="./figures/icon-brain.svg" alt="Brain" /><img src="./figures/icon-map.svg" alt="Map" /></div>
  <div v-click="1" class="pp-label" style="left:434px;top:218px;width:190px;height:28px;">Mental map</div>
  <div class="pp-geo" style="left:714px;top:220px;width:190px;height:120px;"><span>Geolocalization</span><img src="./figures/geoguessr-logo.png" alt="GeoGuessr logo" /></div>
</div>

<div class="intro-credit" style="left:400px;">Video: Trevor Rainbolt – professional GeoGuessr player · YouTube Short: <a href="https://youtube.com/shorts/OV6SYabHM_w" target="_blank" rel="noopener noreferrer">youtube.com/shorts/OV6SYabHM_w</a></div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.course-intro .intro-credit { position: absolute; left: 72px; right: 100px; bottom: 42px; font-size: .54rem; line-height: 1.3; color: #666; }
.pp { position: absolute; left: 0; top: 28px; width: 960px; height: 540px; transform: scale(1.0208); transform-origin: 0 0; pointer-events: none; }
.pp > * { position: absolute; pointer-events: auto; }
.pp-video { border-radius: 14px; overflow: hidden; box-shadow: 0 6px 22px rgba(0,0,0,.25); background: #000; }
.act4-video video { display: block; width: 100%; height: 100%; object-fit: cover; cursor: pointer; }
.act4-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; align-items: center; gap: 8px; padding: 12px 22px; border: 0; border-radius: 999px; background: var(--bonn-yellow); color: var(--bonn-blue); font-size: 1.05rem; font-weight: 700; box-shadow: 0 4px 16px rgba(0,0,0,.35); cursor: pointer; z-index: 3; transition: opacity .3s ease, transform .2s ease; }
.act4-play:hover { transform: translate(-50%, -50%) scale(1.05); }
.act4-play svg { font-size: 1.3rem; }
.act4-video.is-playing .act4-play { opacity: 0; pointer-events: none; }
.act4-video-mask { position: absolute; left: 0; right: 0; top: 38.7%; height: 9.5%; background: #fff; pointer-events: none; }
.intro-credit a { color: inherit; border-bottom: 1px solid currentColor; }
.pp-text { color: var(--bonn-blue); font-size: 18px; line-height: 1.3; }
.pp-label { display: flex; align-items: center; justify-content: center; color: var(--bonn-blue); font-size: 17px; font-weight: 600; }
.pp-icon { display: flex; align-items: center; justify-content: center; color: var(--bonn-blue); }
.pp-icon svg { width: 100%; height: 100%; }
.pp-icons { display: flex; align-items: center; justify-content: center; gap: 14px; }
.course-intro .pp-icons img { width: 66px; height: 66px; }
.pp-line { background: var(--c); }
.pp-arrow-down::after, .pp-arrow-up::after, .pp-arrow-right::after { content: ""; position: absolute; border: 8px solid transparent; }
.pp-arrow-down::after { left: 50%; bottom: -14px; transform: translateX(-50%); border-top: 12px solid var(--c); }
.pp-arrow-up::after { left: 50%; top: -14px; transform: translateX(-50%); border-bottom: 12px solid var(--c); }
.pp-arrow-right::after { right: -14px; top: 50%; transform: translateY(-50%); border-left: 12px solid var(--c); }
.pp-geo { display: flex; flex-direction: column; gap: 12px; align-items: center; justify-content: center; border-radius: 16px; background: var(--bonn-blue); color: #fff; font-size: 22px; font-weight: 600; }
.course-intro .pp-geo img { width: 160px; height: auto; }
.pp-enc { clip-path: polygon(0 0, 100% 20%, 100% 80%, 0 100%); display: flex; align-items: center; justify-content: center; color: #fff; }
.pp-enc svg { width: 62%; height: 62%; margin-right: 10%; }
.pp-head { color: var(--bonn-blue); font-size: 20px; font-weight: 600; text-align: center; line-height: 1.15; }
.pp-vec { display: flex; flex-direction: column; gap: 4px; }
.pp-vec b { display: flex; align-items: center; justify-content: center; width: 22px; height: 22px; border: 2px solid var(--bonn-blue); border-radius: 5px; background: #fff; color: var(--bonn-blue); font-size: 12px; font-style: italic; font-weight: 400; }
.pp-vec b sub { font-size: 8px; }
.pp-space-axis { background: var(--bonn-muted); }
.pp-axislabel { color: var(--bonn-blue); font-size: 17px; font-style: italic; }
.pp-point { width: 26px; height: 26px; border-radius: 50%; overflow: hidden; border: 3px solid var(--c); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.course-intro .pp-point img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pp-small { font-size: 12px; line-height: 1.15; }
</style>

<!--
Source: 20261207_NEF_Hackathon, "GeoGuessr – Let's Explore the World!" (vision at the bottom, mental map on top).

Let's dissect what Trevor Rainbolt is doing – two things at once.
Top (blue) – vision: he looks at the image – Poppelsdorfer Schloss from above – and sees concepts: a palace with a round courtyard, formal gardens, a moat and a tree-lined avenue, large old buildings.
Bottom (yellow) – mental mapping or context: he compares what he sees with his memory and intuition of places: a baroque palace from the 18th century, in a German university town in the Rhineland, a mid-sized city.
Where both come together – that is the answer: Bonn, Poppelsdorfer Schloss. (The same place as at the very beginning of the talk.)
Next slide: we can teach exactly this to AI models.
-->

---
class: course-intro
section: geoguessr
sectionTitle: More GeoGuessr
---
# SatCLIP: Playing GeoGuessr with Neural Networks

<div class="pp">
  <div class="pp-line " style="left:320px;top:370px;width:284px;height:4px;--c:var(--bonn-blue)"></div>
  <div class="pp-line " style="left:600px;top:303px;width:4px;height:71px;--c:var(--bonn-blue)"></div>
  <div class="pp-line " style="left:373px;top:210px;width:231px;height:4px;--c:var(--bonn-yellow)"></div>
  <div class="pp-line " style="left:600px;top:210px;width:4px;height:97px;--c:var(--bonn-yellow)"></div>
  <div class="pp-line pp-arrow-right" style="left:600px;top:303px;width:52px;height:4px;--c:var(--bonn-muted)"></div>
  <img src="./figures/act1/poppelsdorfer-schloss-topdown.webp" alt="Poppelsdorfer Schloss in Bonn seen from straight above: a palace with a round courtyard, formal gardens, a moat and a tree-lined avenue" style="left:160px;top:297px;width:160px;height:150px;object-fit:cover;" />
  <div class="pp-icon" style="left:222px;top:128px;width:50px;height:54px;"><carbon-location-filled /></div>
  <div class="pp-text" style="left:121px;top:186px;width:251px;text-align:center;background:#fff;"><strong>Location</strong><br />(longitude, latitude)</div>
  <div class="pp-enc" style="left:396px;top:314px;width:124px;height:116px;background:var(--bonn-blue);"><carbon-view /><span>Image<br />Encoder</span></div>
  <div class="pp-enc" style="left:396px;top:154px;width:124px;height:116px;background:var(--bonn-yellow);color:var(--bonn-blue);"><carbon-map /><span>Location<br />Encoder</span></div>
  <div class="pp-vec" style="left:550px;top:322px;"><b>e<sub>1</sub></b><b>e<sub>2</sub></b><b>e<sub>3</sub></b><b>e<sub>4</sub></b></div>
  <div class="pp-vec" style="left:550px;top:162px;"><b>e<sub>1</sub></b><b>e<sub>2</sub></b><b>e<sub>3</sub></b><b>e<sub>4</sub></b></div>
  <div class="pp-head" style="left:684px;top:128px;width:244px;">SatCLIP Earth<br />Embeddings</div>
  <div class="pp-globe" style="left:686px;top:184px;width:240px;height:240px;"><SatclipSimilarity globe-only /></div>
</div>

<div class="intro-credit" style="left:400px;">Image: Poppelsdorfer Schloss, Bonn · Google Earth 3D city model · Globe: SatCLIP location embeddings, first three principal components (Klemmer et al., AAAI 2025)</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.course-intro .intro-credit { position: absolute; left: 72px; right: 100px; bottom: 42px; font-size: .54rem; line-height: 1.3; color: #666; }
.pp { position: absolute; left: 0; top: 28px; width: 960px; height: 540px; transform: scale(1.0208); transform-origin: 0 0; pointer-events: none; }
.pp > * { position: absolute; pointer-events: auto; }
.pp-text { color: var(--bonn-blue); font-size: 18px; line-height: 1.3; }
.pp-label { display: flex; align-items: center; justify-content: center; background: var(--bonn-yellow); color: var(--bonn-blue); font-size: 17px; font-weight: 600; }
.pp-icon { display: flex; align-items: center; justify-content: center; color: var(--bonn-blue); }
.pp-icon svg { width: 100%; height: 100%; }
.pp-line { background: var(--c); }
.pp-arrow-down::after, .pp-arrow-up::after, .pp-arrow-right::after { content: ""; position: absolute; border: 8px solid transparent; }
.pp-arrow-down::after { left: 50%; bottom: -14px; transform: translateX(-50%); border-top: 12px solid var(--c); }
.pp-arrow-up::after { left: 50%; top: -14px; transform: translateX(-50%); border-bottom: 12px solid var(--c); }
.pp-arrow-right::after { right: -14px; top: 50%; transform: translateY(-50%); border-left: 12px solid var(--c); }
.pp-geo { display: flex; align-items: center; justify-content: center; border-radius: 16px; background: #000; color: #fff; font-size: 22px; font-weight: 600; }
.pp-enc { clip-path: polygon(0 0, 100% 20%, 100% 80%, 0 100%); display: flex; flex-direction: column; gap: 4px; align-items: center; justify-content: center; padding-right: 14px; color: #fff; }
.pp-enc svg { width: 40px; height: 40px; }
.pp-enc span { font-size: 14px; font-weight: 600; line-height: 1.15; text-align: center; }
.pp-head { color: var(--bonn-blue); font-size: 20px; font-weight: 600; text-align: center; line-height: 1.15; }
.pp-vec { display: flex; flex-direction: column; gap: 4px; }
.pp-vec b { display: flex; align-items: center; justify-content: center; width: 22px; height: 22px; border: 2px solid var(--bonn-blue); border-radius: 5px; background: #fff; color: var(--bonn-blue); font-size: 12px; font-style: italic; font-weight: 400; }
.pp-vec b sub { font-size: 8px; }
.pp-space-axis { background: var(--bonn-muted); }
.pp-axislabel { color: var(--bonn-blue); font-size: 17px; font-style: italic; }
.pp-point { width: 26px; height: 26px; border-radius: 50%; overflow: hidden; border: 3px solid var(--c); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.course-intro .pp-point img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pp-small { font-size: 12px; line-height: 1.15; }
</style>

<!--
Now the same for AI models – geolocalization as a retrieval problem.
Bottom (blue): an image encoder – the model's "vision" – turns the image into a list of numbers, an embedding (e1, e2, …).
Top (yellow): a location encoder – the model's "mental map" – turns a location (longitude, latitude, and time) into an embedding of the same kind.
We train both together, so that an image and the place where it was taken end up close together in a shared space of geospatial Earth embeddings (blue points: similar, close), and images and places that do not match end up far apart (grey point: different, far).
Once trained, the location encoder holds a mental map of the whole Earth.
-->

---
class: course-intro
section: geoguessr
sectionTitle: More GeoGuessr
---
# SatCLIP's Usability Enables Scientific Impact

<div class="use-grid">
  <div class="use-card"><div class="use-head"><carbon-ai-generate class="use-icon" /><strong>Image generation</strong></div><span>Synthetic satellite images that fit the place</span><em><a href="https://doi.org/10.1109/CVPRW63382.2024.00051" target="_blank" rel="noopener noreferrer">GeoSynth, CVPRW 2024</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-zoom-in class="use-icon" /><strong>Sharper images</strong></div><span>Super-resolution that knows the landscape</span><em><a href="https://doi.org/10.1109/WACV61041.2025.00598" target="_blank" rel="noopener noreferrer">Panangian &amp; Bittner, WACV 2025</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-sprout class="use-icon" /><strong>Species ranges</strong></div><span>Where plant species live across Europe</span><em><a href="https://doi.org/10.1111/2041-210x.70200" target="_blank" rel="noopener noreferrer">MaskSDM, Zbinden et al. 2025</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-earth-filled class="use-icon" /><strong>Plant traits</strong></div><span>Global trait maps from citizen-science photos</span><em><a href="https://doi.org/10.1609/aaai.v40i46.41272" target="_blank" rel="noopener noreferrer">PlantTraitNet, AAAI 2026</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-tree class="use-icon" /><strong>Individual trees</strong></div><span>Single trees mapped across whole countries</span><em><a href="https://arxiv.org/abs/2508.21437" target="_blank" rel="noopener noreferrer">Trees as Gaussians, 2025</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-windy class="use-icon" /><strong>Air quality</strong></div><span>PM2.5 – even at brand-new stations</span><em><a href="https://doi.org/10.1080/15481603.2025.2594797" target="_blank" rel="noopener noreferrer">GIScience &amp; RS 2025</a> · <a href="https://doi.org/10.1109/M2GARSS67833.2026.11582769" target="_blank" rel="noopener noreferrer">M2GARSS 2026</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-user-multiple class="use-icon" /><strong>Health &amp; society</strong></div><span>Filling gaps in health and socio-economic data</span><em><a href="https://arxiv.org/abs/2411.07207" target="_blank" rel="noopener noreferrer">Google PDFM, 2024</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-snowflake class="use-icon" /><strong>Arctic</strong></div><span>Permafrost landforms and infrastructure</span><em><a href="https://doi.org/10.1109/JSTARS.2025.3648673" target="_blank" rel="noopener noreferrer">Perera et al., IEEE JSTARS 2025</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-umbrella class="use-icon" /><strong>Insurance</strong></div><span>Location knowledge for natural risks</span><em><a href="https://arxiv.org/abs/2511.17954" target="_blank" rel="noopener noreferrer">Holvoet et al. 2025</a></em></div>
</div>

<div class="use-access">
  <div class="use-access-head"><carbon-download class="use-icon" /><strong>Free and easy to use</strong></div>
  <div class="use-row"><img src="./figures/logo-hf.svg" alt="" class="use-logo" /><span><a href="https://huggingface.co/microsoft/SatCLIP-ViT16-L40" target="_blank" rel="noopener noreferrer">huggingface.co/microsoft</a><br />6 pretrained models</span></div>
  <div class="use-row"><carbon-logo-github class="use-icon" /><span><a href="https://github.com/microsoft/satclip" target="_blank" rel="noopener noreferrer">github.com/microsoft/satclip</a><br />open source · MIT licence</span></div>
  <pre class="use-code"><code><span class="c"># embeddings for any location</span>
model = get_satclip(hf_hub_download(
  "microsoft/SatCLIP-ViT16-L40",
  "satclip-vit16-l40.ckpt"))
emb = model(lonlat)  <span class="c"># (N, 256)</span></code></pre>
  <div class="use-size"><span class="use-big">≈ 10 MB</span><span>location encoder (L40): 1.2 M parameters<br />L10: 0.45 M parameters, ≈ 4 MB</span></div>
</div>

<div class="intro-credit">Sastry et al. (2024) GeoSynth, CVPRW · Panangian &amp; Bittner (2025) WACV · Zbinden et al. (2025) Methods Ecol. Evol. · Sharma et al. (2026) PlantTraitNet, AAAI · Gominski et al. (2025) Trees as Gaussians · Karimzadeh et al. (2025) GIScience &amp; RS · SATCLIP-GNN (2026) M2GARSS · Agarwal et al. (2024) PDFM · Perera et al. (2025) IEEE JSTARS · Holvoet et al. (2025) · Models: huggingface.co/microsoft (SatCLIP, MIT licence), sizes of the location encoders as stored in the checkpoints</div>

<style>
.use-grid { position: absolute; left: 400px; width: 510px; top: 136px; bottom: 74px; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr); gap: 8px; }
.use-access { position: absolute; left: 126px; width: 258px; box-sizing: border-box; top: 136px; bottom: 74px; display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border-radius: 10px; background: #eef3f8; border-top: 3px solid var(--bonn-yellow, #fcba00); }
.use-access-head { display: flex; align-items: center; gap: 7px; }
.use-access-head strong { font-size: .8rem; color: var(--bonn-blue, #00457c); }
.use-row { display: flex; align-items: center; gap: 8px; font-size: .56rem; line-height: 1.35; color: var(--bonn-text, #333); }
.use-row a { color: var(--bonn-blue, #00457c); font-weight: 700; text-decoration: none; }
.course-intro .use-logo { width: 20px; height: 20px; }
.use-code { margin: 0; padding: 6px 8px; border-radius: 6px; background: #1f2933; color: #e6edf3; font-size: .52rem; line-height: 1.45; white-space: pre; overflow: hidden; }
.use-code .c { color: #8fa3b5; }
.use-size { margin-top: auto; display: flex; flex-direction: column; gap: 2px; }
.use-size .use-big { font-size: 1.6rem; font-weight: 700; line-height: 1; color: var(--bonn-blue, #00457c); }
.use-size span:last-child { font-size: .54rem; line-height: 1.35; color: var(--bonn-text, #333); }
.use-card { display: flex; flex-direction: column; gap: 3px; padding: 7px 10px; border-radius: 10px; background: #f3f6f9; border-top: 3px solid var(--bonn-blue, #00457c); min-height: 0; }
.use-head { display: flex; align-items: center; gap: 7px; }
.use-icon { flex: 0 0 auto; font-size: 1.2rem; color: var(--bonn-blue, #00457c); }
.use-card strong { font-size: .7rem; line-height: 1.15; color: var(--bonn-blue, #00457c); }
.use-card span { font-size: .58rem; line-height: 1.3; color: var(--bonn-text, #333); }
.use-card em { margin-top: auto; font-size: .5rem; font-style: normal; color: var(--bonn-muted, #777); }
.intro-credit { font-size: .46rem !important; }
.use-card em a { color: inherit; text-decoration: none; border-bottom: 1px dotted currentColor; }
.use-card em a:hover { color: var(--bonn-blue, #00457c); }
</style>

<!--
Why are we doing this? A mental map of the Earth is useful far beyond the game. SatCLIP – the location encoder you just explored – is already used by many other groups, for very different applications. Every card is a published study that uses SatCLIP (checked in the full text).

- Generating satellite images: GeoSynth conditions an image generator on SatCLIP, so it knows what a place should look like.
- Sharper satellite images: super-resolution that takes the location into account.
- Species distributions: where plant species live across Europe (Zbinden, Tuia et al.) – SatCLIP features as predictors.
- Plant traits worldwide, mapping individual trees.
- Air quality: PM2.5 predictions, even at new measuring stations without history.
- Population, health and society: Google's Population Dynamics Foundation Model uses SatCLIP as an extra signal.
- Arctic infrastructure, insurance risk.
Left: it is easy to use: six pretrained models on Hugging Face (microsoft/SatCLIP-…, MIT licence), code on GitHub (microsoft/satclip). A few lines give you a 256-dimensional embedding for any longitude/latitude. The location encoder itself is tiny: 1.2 million parameters, about 10 MB as stored (L40); the L10 version has 0.45 million parameters, about 4 MB. Everybody can download it for free, with little effort.
-->

---
class: course-intro
section: geoguessr
sectionTitle: More GeoGuessr
---
# MIND the Gap: A Geographic INR with Adjustable Spatial Scale

<div class="mind-paper"><span class="mind-venue">arXiv 2026</span> Corley, Rao, Rolf, Klemmer, Shelhamer, Lehmann, Rußwurm, Mai, Jacobs, Kerner · <a href="https://research.taylorgeospatial.org/mind" target="_blank" rel="noopener noreferrer">research.taylorgeospatial.org/mind</a></div>

<img class="mind-fig" src="./figures/papers/mind-nested-distillation.svg" alt="MIND nested distillation: land coordinates (lon, lat) go into the MIND location encoder; leading chunks z1:64, z1:512 and z1:d of the embedding are each mapped by linear heads to the frozen targets of four teacher models – AEF (satellite), Climplicit (climate), GeoCLIP (photographs) and SINR (species)" />

<div class="mind-points">
  <div><strong>One location encoder, many teachers</strong><span>distilled from satellite (AEF), climate (Climplicit), photo (GeoCLIP) and species (SINR) models</span></div>
  <div><strong>Adjustable spatial scale</strong><span>nested chunks: leading dimensions capture broad patterns, later ones local detail – chosen after training</span></div>
  <div><strong>Mind the gap</strong><span>CoordBench, 52 datasets: smoother embeddings generalise better across large geographic gaps</span></div>
</div>

<div class="intro-credit">Corley, I., Rao, A., Rolf, E., Klemmer, K., Shelhamer, E., Lehmann, N., Rußwurm, M., Mai, G., Jacobs, N., &amp; Kerner, H. (2026). MIND the Gap: A Geographic Implicit Neural Representation with Adjustable Spatial Scale. arXiv:2609.25454, Fig. 2a.</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.6rem; white-space: nowrap; }
.mind-paper { font-size: .66rem; color: var(--bonn-text, #333); }
.mind-paper a { color: var(--bonn-blue, #00457c); }
.mind-venue { display: inline-block; margin-right: 6px; padding: 1px 8px; border-radius: 99px; background: var(--bonn-yellow, #fcba00); color: #222; font-size: .6rem; font-weight: 700; }
.course-intro .mind-fig { display: block; width: 830px; max-width: none; margin: 16px 0 16px -8px; }
.mind-points { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.mind-points > div { display: flex; flex-direction: column; gap: 3px; padding: 8px 12px; border-radius: 10px; background: #f3f6f9; border-top: 3px solid var(--bonn-blue, #00457c); }
.mind-points strong { font-size: .74rem; color: var(--bonn-blue, #00457c); }
.mind-points span { font-size: .62rem; line-height: 1.35; color: var(--bonn-text, #333); }
</style>

<!--
MIND – Matryoshka Implicit Neural Distillation (Corley et al., 2026, arXiv:2609.25454).
A geographic implicit neural representation: a location encoder that takes longitude and latitude and returns an embedding – no satellite image needed at inference.
It distils several pretrained geospatial models at once – AlphaEarth (satellite), Climplicit (climate), GeoCLIP (photographs) and SINR (species) – with nested supervision: the first 64 dimensions, the first 512, all d dimensions each have to predict the teachers.
So the embedding is split into contiguous chunks: early chunks capture broad spatial patterns, later chunks add more and more local variation. Downstream, you keep only the leading chunks – or use the chunked penalty – to adjust the spatial scale without retraining.
CoordBench: 52 datasets, 78 targets, random and regional holdouts. Fine-scale features help when labels are nearby; smoother representations generalise better across large geographic gaps – hence "MIND the gap".
-->

---
class: course-intro
section: geoguessr
sectionTitle: More GeoGuessr
---
# Model Zoo – Neural Fields of the World (Taylor Geospatial)

<img class="nftw-logo" src="./figures/act5/taylor-geospatial-logo.svg" alt="Taylor Geospatial" />

<iframe class="nftw-app" src="https://research.taylorgeospatial.org/neuralftw/demo" title="NeuralFTW – live WebGPU demo by Taylor Geospatial" loading="lazy" allow="fullscreen; webgpu; cross-origin-isolated"></iframe>

<div class="nftw-side">
  <div class="nftw-head">Principal investigators</div>
  <ul class="nftw-pis">
    <li><strong>Konstantin Klemmer</strong><span>University College London</span></li>
    <li><strong>Hannah Kerner</strong><span>Arizona State University</span></li>
    <li><strong>Esther Rolf</strong><span>University of Colorado Boulder</span></li>
    <li><strong>Nathan Jacobs</strong><span>Washington University in St. Louis</span></li>
    <li><strong>Marc Rußwurm</strong><span>University of Bonn</span></li>
  </ul>
  <a class="nftw-try" href="https://huggingface.co/taylor-geospatial/neuralftw-zoo" target="_blank" rel="noopener noreferrer">
    <img src="./figures/act5/neuralftw-zoo-qr.svg" alt="QR code linking to huggingface.co/taylor-geospatial/neuralftw-zoo" />
    <span><strong>Model zoo</strong>huggingface.co/<br />taylor-geospatial/<br />neuralftw-zoo</span>
  </a>
  <div class="nftw-facts">43 location encoders · one PyTorch interface · ONNX exports (FP32 – INT4) · benchmarked on CoordBench</div>
  <a class="nftw-demo" href="https://research.taylorgeospatial.org/neuralftw/demo" target="_blank" rel="noopener noreferrer">Live demo: research.taylorgeospatial.org/neuralftw/demo</a>
</div>

<div class="intro-credit nftw-credit">Neural Fields of the World (NeuralFTW), Taylor Geospatial · docs: <a href="https://research.taylorgeospatial.org/neuralftw/docs/" target="_blank" rel="noopener noreferrer">research.taylorgeospatial.org/neuralftw/docs</a></div>

<style>
.course-intro h1 { position: absolute; top: 12px; left: 56px; margin: 0; font-size: 1.3rem; }
/* desktop-sized viewport (≈1700 px wide), scaled down to fit the 980 × 552 slide */
.nftw-logo { position: absolute; top: 9px; right: 28px; height: 34px; width: auto; z-index: 3; }
.nftw-app { position: absolute; left: 20px; top: 50px; width: calc(640px / .55); height: calc((552px - 50px - 30px) / .55); transform: scale(.55); transform-origin: 0 0; border: 0; border-radius: 14px; box-shadow: 0 3px 12px rgba(0,0,0,.2); background: #0b1220; z-index: 2; }
/* right column: PIs and link with QR code */
.nftw-side { position: absolute; left: 678px; top: 58px; width: 282px; z-index: 2; display: flex; flex-direction: column; gap: 10px; }
.nftw-head { font-size: .8rem; font-weight: 700; color: var(--bonn-blue); padding-bottom: 3px; border-bottom: 2px solid var(--bonn-blue); }
.nftw-pis { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 7px; }
.course-intro .nftw-pis li { margin: 0; line-height: 1.2; }
.nftw-pis strong { display: block; font-size: .78rem; color: var(--bonn-text); }
.nftw-pis span { display: block; font-size: .62rem; color: var(--bonn-muted); }
.nftw-try { display: flex; align-items: center; gap: 10px; margin-top: 6px; padding: 8px; border: 2px solid var(--bonn-yellow); border-radius: 8px; color: var(--bonn-text); text-decoration: none; border-bottom: 2px solid var(--bonn-yellow) !important; }
.course-intro .nftw-try img { flex: none; width: 92px; height: 92px; }
.nftw-try span { font-size: .58rem; line-height: 1.35; word-break: break-all; }
.nftw-try strong { display: block; font-size: 1rem; color: var(--bonn-blue); margin-bottom: 3px; word-break: normal; }
.nftw-try { background: #fff8e1; border-width: 3px !important; }
.nftw-try span { font-size: .66rem !important; word-break: normal !important; }
.nftw-facts { font-size: .62rem; line-height: 1.4; color: var(--bonn-text); }
.nftw-demo { font-size: .55rem; color: var(--bonn-muted) !important; }
.course-intro .nftw-credit { left: 678px !important; right: 20px !important; bottom: 74px !important; }
</style>

<!--
Live demo – needs internet and a browser with WebGPU (e.g. Chrome or Edge).
Neural Fields of the World (NeuralFTW) by Taylor Geospatial: a model zoo of geographic location encoders / implicit neural representations – 43 presets (SatCLIP, GeoCLIP, SINR, Climplicit, MIND and more) behind one PyTorch interface, with quantized ONNX exports, benchmarked on CoordBench. Everything is on Hugging Face (taylor-geospatial/neuralftw-zoo). The demo on the left runs these models live in the browser. Two weeks ago I was in St. Louis to work on it together with colleagues from the US.
-->

---
class: course-intro
hide: true
section: geoguessr
sectionTitle: More GeoGuessr
---
<!-- Source: Presentation3.pptx (explicit vs. implicit Earth embeddings), converted to SVG (components/ExplicitImplicitFigure.vue) -->

<div class="eif-wrap"><ExplicitImplicitFigure /></div>

<style>
.eif-wrap { position: absolute; left: 70px; right: 40px; top: 118px; }
</style>

<!--
Two kinds of Earth embeddings.
Left – explicit: we take geospatial databases – layers like reflectance, temperature, elevation, population density, ecosystems, precipitation, land cover – run an image encoder over them (e.g. SSL4EO, MOSAIKS, or AlphaEarth as we just saw), and store precomputed embeddings per pixel. Like the vision branch of the GeoGuessr player.
Right – implicit: a location encoder neural network takes latitude, longitude and time and returns the embedding. The weights store the geospatial information – a geospatial implicit neural representation (GeoINR). Similar climate gives similar embeddings. Trained via supervised learning, or self-supervised: CLIP-style or by geolocalization. Like the mental map of the GeoGuessr player.
-->

---
class: course-intro
hide: true
section: geoguessr
sectionTitle: More GeoGuessr
---

# Can GeoINRs Unlock Scaling Laws?

<div class="ir-col ir-col-left"><carbon-earth /> Geospatial data</div>

<div class="ir-from">From <strong>discrete</strong> rasters, points, vectors, polygons …<br>to <strong>continuous</strong> geospatial fields in <strong>neural network weights</strong></div>

<div class="ir-fig"><DiscreteToImplicit :scale="0.385" /></div>

<div v-click>
  <div class="ir-sep" aria-hidden="true"></div>
  <div class="ir-col ir-col-right"><carbon-chat /> Language</div>
  <div class="ir-scale-head">Language models: loss falls as a<br><strong>power law</strong> with model size</div>
  <div class="ir-plot">
    <span class="ir-ylabel">test loss</span>
    <img src="./figures/kaplan-scaling-parameters.png" alt="Kaplan et al. 2020, Figure 1: test loss of language models falls on a straight line in log-log scale as the number of non-embedding parameters grows from 10^4 to 10^9; fit L = (N / 8.8·10^13)^-0.076" />
  </div>
  <div class="ir-llms">
    <div class="ir-llms-head">predictable scaling<br>enabled</div>
    <div class="ir-llm"><img src="./figures/logo-claude.svg" alt="" />Claude</div>
    <div class="ir-llm"><img src="./figures/logo-chatgpt.svg" alt="" />ChatGPT</div>
  </div>
  <div class="ir-cite">Kaplan et al. (2020). Scaling Laws for Neural Language Models. arXiv:2001.08361, Fig. 1</div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.ir-col { position: absolute; top: 130px; display: flex; align-items: center; gap: 6px; font-size: .8rem; font-weight: 700; color: var(--bonn-blue, #00457c); text-transform: uppercase; letter-spacing: .04em; }
.ir-col svg { width: 18px; height: 18px; }
.ir-col-left { left: 126px; }
.ir-col-right { left: 668px; }
.ir-sep { position: absolute; left: 640px; top: 130px; width: 2px; height: 320px; background: #d9d9d9; }
.ir-from { position: absolute; left: 126px; top: 160px; font-size: .78rem; line-height: 1.45; color: var(--bonn-text, #333); }
.ir-from strong, .ir-scale-head strong { color: var(--bonn-blue, #00457c); }
/* arrow centre: fig top + 0.385 * 275 = 214 + 106 = 320 */
.ir-fig { position: absolute; left: 126px; top: 214px; }
.ir-scale-head { position: absolute; left: 668px; top: 160px; width: 240px; font-size: .72rem; line-height: 1.4; color: var(--bonn-text, #333); }
/* plot axes centred on the arrow (y = 320) */
.ir-plot { position: absolute; left: 668px; top: 239px; width: 240px; padding-left: 14px; box-sizing: border-box; }
.ir-plot img { display: block; width: 100%; }
.ir-ylabel { position: absolute; left: -10px; top: 38%; transform: rotate(-90deg); font-size: .55rem; color: var(--bonn-muted, #5f625f); white-space: nowrap; }
/* Claude / ChatGPT logos in the empty lower-left corner of the plot axes */
.ir-llms { position: absolute; left: 712px; top: 318px; padding: 4px 8px; border-radius: 8px; background: rgba(255,255,255,.92); border: 1.5px solid var(--bonn-yellow, #f2c300); }
.ir-llms-head { font-size: .48rem; font-style: italic; color: var(--bonn-muted, #5f625f); line-height: 1.2; }
.ir-llm { display: flex; align-items: center; gap: 5px; font-size: .62rem; font-weight: 700; line-height: 1.5; color: var(--bonn-text, #333); }
.ir-llm img { width: 15px; height: 15px; }
.ir-cite { position: absolute; left: 668px; top: 462px; width: 240px; font-size: .5rem; line-height: 1.3; color: #666; }
</style>

<!--
Today, geospatial information lives in explicit, discrete formats: points, lines, polygons and rasters.
An implicit neural representation – a location encoder – is a different format: a neural network that takes coordinates and returns a value, or an embedding, for any place on Earth. The information sits in the network weights, as a continuous field.
Why does this matter? In language, Kaplan et al. showed that the loss of a model falls as a power law as we add parameters – a straight line in log-log scale, over five orders of magnitude. That predictability is what justified training ever larger models – it is why Claude and ChatGPT exist.
Discrete formats do not give us such a knob. A neural representation of space does: it has parameters we can scale up, so it can absorb ever more geospatial data into its weights.
We need implicit representations for space to unlock scaling laws for geospatial data.
-->

---
class: course-intro
hide: true
section: geoguessr
sectionTitle: More GeoGuessr
---

# Interpolation Regime & Spatial Interpolation

<div class="ir-col ir-col-left"><carbon-machine-learning-model /> Machine learning</div>

<div class="dd-head">Beyond the interpolation threshold, larger models <strong>interpolate</strong> the training data – and test risk falls again</div>

<div class="dd-plot"><img src="./figures/belkin-double-descent.png" alt="Double descent risk curve (Belkin et al. 2019, Fig. 1b): test risk follows the classical U-shape up to the interpolation threshold, peaks there, and falls again in the modern over-parameterized, interpolating regime; training risk falls to zero at the threshold" /></div>

<div class="dd-llms">
  <span class="dd-llms-head">modern interpolating regime unlocked</span>
  <span class="ir-llm"><img src="./figures/logo-claude.svg" alt="" />Claude</span>
  <span class="ir-llm"><img src="./figures/logo-chatgpt.svg" alt="" />ChatGPT</span>
</div>

<div class="ir-cite dd-cite">Belkin, Hsu, Ma &amp; Mandal (2019). Reconciling modern machine-learning practice and the classical bias–variance trade-off. PNAS. arXiv:1812.11118, Fig. 1b</div>

<div v-click>
  <div class="ir-sep" aria-hidden="true"></div>
  <div class="ir-col ir-col-right"><carbon-earth /> Geospatial data</div>
  <div class="dd-geo">Interpolation is something <strong>inherently geospatial</strong>.</div>
  <img class="dd-forest" src="./figures/interp/forest-paths.webp" alt="Aerial image of a dense forest: paths and tracks disappear under the tree canopy and reappear further on" />
  <div class="dd-forest-cap">Forest paths, partly hidden under the tree canopy: <strong>where do they continue?</strong></div>
  <figure class="dd-panel" style="left:544px"><figcaption>Ground truth<br><span>red box: hidden test data</span></figcaption><img src="./figures/interp/gt.png" alt="Synthetic map of two crossing roads; the crossing lies inside a red dashed box that is hidden from training" /></figure>
  <figure class="dd-panel" style="left:668px"><figcaption>Nearest neighbour<br><span>gap IoU 0.39</span></figcaption><img src="./figures/interp/nn.png" alt="Nearest-neighbour interpolation: the diagonal road breaks off at the hidden box and the crossing is lost" /></figure>
  <figure class="dd-panel" style="left:792px"><figcaption>MLP on coordinates<br><span>gap IoU 0.65</span></figcaption><img src="./figures/interp/mlp.png" alt="MLP coordinate network: both roads continue through the hidden box and cross" /></figure>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.ir-col { position: absolute; top: 130px; display: flex; align-items: center; gap: 6px; font-size: .8rem; font-weight: 700; color: var(--bonn-blue, #00457c); text-transform: uppercase; letter-spacing: .04em; }
.ir-col svg { width: 18px; height: 18px; }
.ir-col-left { left: 126px; }
.ir-col-right { left: 544px; }
.ir-sep { position: absolute; left: 522px; top: 130px; width: 2px; height: 320px; background: #d9d9d9; }
.dd-head { position: absolute; left: 126px; top: 160px; width: 375px; font-size: .78rem; line-height: 1.45; color: var(--bonn-text, #333); }
.dd-head strong, .dd-geo strong { color: var(--bonn-blue, #00457c); }
.dd-plot { position: absolute; left: 126px; top: 222px; width: 375px; }
.dd-plot img { display: block; width: 100%; }
/* logos under the right ("modern interpolating") half of the plot */
.dd-llms { position: absolute; left: 338px; top: 372px; display: flex; flex-wrap: wrap; align-items: center; column-gap: 12px; row-gap: 2px; width: 150px; padding: 4px 10px; border-radius: 8px; background: #fff; border: 1.5px solid var(--bonn-yellow, #f2c300); }
.dd-llms::before { content: ""; position: absolute; left: 50%; top: -9px; transform: translateX(-50%); border: 7px solid transparent; border-top: 0; border-bottom: 8px solid var(--bonn-yellow, #f2c300); }
.dd-llms-head { font-size: .5rem; font-style: italic; color: var(--bonn-muted, #5f625f); line-height: 1.2; flex-basis: 100%; }
.ir-llm { display: flex; align-items: center; gap: 5px; font-size: .62rem; font-weight: 700; line-height: 1.5; color: var(--bonn-text, #333); }
.ir-llm img { width: 15px; height: 15px; }
.ir-cite { position: absolute; font-size: .5rem; line-height: 1.3; color: #666; }
.dd-cite { left: 126px; top: 448px; width: 375px; }
.dd-geo { position: absolute; left: 544px; top: 160px; width: 356px; font-size: .95rem; line-height: 1.35; color: var(--bonn-text, #333); }
.dd-forest { position: absolute; left: 544px; top: 204px; width: 150px; height: 135px; object-fit: cover; border-radius: 6px; box-shadow: 0 1px 4px rgba(0,0,0,.25); }
.dd-forest-cap { position: absolute; left: 708px; top: 236px; width: 192px; font-size: .68rem; line-height: 1.4; color: var(--bonn-text, #333); }
.dd-forest-cap strong { color: var(--bonn-blue, #00457c); }
.dd-panel { position: absolute; top: 346px; width: 108px; margin: 0; }
.dd-panel figcaption { height: 26px; font-size: .5rem; font-weight: 700; line-height: 1.25; color: var(--bonn-text, #333); }
.dd-panel figcaption span { font-weight: 400; color: var(--bonn-muted, #5f625f); }
.dd-panel img { display: block; width: 108px; height: 108px; border: 1px solid #ddd; }
</style>

<!--
Left: the double descent curve (Belkin et al., 2019). Classically, test risk follows a U-shape: too small a model underfits, too large a model overfits.
But beyond the interpolation threshold – where the model fits the training data perfectly – test risk falls again. This over-parameterized, interpolating regime is where modern large models live, Claude and ChatGPT among them.
Right: and interpolation is something inherently geospatial. Forest paths disappear under the canopy – we know they continue, and roughly where.
Synthetic test: two crossing roads, with the crossing hidden from training (red box). Nearest neighbour breaks the diagonal road and loses the crossing. A small MLP on coordinates – an implicit neural representation – continues both roads through the gap and recovers the crossing.
-->

---
layout: bonn-section
sectionColor: "#00457c"
section: vision
sectionTitle: Vision Forward
---

# Vision and Research Questions

<div class="bonn-section-image amazing-globe">
  <video src="./figures/act1/epic-rotating-earth.mp4" autoplay muted loop playsinline preload="auto" aria-label="The Earth rotating, from DSCOVR EPIC images of 21 June 2026"></video>
</div>

<div class="bonn-section-citation">Globe: NASA EPIC Team, DSCOVR EPIC natural-colour images of 21 June 2026, interpolated between images.</div>

<style>
.amazing-globe { position: relative; aspect-ratio: 1; width: min(calc(100% - 124px), 360px) !important; overflow: hidden; border-radius: 50%; box-shadow: 0 6px 22px rgba(0,0,0,.3); background: #000; }
.amazing-globe video { position: absolute; left: 50%; top: 50%; width: calc(100% * 1080 / 890); height: calc(100% * 1080 / 890); max-width: none; transform: translate(-50%, -50%); }
</style>

<!--
The course asked for a vision for the next 5–10 years and open research questions – here they are.
-->

---
class: course-intro
section: vision
sectionTitle: Vision Forward
---
# Mission: Give AI Models an Intuition of the World

<div class="v2">
  <div class="v2-ins">
    <div class="v2-card"><div class="v2-icons"><carbon-satellite /><carbon-map /><carbon-location /></div><div><strong>Integration of geospatial data</strong></div></div>
    <div class="v2-card"><div class="v2-icons"><carbon-machine-learning-model /></div><div><strong>Self-supervised learning</strong><span>“What makes this place unique?”</span></div></div>
    <div class="v2-card"><div class="v2-icons"><carbon-earth /></div><div><strong>Spatial understanding</strong></div></div>
  </div>
  <i class="v2-ar" />
  <div class="v2-out"><div class="v2-brain"><img src="./figures/icon-brain.svg" alt="" /><img src="./figures/icon-map.svg" alt="" /></div><strong>AI models with an<br />intuition of our world</strong><span>a mental map in neural network weights</span></div>
</div>

<style>
.v2 { display: flex; align-items: center; gap: 22px; margin-top: 30px; }
.v2-ins { flex: 1.3; display: flex; flex-direction: column; gap: 12px; }
.v2-card { display: grid; grid-template-columns: 96px 1fr; align-items: center; gap: 14px; padding: 14px 16px; border-radius: 14px; background: #f3f6f9; border-left: 5px solid var(--bonn-blue, #00457c); }
.v2-icons { display: flex; gap: 6px; font-size: 1.5rem; color: var(--bonn-blue, #00457c); }
.v2-card strong { font-size: .95rem; color: var(--bonn-blue, #00457c); }
.v2-card strong { display: block; }
.v2-card span { display: block; margin-top: 2px; font-size: .7rem; font-style: italic; color: var(--bonn-muted, #5f625f); }
.v2-ar { flex: none; position: relative; width: 46px; height: 5px; background: var(--bonn-blue, #00457c); }
.v2-ar::after { content: ""; position: absolute; right: -4px; top: -8px; border: 10.5px solid transparent; border-left: 15px solid var(--bonn-blue, #00457c); border-right-width: 0; }
.v2-out { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 26px 18px; border-radius: 18px; background: var(--bonn-yellow, #fcba00); text-align: center; color: #222; }
.v2-brain { display: flex; gap: 10px; }
.course-intro .v2-brain img { width: 54px; height: 54px; }
.v2-out strong { font-size: 1.15rem; line-height: 1.25; }
.v2-out span { font-size: .72rem; }
</style>

<!--
Our mission: give AI models an intuition of our world – by integrating geospatial data, by self-supervised learning (asking what makes a place unique), and by spatial understanding. A mental map of the world, stored in neural network weights – like the GeoGuessr player's mental map.
-->

---
class: course-intro
section: vision
sectionTitle: Vision Forward
---
# Technological Inspiration from Large Language Models

<div class="eai">
  <div class="eai-col eai-text">
    <div class="eai-head"><carbon-chat /> Human world: text</div>
    <div class="eai-obj"><span>“… and the detective is <span class="eai-mask">&lt;mask&gt;</span>”</span></div>
    <div class="eai-data">text of the internet</div>
    <div class="eai-out"><img src="./figures/logo-chatgpt.svg" alt="" /><img src="./figures/logo-claude.svg" alt="" /> AI assistants</div>
  </div>
  <div class="eai-mid"><i class="eai-ar" /><span>same objectives<br />&amp; architectures</span></div>
  <div v-click class="eai-col eai-geo">
    <div class="eai-head"><carbon-earth /> Real world: location</div>
    <div class="eai-obj"><span>“What makes this place <strong>unique</strong>?”</span><small>geolocalization</small></div>
    <div class="eai-data">open geodata</div>
    <div class="eai-out"><img src="./figures/icon-brain.svg" alt="" /><img src="./figures/icon-map.svg" alt="" /> large location encoders</div>
  </div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.6rem; white-space: nowrap; }
.eai { display: grid; grid-template-columns: 1fr 110px 1fr; gap: 10px; align-items: stretch; margin-top: 26px; }
.eai-col { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 18px 16px; border-radius: 16px; text-align: center; }
.eai-text { background: #f1f1f1; }
.eai-geo { background: #eef3f8; border: 2px solid var(--bonn-blue, #00457c); }
.eai-head { display: flex; align-items: center; gap: 8px; font-size: 1.05rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
.eai-head svg { font-size: 1.4rem; }
.eai-obj { display: flex; flex-direction: column; align-items: center; white-space: nowrap; padding: 10px 14px; border-radius: 10px; background: #fff; border-left: 5px solid var(--bonn-yellow, #fcba00); font-size: .95rem; color: var(--bonn-text, #222); }
.eai-obj strong { color: var(--bonn-blue, #00457c); }
.eai-obj small { margin-top: 2px; font-size: .62rem; color: var(--bonn-muted, #5f625f); }
.eai-mask { padding: 0 5px; border-radius: 4px; background: var(--bonn-yellow, #fcba00); color: #fff; font-weight: 700; }
.eai-data { font-size: .72rem; color: var(--bonn-muted, #5f625f); }
.eai-out { display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 99px; font-size: .9rem; font-weight: 700; }
.eai-text .eai-out { background: #fff; border: 1.5px solid #5f625f; color: #222; }
.eai-geo .eai-out { background: var(--bonn-yellow, #fcba00); color: #222; }
.course-intro .eai-out img { width: 24px; height: 24px; }
.eai-mid { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; text-align: center; font-size: .62rem; line-height: 1.3; color: var(--bonn-muted, #5f625f); }
.eai-ar { position: relative; width: 60px; height: 4px; background: var(--bonn-blue, #00457c); }
.eai-ar::after { content: ""; position: absolute; right: -3px; top: -7px; border: 9px solid transparent; border-left: 13px solid var(--bonn-blue, #00457c); border-right-width: 0; }
</style>

<!--
Technological inspiration from large language models – towards large location encoders as environmental AI assistants.
Left – the human world is text. Predicting the next word – "… and the detective is <mask>" – trained on the text of the internet, gave us large language models and AI assistants that work very well.
Click – right: the real world does not care about language; it cares about physics, dynamics and biology, which we measure as data – and all of it is indexed by location. If we unlock the same kind of training objectives and architectures for location encoders – asking "what makes this place unique?", e.g. geolocalization – trained on all the open geodata we have, connected by coordinates across scales, we should get very capable environmental Earth models: large, high-capacity location encoders with an intuition, a mental map of our world.
Not text models, not vision models – location encoders.
-->

---
class: course-intro
section: vision
sectionTitle: Vision Forward
---

# Promise: Overparameterized Geospatial INRs
## Interpolate effectively and unlock scaling laws – as in language

<div class="ir-col ir-col-left"><carbon-machine-learning-model /> Interpolation regime</div>

<div class="dd-head">Beyond the interpolation threshold, test risk <strong>falls again</strong></div>

<div class="dd-plot"><img src="./figures/belkin-double-descent.png" alt="Double descent risk curve (Belkin et al. 2019, Fig. 1b): test risk follows the classical U-shape up to the interpolation threshold, peaks there, and falls again in the modern over-parameterized, interpolating regime; training risk falls to zero at the threshold" /></div>

<div class="dd-llms">
  <span class="dd-llms-head">modern interpolating regime unlocked</span>
  <span class="ir-llm"><img src="./figures/logo-claude.svg" alt="" />Claude</span>
  <span class="ir-llm"><img src="./figures/logo-chatgpt.svg" alt="" />ChatGPT</span>
</div>

<div class="ir-cite dd-cite">Belkin, Hsu, Ma &amp; Mandal (2019). Reconciling modern machine-learning practice and the classical bias–variance trade-off. PNAS. arXiv:1812.11118, Fig. 1b</div>

<div v-click>
  <div class="ir-sep" aria-hidden="true"></div>
  <div class="ir-col ir-col-right"><carbon-chart-line /> Scaling laws</div>
  <div class="ir-scale-head">Loss falls as a <strong>power law</strong> with model size</div>
  <div class="ir-plot">
    <span class="ir-ylabel">test loss</span>
    <img src="./figures/kaplan-scaling-parameters.png" alt="Kaplan et al. 2020, Figure 1: test loss of language models falls on a straight line in log-log scale as the number of non-embedding parameters grows from 10^4 to 10^9; fit L = (N / 8.8·10^13)^-0.076" />
  </div>
  <div class="ir-llms">
    <div class="ir-llms-head">predictable scaling<br>enabled</div>
    <div class="ir-llm"><img src="./figures/logo-claude.svg" alt="" />Claude</div>
    <div class="ir-llm"><img src="./figures/logo-chatgpt.svg" alt="" />ChatGPT</div>
  </div>
  <div class="ir-cite ir-cite-r">Kaplan et al. (2020). Scaling Laws for Neural Language Models. arXiv:2001.08361, Fig. 1</div>
</div>

<style>
.ir-col { position: absolute; top: 178px; display: flex; align-items: center; gap: 6px; font-size: .8rem; font-weight: 700; color: var(--bonn-blue, #00457c); text-transform: uppercase; letter-spacing: .04em; }
.ir-col svg { width: 18px; height: 18px; }
.ir-col-left { left: 126px; }
.ir-col-right { left: 560px; }
.ir-sep { position: absolute; left: 536px; top: 178px; width: 2px; height: 300px; background: #d9d9d9; }
.dd-head, .ir-scale-head { position: absolute; top: 206px; font-size: .78rem; line-height: 1.4; color: var(--bonn-text, #333); }
.dd-head { left: 126px; width: 380px; }
.ir-scale-head { left: 560px; width: 320px; }
.dd-head strong, .ir-scale-head strong { color: var(--bonn-blue, #00457c); }
.dd-plot { position: absolute; left: 126px; top: 250px; width: 380px; }
.dd-plot img { display: block; width: 100%; }
/* logos under the right ("modern interpolating") half of the plot */
.dd-llms { position: absolute; left: 340px; top: 402px; display: flex; flex-wrap: wrap; align-items: center; column-gap: 12px; row-gap: 2px; width: 150px; padding: 4px 10px; border-radius: 8px; background: #fff; border: 1.5px solid var(--bonn-yellow, #f2c300); }
.dd-llms::before { content: ""; position: absolute; left: 50%; top: -9px; transform: translateX(-50%); border: 7px solid transparent; border-top: 0; border-bottom: 8px solid var(--bonn-yellow, #f2c300); }
.dd-llms-head { font-size: .5rem; font-style: italic; color: var(--bonn-muted, #5f625f); line-height: 1.2; flex-basis: 100%; }
.ir-plot { position: absolute; left: 560px; top: 236px; width: 215px; padding-left: 14px; box-sizing: border-box; }
.ir-plot img { display: block; width: 100%; }
.ir-ylabel { position: absolute; left: -10px; top: 38%; transform: rotate(-90deg); font-size: .55rem; color: var(--bonn-muted, #5f625f); white-space: nowrap; }
/* Claude / ChatGPT logos in the empty lower-left corner of the plot axes */
.ir-llms { position: absolute; left: 600px; top: 306px; padding: 4px 8px; border-radius: 8px; background: rgba(255,255,255,.92); border: 1.5px solid var(--bonn-yellow, #f2c300); }
.ir-llms-head { font-size: .48rem; font-style: italic; color: var(--bonn-muted, #5f625f); line-height: 1.2; }
.ir-llm { display: flex; align-items: center; gap: 5px; font-size: .62rem; font-weight: 700; line-height: 1.5; color: var(--bonn-text, #333); }
.ir-llm img { width: 15px; height: 15px; }
.ir-cite { position: absolute; top: 470px; font-size: .5rem; line-height: 1.3; color: #666; }
.dd-cite { left: 126px; width: 380px; }
.ir-cite-r { left: 560px; width: 320px; }
</style>

<!--
Merged from "Interpolation Regime & Spatial Interpolation" (left) and "Can GeoINRs Unlock Scaling Laws?" (right).

The promise: overparameterized geospatial INRs.
Left: the double descent curve (Belkin et al., 2019). Classically, test risk follows a U-shape – but beyond the interpolation threshold, where the model fits the training data perfectly, test risk falls again. Modern large models live in this interpolating regime – Claude and ChatGPT among them. Overparameterized geospatial INRs can interpolate between our data just as effectively.
Click – right: and in language, loss falls as a power law with model size (Kaplan et al., 2020) – the predictability that made Claude and ChatGPT possible. Geospatial INRs have parameters we can scale, so they can unlock scaling laws – and give us a fine-grained representation of the world's geodata.
-->

---
class: course-intro
section: vision
sectionTitle: Vision Forward
---
# Open Overarching Research Questions

<div class="rq">
  <div class="rq-card">
    <div class="rq-num">1</div>
    <div class="rq-kind">Architecture</div>
    <strong>How do we design and train efficient, high-capacity location encoders?</strong>
    <div class="rq-scale"><span>1 m</span><i /><span>10,000 km</span></div>
    <div class="rq-sub">without terabytes of weights</div>
    <div class="rq-chips"><span>mathematically principled</span><b>+</b><span>engineering</span><b>=</b><span class="rq-hy">hybrid</span></div>
  </div>
  <div v-click class="rq-card">
    <div class="rq-num">2</div>
    <div class="rq-kind">Learning</div>
    <strong>How do we train location encoders to have an intuition of the world – through multimodal data?</strong>
    <div class="rq-sub">How do we make training objectives feasible – yet hard enough to extract fine-grained information?</div>
    <div class="rq-chips rq-three"><span><carbon-chart-line-data /> physics</span><span><carbon-sprout /> biology</span><span><carbon-chat /> human world (text)</span></div>
  </div>
</div>

<div class="rq-lang">
  <div class="rq-lang-label"><carbon-chat /> analogy in language</div>
  <div class="rq-lang-row">
    <div>LLMs: <strong>transformers</strong></div>
    <div v-click="1"><strong>next-word prediction</strong>: “… and the murderer is <span class="rq-mask">[mask]</span>”</div>
  </div>
</div>

<style>
.rq { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; margin-top: 22px; }
.rq-card { position: relative; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 26px 20px 22px; border-radius: 16px; background: #f3f6f9; border-top: 4px solid var(--bonn-blue, #00457c); text-align: center; }
.rq-num { position: absolute; top: -18px; left: 20px; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: var(--bonn-yellow, #fcba00); color: #222; font-weight: 700; font-size: 1.05rem; }
.rq-kind { font-size: .62rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--bonn-muted, #5f625f); }
.rq-card > strong { font-size: 1.05rem; line-height: 1.25; color: var(--bonn-blue, #00457c); }
.rq-sub { font-size: .7rem; font-style: italic; color: var(--bonn-muted, #5f625f); }
.rq-scale { display: flex; align-items: center; gap: 8px; width: 100%; font-size: .72rem; font-weight: 700; color: var(--bonn-text, #333); }
.rq-scale i { flex: 1; height: 6px; border-radius: 3px; background: linear-gradient(90deg, #fcba00, #00457c); }
.rq-chips { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; }
.rq-chips span { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 99px; background: #fff; border: 1.5px solid #c9d7e6; font-size: .66rem; color: var(--bonn-text, #333); }
.rq-chips b { font-size: .8rem; color: var(--bonn-muted, #5f625f); }
.rq-chips .rq-hy { background: var(--bonn-blue, #00457c); border-color: var(--bonn-blue, #00457c); color: #fff; font-weight: 700; }
.rq-chips svg { color: var(--bonn-blue, #00457c); }
.rq-lang { margin-top: 16px; padding-top: 8px; border-top: 2px solid #c9d7e6; }
.rq-lang-label { display: flex; align-items: center; gap: 5px; font-size: .55rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--bonn-muted, #5f625f); }
.rq-lang-row { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; margin-top: 4px; text-align: center; font-size: .68rem; color: var(--bonn-muted, #5f625f); }
.rq-lang-row strong { color: var(--bonn-text, #333); }
.rq-mask { padding: 0 4px; border-radius: 3px; background: var(--bonn-yellow, #fcba00); color: #222; font-weight: 700; }
</style>

<!--
Two open research questions I think are important to tackle.
1. Architecture: efficient high-capacity location encoders – a neural network architecture that captures geospatial information across many scales, from 1 metre to 10,000 kilometres, efficiently – without blowing up to terabytes or petabytes of weights. There is probably a mathematically principled way and a very computer-science, engineering way – and the solution will be a hybrid of the two.
Click – 2. Learning: how to train such an architecture. Geolocalization is a very good learning objective, but not enough: with a high-capacity model it will overfit on patterns we are not interested in. How do we teach a neural network an intuition of our world – a task hard enough that it must really work out what makes a place unique, and which patterns make it unique? There are connections to physics, to biology, and to the human world through text – we probably have to integrate all three; text is one part, physics and biology are the others.
In language, the analogies are: (1) transformers / LLMs as the architecture, (2) next-word prediction as the training objective – "… and the murderer is [mask]".
-->

---
class: course-intro
section: vision
sectionTitle: Vision Forward
---
# Stepping Stone 1: Geospatial AI Agents Augmented with Location Encoders
## Integrating Earth embeddings with other foundation models

<div class="llm">
  <div class="llm-row llm-today">
    <div class="llm-tag">Today<br /><small>geospatial AI agents</small></div>
    <div class="llm-box llm-ai"><img src="./figures/logo-chatgpt.svg" alt="" /><img src="./figures/logo-claude.svg" alt="" /><span>LLM</span></div>
    <i class="llm-ar" />
    <div class="llm-step">writes code</div><i class="llm-ar" />
    <div class="llm-step">retrieves images</div><i class="llm-ar" />
    <div class="llm-step">encodes images</div><i class="llm-ar" />
    <div class="llm-step">low-level features</div><i class="llm-ar" />
    <div class="llm-step">… to be encoded again</div>
  </div>
  <div v-click class="llm-row llm-soon">
    <div class="llm-tag">Soon<br /><small>a few years</small></div>
    <div class="llm-coord">(φ, λ)</div><i class="llm-ar" />
    <div class="llm-box llm-inr"><img src="./figures/icon-brain.svg" alt="" class="llm-ico" /><img src="./figures/icon-map.svg" alt="" class="llm-ico" /><span>implicit location encoder<br /><small>mental map in network weights</small></span></div>
    <i class="llm-ar" />
    <div class="llm-emb"><b /><b /><b /><b /><b /><span>semantic knowledge of that place</span></div>
    <i class="llm-ar" />
    <div class="llm-box llm-ai llm-ai-plus"><img src="./figures/logo-chatgpt.svg" alt="" /><img src="./figures/logo-claude.svg" alt="" /><span>LLM</span><small>human knowledge in text<br /><strong>+</strong> environmental knowledge from remote sensing</small></div>
  </div>
</div>

<div v-click class="llm-msg">A <strong>direct path from coordinates to semantic knowledge</strong> – stored in neural network weights, like the language model itself</div>

<div class="intro-credit">Use (b), “Integrating with other foundation models”: Klemmer, K., Rolf, E., Rußwurm, M., et al. (2026). Earth Embeddings: Toward artificial intelligence-centric representations of our planet. <em>IEEE Geoscience and Remote Sensing Magazine</em>. doi:10.1109/MGRS.2026.3710416</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.32rem; white-space: nowrap; }
.llm { display: flex; flex-direction: column; gap: 16px; margin-top: 16px; }
.llm-row { display: flex; align-items: center; gap: 8px; padding: 12px 14px; border-radius: 14px; }
.llm-today { background: #f1f1f1; }
.llm-soon { background: #eef3f8; border: 2px solid var(--bonn-blue, #00457c); }
.llm-tag { flex: none; width: 70px; font-size: .8rem; font-weight: 700; line-height: 1.15; color: var(--bonn-blue, #00457c); }
.llm-today .llm-tag { color: #5f625f; }
.llm-tag small { font-size: .55rem; font-weight: 400; color: #5f625f; }
.llm-ar { flex: none; position: relative; width: 16px; height: 2.5px; background: #5f625f; }
.llm-ar::after { content: ""; position: absolute; right: -2px; top: -4.5px; border: 5.75px solid transparent; border-left: 8px solid #5f625f; border-right-width: 0; }
.llm-step { flex: 1; padding: 8px 6px; border-radius: 8px; background: #fff; border: 1.5px dashed #9a9c9a; text-align: center; font-size: .6rem; line-height: 1.25; color: #5f625f; }
.llm-box { flex: none; display: flex; align-items: center; gap: 6px; padding: 8px 10px; border-radius: 10px; font-size: .7rem; font-weight: 700; }
.llm-ai { background: #fff; border: 1.5px solid #5f625f; color: #222; }
.course-intro .llm-ai img { width: 20px; height: 20px; }
.llm-ai-plus { flex: 1; min-width: 0; flex-direction: row; flex-wrap: wrap; max-width: 190px; border-color: var(--bonn-blue, #00457c); }
.llm-ai-plus small { flex-basis: 100%; font-size: .52rem; font-weight: 400; line-height: 1.35; color: var(--bonn-text, #333); }
.llm-ai-plus small strong { color: var(--bonn-blue, #00457c); }
.llm-inr { background: var(--bonn-yellow, #fcba00); color: #222; line-height: 1.2; }
.llm-inr small { font-size: .52rem; font-weight: 400; }
.course-intro .llm-ico { width: 24px; height: 24px; }
.llm-coord { flex: none; padding: 6px 10px; border-radius: 8px; background: #fff; border: 1.5px solid var(--bonn-blue, #00457c); font-family: 'Times New Roman', serif; font-style: italic; font-size: .85rem; color: var(--bonn-blue, #00457c); }
.llm-emb { flex: none; display: flex; flex-wrap: wrap; width: 104px; gap: 2px; justify-content: center; }
.llm-emb b { width: 18px; height: 18px; border: 1.5px solid #c46b00; background: #f7a54a; }
.llm-emb b:nth-child(2) { background: #f9bf7c; } .llm-emb b:nth-child(3) { background: #fbd5a8; } .llm-emb b:nth-child(4) { background: #fde6cc; } .llm-emb b:nth-child(5) { background: #fbc98d; }
.llm-emb span { flex-basis: 100%; text-align: center; font-size: .52rem; line-height: 1.25; color: var(--bonn-text, #333); margin-top: 3px; }
.llm-msg { margin-top: 16px; padding: 8px 14px; border-left: 5px solid var(--bonn-yellow, #fcba00); border-radius: 0 8px 8px 0; background: #fff8dc; font-size: .8rem; color: var(--bonn-text, #333); }
.llm-msg strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
Stepping stone 1 – use (b) of our perspective paper (Klemmer, Rolf, Rußwurm et al., IEEE GRSM 2026): integrating Earth embeddings with other foundation models.
In the next few years – not even five – we will have large language models that combine the human knowledge of the world they learned from text with the environmental knowledge from all our remote-sensing data, provided by location encoders and Earth embeddings.
Today, geospatial AI agents write code to retrieve images, encode the images, extract low-level features, which then need to be encoded again.
Click: implicit location encoders give a direct path from coordinates to semantic knowledge of that place. An INR is a mental representation of space stored in neural network weights – encoding-wise much closer to current large language models and AI assistants.
Click: that is why implicit location encoders are particularly necessary here.
-->

---
class: course-intro
section: vision
sectionTitle: Vision Forward
---
# Stepping Stone 2: Hybrid Location Encoders as Dynamic Geospatial Priors
## A base intuition of every place – updated by the data that comes in

<div class="pri">
  <div class="pri-col pri-prior">
    <div class="pri-top">
      <div class="pri-src"><span><carbon-satellite /> images</span><span><carbon-map /> maps</span><span><carbon-location /> point data</span></div>
      <div class="pri-note">all remote sensing &amp; environmental sensors – encoded once</div>
      <i class="pri-down" />
    </div>
    <div class="pri-box pri-inr"><div class="pri-icons"><img src="./figures/icon-brain.svg" alt="" /><img src="./figures/icon-map.svg" alt="" /></div><strong>Location encoder (INR)</strong><span>intuition of a place,<br />in network weights</span></div>
    <div class="pri-role">prior</div>
  </div>
  <div class="pri-op">×</div>
  <div v-click class="pri-col pri-lik">
    <div class="pri-top">
      <div class="pri-src"><span><carbon-sensor /> live sensors</span><span><carbon-image /> new images</span><span><carbon-data-base /> recent records</span></div>
      <div class="pri-note">too dynamic to store – fetched when needed</div>
      <i class="pri-down" />
    </div>
    <div class="pri-box pri-rag"><carbon-search class="pri-ic" /><strong>Hybrid retrieval (RAG)</strong><span>fetch, integrate, assimilate –<br />integration modules per data type</span></div>
    <div class="pri-role">likelihood</div>
  </div>
  <div v-click class="pri-op">=</div>
  <div v-after class="pri-col pri-post">
    <div class="pri-top" aria-hidden="true"></div>
    <div class="pri-box pri-belief"><carbon-earth-filled class="pri-ic" /><strong>Updated belief about the place</strong><span>one joint, fluid, flexible system</span></div>
    <div class="pri-role">posterior</div>
  </div>
</div>

<div v-after class="pri-eq">p(place | new data) <span>∝</span> p(new data | place) <span>·</span> p(place)</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.32rem; white-space: nowrap; }
.pri { display: grid; grid-template-columns: 1fr 34px 1fr 34px 0.85fr; align-items: start; gap: 4px; margin-top: 14px; }
/* same height above every box, so the three boxes sit on one line */
.pri-top { height: 104px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px; }
.pri-box { height: 140px; justify-content: center; }
.pri-op { padding-top: 104px; height: 140px; box-sizing: content-box; display: flex; align-items: center; justify-content: center; }
.pri-col { display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; }
.pri-src { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; }
.pri-src span { display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 99px; background: #f3f6f9; font-size: .58rem; color: var(--bonn-text, #333); }
.pri-src svg { color: var(--bonn-blue, #00457c); }
.pri-note { font-size: .55rem; font-style: italic; color: var(--bonn-muted, #5f625f); }
.pri-down { width: 3px; height: 18px; background: #5f625f; position: relative; }
.pri-down::after { content: ""; position: absolute; left: -5px; bottom: -6px; border: 6.5px solid transparent; border-top: 8px solid #5f625f; border-bottom-width: 0; }
.pri-box { width: 100%; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 10px; border-radius: 14px; }
.pri-box strong { font-size: .8rem; line-height: 1.2; }
.pri-box span { font-size: .6rem; line-height: 1.35; }
.pri-inr { background: var(--bonn-yellow, #fcba00); color: #222; }
.pri-icons { display: flex; gap: 6px; }
.course-intro .pri-inr img { width: 26px; height: 26px; }
.pri-rag { background: #eef3f8; border: 2px solid var(--bonn-blue, #00457c); color: var(--bonn-blue, #00457c); }
.pri-rag span { color: var(--bonn-text, #333); }
.pri-belief { background: var(--bonn-blue, #00457c); color: #fff; }
.pri-belief span { color: #d6e4f2; }
.pri-ic { font-size: 1.6rem; }
.pri-role { font-size: .78rem; font-weight: 700; font-style: italic; color: var(--bonn-blue, #00457c); }
.pri-op { font-size: 1.8rem; font-weight: 700; color: #5f625f; }
.pri-eq { margin-top: 16px; text-align: center; font-family: 'Times New Roman', serif; font-style: italic; font-size: 1.15rem; color: var(--bonn-blue, #00457c); }
.pri-eq span { font-style: normal; margin: 0 8px; color: #5f625f; }
</style>

<!--
Stepping stone 2: hybrid location encoders as dynamic geospatial priors – going all in with INRs as geospatial priors – a representation, an intuition of a place.
All geospatial information from our remote sensing and environmental sensors – images, maps, point locations – is encoded in neural network parameters: a location encoder that gives a base intuition, a base feeling of every place. That is the prior.
Click: what is too dynamic to store – the data that keeps coming in from sensors – is fetched with a hybrid retrieval-augmented generation framework, and specific integration modules integrate and assimilate it. That acts like a likelihood.
Click: together they update the belief about the place – the posterior. One joint, fluid, flexible system, with a location encoder at its centre.
-->

---
class: course-intro closing-slide
section: vision
sectionTitle: Vision Forward
---

# Machine Learning in Earth Observation Laboratory

<div class="fin">
  <div class="fin-card">
    <div class="fin-team">
      <figure><img src="./figures/intro/staff-marc.jpg" alt="Marc Rußwurm" /><figcaption><strong>Marc Rußwurm</strong><span>group leader</span></figcaption></figure>
      <figure><img src="./figures/intro/staff-sawssen.png" alt="Sawssen Hannachi" /><figcaption><strong>Sawssen Hannachi</strong><span>doctoral researcher</span></figcaption></figure>
      <figure><img src="./figures/intro/staff-gabriele.jpeg" alt="Gabrielė Tijūnaitytė" /><figcaption><strong>Gabrielė Tijūnaitytė</strong><span>doctoral researcher</span></figcaption></figure>
    </div>
    <div class="fin-logos">
      <img src="./figures/intro/logo-dfg.svg" alt="Deutsche Forschungsgemeinschaft (DFG)" />
      <span>DFG Emmy Noether Programme · 2026–2032</span>
    </div>
    <div class="fin-tg">
      <img src="./figures/act5/taylor-geospatial-logo.svg" alt="Taylor Geospatial" />
      <span>Neural Fields of the World –<br />with Taylor Geospatial</span>
    </div>
  </div>
  <div class="fin-side">
    <img class="fin-meo" src="./figures/closing/meo-lab-logo.png" alt="MEO Lab – Machine Learning in Earth Observation" />
    <div class="fin-qrs">
      <figure><img src="./figures/closing/qr-website.svg" alt="QR code to meo-lab.com" /><figcaption><strong>MEO Lab</strong><br><a href="https://meo-lab.com">meo-lab.com</a></figcaption></figure>
      <figure><img src="./figures/closing/qr-slides-lueneburg.svg" alt="QR code to these slides" /><figcaption><strong>Slides</strong><br><a href="https://meo-lab.com/talks/2026_Leuphana_University_Lueneburg/">meo-lab.com/talks</a></figcaption></figure>
    </div>
  </div>
</div>

<div class="intro-credit">Portraits: meo-lab.com · Logos: DFG, Taylor Geospatial, MEO Lab</div>

<style>
.fin { display: grid; grid-template-columns: 1.25fr 1fr; gap: 26px; align-items: center; margin-top: 4px; }
.fin-card { padding: 12px 16px; border-radius: 14px; background: #f3f6f9; }
.fin-head { font-size: .72rem; line-height: 1.35; color: var(--bonn-text, #333); margin-bottom: 10px; }
.fin-head strong { color: var(--bonn-blue, #00457c); }
.fin-team { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; text-align: center; }
.fin-team figure { margin: 0; }
.course-intro .fin-team img { width: 84px; height: 84px; margin: 0 auto; border-radius: 50%; object-fit: cover; object-position: center top; box-shadow: 0 2px 8px rgba(0,0,0,.18); }
.fin-team figcaption { margin-top: 6px; line-height: 1.25; }
.fin-team strong { display: block; font-size: .64rem; color: var(--bonn-blue, #00457c); }
.fin-team span { font-size: .54rem; color: var(--bonn-muted, #666); }
.fin-logos, .fin-tg { display: flex; align-items: center; gap: 12px; margin-top: 10px; padding: 6px 10px; border-radius: 10px; background: #fff; font-size: .6rem; line-height: 1.35; color: var(--bonn-text, #333); }
.course-intro .fin-logos img { height: 30px; width: auto; }
.course-intro .fin-tg img { height: 30px; width: auto; }
.fin-side { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.course-intro .fin-meo { width: 150px; height: auto; }
.fin-qrs { display: flex; gap: 24px; }
.fin-qrs figure { margin: 0; text-align: center; }
.course-intro .fin-qrs img { width: 110px; height: 110px; }
.fin-qrs figcaption { margin-top: 6px; font-size: .62rem; line-height: 1.35; color: #333; }
.fin-qrs a { color: var(--bonn-blue); text-decoration: none; }
</style>

<!--
Thank you!
Title: the Machine Learning in Earth Observation Laboratory (MEO Lab).
Left: this work continues in our Emmy Noether Group "Earth Embeddings: Learning Mental Maps in Neural Nets" (DFG, 2026–2032) – Marc Rußwurm, Sawssen Hannachi and Gabrielė Tijūnaitytė – and together with Taylor Geospatial in Neural Fields of the World.
Right: the MEO Lab website and these slides.
-->
