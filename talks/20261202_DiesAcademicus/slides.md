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

<a class="cover-qr" href="https://meo-lab.com/talks/20261202_DiesAcademicus/" target="_blank" rel="noopener noreferrer">
  <img src="./figures/intro/qr-slides.svg" alt="QR code linking to the slides: meo-lab.com/talks/20261202_DiesAcademicus" />
  <span class="cover-qr-text">Folien zum Mitlesen</span>
  <span class="cover-qr-url">meo-lab.com/talks/<br />20261202_DiesAcademicus</span>
</a>

<style>
.cover-qr { position: fixed; right: 92px; top: 140px; width: 212px; display: flex; flex-direction: column; align-items: center; text-align: center; text-decoration: none; border-bottom: none !important; z-index: 2; }
.cover-qr img { display: block; width: 168px; height: 168px; padding: 20px; background: #fff; border: 2px solid #00457c; border-radius: 10px; box-sizing: content-box; }
.cover-qr-text { margin-top: 10px; font-size: .95rem; font-weight: 700; color: #00457c; }
.cover-qr-url { margin-top: 2px; font-size: .66rem; line-height: 1.35; color: #555; }
</style>

<!--
Begrüßung. Kurzer Ausblick: Satelliten beobachten die Erde, KI lernt daraus eine "mentale Weltkarte".
-->

---
layout: none
---

<div class="cast-full">
  <img src="./figures/intro/cast-dramatis-personae.webp" alt="Watercolour illustration of a theatre stage titled Dramatis Personae – A Play in Five Acts: five costumed characters with round portrait heads – The Earth, Sentinel-2, A grain of rice, The AI model and GeoGuessr" />
</div>

<style>
.cast-full { position: absolute; inset: 0; background: #2a1a2e; display: flex; align-items: center; justify-content: center; }
.cast-full img { width: 100%; height: 100%; object-fit: cover; }
</style>

<!--
Every play needs a cast. Our protagonist is the Earth itself. Sentinel-2, the satellite that never stops looking. A single grain of rice – one pixel in a pile of billions. The AI model, a student that learns from examples. And GeoGuessr, the game – with a guest star, Trevor Rainbolt.
-->

---
class: course-intro
---
# Your narrator – and the MEO Lab

<div class="narr">
  <div class="narr-me">
    <div class="narr-who">
      <img class="narr-photo" src="./figures/intro/staff-marc.jpg" alt="Portrait of Marc Rußwurm" />
      <div><strong>Marc Rußwurm</strong><span>Professor at the University of Bonn –<br>after circling in on Bonn</span><em>Research stays: Oxford · Stanford · Vannes</em></div>
    </div>
    <CareerMap class="narr-map" />
  </div>
  <div class="narr-lab">
    <img class="narr-logo" src="./figures/intro/meo-lab-logo.png" alt="MEO Lab – Machine Learning in Earth Observation" />
    <p class="narr-text">We teach machines to understand our planet from satellite images – at the University of Bonn. <b>meo-lab.com</b></p>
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
I am your narrator tonight. A few words about me: geodesy in Munich (B.Sc., M.Sc., PhD in remote sensing and AI), with research stays in Oxford, Stanford and Vannes. Postdoc at EPFL in Lausanne and Valais, then two years as assistant professor in Wageningen – and now professor here in Bonn. Looking at the map, I circled in on Bonn.

And I am not alone: I represent the MEO Lab – Machine Learning in Earth Observation – at the University of Bonn. We teach machines to understand our planet from satellite images. The photo was taken in the botanical garden right next to Poppelsdorfer Schloss – the place we will look at in a moment.
-->

---
class: course-intro
---
# Our research as a play in five acts

<div class="act-overview">
  <div class="act-overview-card" style="--act-color: #00457c"><img class="act-overview-img" src="./figures/acts/act1-stage.webp" alt="" /><span class="act-overview-label">Act I</span><strong>The Place</strong><p>From the street to the sky: one place, many perspectives – and a planet that keeps changing.</p></div>
  <div class="act-overview-card" style="--act-color: #2f7d32"><img class="act-overview-img" src="./figures/acts/act2-stage.webp" alt="" /><span class="act-overview-label">Act II</span><strong>The Data</strong><p>Satellites that never stop looking – a pile of rice taller than the Eiffel Tower, at our fingertips.</p></div>
  <div class="act-overview-card" style="--act-color: #5f625f"><img class="act-overview-img" src="./figures/acts/act3-stage.webp" alt="" /><span class="act-overview-label">Act III</span><strong>The Flood</strong><p>More raw data than we could ever look at – and AI that learns to read it.</p></div>
  <div class="act-overview-card" style="--act-color: #ff7900"><img class="act-overview-img" src="./figures/acts/act4-stage.webp" alt="" /><span class="act-overview-label">Act IV</span><strong>The Game</strong><p>What playing GeoGuessr can teach a machine about the world.</p></div>
  <div class="act-overview-card" style="--act-color: #00457c"><img class="act-overview-img" src="./figures/acts/act5-stage.webp" alt="" /><span class="act-overview-label">Act V</span><strong>The Work</strong><p>What we are building now – and how you can join.</p></div>
</div>

<style>
.course-intro .act-overview { margin-top: 10px; }
.course-intro .act-overview-card { padding-top: 0; overflow: hidden; }
.course-intro img.act-overview-img { display: block; width: calc(100% + 28px); max-width: none; height: 132px; margin: 0 -14px 8px; object-fit: cover; object-position: 50% 40%; }
</style>

<!--
Overview of the evening: our research, told as a play in five acts.
Act I – The Place: we start with a place everyone in Bonn knows, look at it from the street, from above and through time, and see that the whole planet has a pulse.
Act II – The Data: meet the satellites and the sheer amount of data they produce – a pile of rice 350 m tall – and the open infrastructure that lets us pick any image in seconds. But raw data is messy.
Act III – The Flood: we have more raw data than we could ever look at. Deep learning helps – from crop types to marine litter and forests – but there is no ChatGPT for our planet – yet.
Act IV – The Game: an unexpected solution from the world of games.
Act V – The Work: what my group is building right now, and how you can be part of it.
-->

---
layout: bonn-section
sectionColor: "#00457c"
section: act-1
sectionTitle: Act I · The Place
---
# <span class="act-label">Act I</span> The Place

<p class="act-logline">Everyone knows a place.<br />Few see how it changes.</p>

<div class="act-stage"><img src="./figures/acts/act1-stage.webp" alt="Watercolour stage scene for Act I – The Place: actors in Elizabethan costume around a globe and a map, looking out at a landscape with a castle" /></div>

<style>
.bonn-section-content > .act-stage { grid-column: 2; grid-row: 1 / 3; position: absolute; inset: 0; margin: 0; overflow: hidden; z-index: 0; }
.bonn-section-content > .act-stage img { display: block; width: 100%; height: 100%; max-height: none; margin: 0; object-fit: cover; object-position: 50% 42%; }
.bonn-section-content > .act-logline { grid-column: 1; grid-row: 2; align-self: end; margin: 0 28px 84px 72px; color: var(--bonn-section-text-color); opacity: .9; }
</style>

<!--
Act I: from everyday experience to the view from above, and from a single moment to decades.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# One place, many representations

<div class="place-meanings">
  <figure><img src="./figures/mentalmap.jpeg" alt="Hand-drawn mental map of Munich" /><figcaption>Mental map</figcaption></figure>
  <figure v-click><img src="./figures/ubahnmunich.jpg" alt="Munich U-Bahn map" /><figcaption>Metro map</figcaption></figure>
  <figure v-click><img src="./figures/munich.png" alt="Satellite image of Munich" /><figcaption>Satellite image</figcaption></figure>
</div>

<blockquote v-click class="blockquite1">
The same place can be described in very different ways – each one serves a different purpose.
</blockquote>

<!--
Mirrors slide 49 ("Takeaways – Same city, different maps") of lecture 1 of the GRL course, here as an opening. All three images show Munich.

What is a place? The same city can be described in very different ways.
A mental map: what a person remembers – their own landmarks, routes and feelings.
Click: A metro map: only stations and lines; distances and shapes are distorted, but it is perfect for getting from A to B.
Click: A satellite image: what the place physically looks like from above, measured objectively.
Click: Each representation serves a different purpose. My research is about finding good descriptions of a location – and letting AI learn them.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# Familiar Perspectives of The World

<div class="familiar-views">
  <figure>
    <div class="pin-frame">
      <img src="./figures/act1/poppelsdorfer-schloss.webp" alt="Street-level view of Poppelsdorfer Schloss in Bonn, seen across the cobblestone square at the end of Poppelsdorfer Allee" />
      <div v-click class="map-pin" style="left: 49%; top: 37%;"><carbon-location-filled /><span class="pin-label">Poppelsdorfer Schloss<small>50.7251° N, 7.0926° E</small></span></div>
    </div>
    <figcaption>From the ground</figcaption>
  </figure>
  <figure>
    <div class="pin-frame">
      <img src="./figures/act1/airplane-window.jpg" alt="View out of an airplane window over Köln: the wing, and below it the city on the Rhine with bridges and harbour basins" />
      <div v-click class="map-pin" style="left: 52%; top: 62%;"><carbon-location-filled /><span class="pin-label pin-label-left">Köln</span></div>
    </div>
    <figcaption>From the airplane window</figcaption>
  </figure>
</div>

<div v-click class="coordinate-message">Every place on Earth has a <strong>coordinate</strong>.</div>

<div class="intro-credit">Screenshot: Google Street View (left) · Photo: Marc Rußwurm (right) · Coordinates of Poppelsdorfer Schloss: OpenStreetMap</div>

<!--
We all know this place. We know how it feels to walk here, we have memories of it and an intuition for it – the trees, the people, the light at different times of year. This intuition is a kind of knowledge we never wrote down.

Looking out of the airplane window we see the world from above. Fields, forests, rivers and cities become patterns. We recognise much of it, but we lose the details we know from the street.

Click: a pin drops on the Schloss – this place has a coordinate, 50.7251° N, 7.0926° E.
Click: a pin drops in the airplane view over Köln – that place has a coordinate too.
Click: Every place on Earth has a coordinate. My research is about describing a location: what is it like at this coordinate?
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# One place, many perspectives

<div class="street-vs-above">
  <figure><img src="./figures/act1/poppelsdorfer-schloss.webp" alt="Poppelsdorfer Schloss seen from street level" /><figcaption>From the ground</figcaption></figure>
  <figure><img src="./figures/act1/poppelsdorfer-schloss-3d.webp" alt="Poppelsdorfer Schloss and its gardens seen at an oblique angle from above, Google Earth 3D city model" /><figcaption>From sideways above</figcaption></figure>
  <figure><img src="./figures/act1/poppelsdorfer-schloss-topdown.webp" alt="Poppelsdorfer Schloss, its gardens and the botanical garden seen straight from above, Google Earth 3D city model" /><figcaption>From straight above</figcaption></figure>
</div>

<div class="intro-credit">Screenshots: Google Street View (left) · Google Earth 3D city model (middle, right)</div>

<!--
Poppelsdorfer Schloss again, as on the previous slide, now from three perspectives (Google Earth 3D city model rather than a real airplane photo). Last panel: straight down, the way a satellite sees it – a bridge to the satellite images later in the talk.

Talking points: Looking out of the airplane window we see the same world from above. Fields, forests, rivers and cities become patterns. We recognise much of it, but we lose the details we know from the street.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# A place in time

<Sentinel2TimeSlider />

<div class="intro-credit">Contains modified Copernicus Sentinel-2 data (ESA), 2023–2026, L2A true-colour product via Element84 Earth Search; cloud-free days selected with the scene classification layer; brightened for display.</div>

<!--
Poppelsdorfer Schloss again – now as the satellite sees it: 160 × 160 pixels, each pixel 10 m × 10 m. The pin marks the Schloss; the straight green line running to the upper right is Poppelsdorfer Allee.

A place is not only a place – it is also a place in time. Press Play or drag the slider: trees leaf out and lose their leaves, fields change colour, the light changes with the seasons, and in winter there is sometimes snow.

The slider follows the calendar and snaps to the nearest cloud-free day. In winter it jumps further: clouds hide the ground for weeks.

Interaction: drag or click the slider; arrow keys on the focused slider move one image at a time (slide navigation is paused while it has focus).
-->

---
layout: none
section: act-1
sectionTitle: Act I · The Place
---

<Sentinel2Mosaic />

<!--
Poppelsdorfer Schloss as a calendar: one row per year from March to February – spring on the left, summer in the middle, winter on the right. Each column has a target date (late March, mid May, early July, end of August, late October, mid December, early February); each tile is the cloud-free Sentinel-2 image closest to that date in that year, with its real date in the corner. 28 of the 111 images, same 1.6 km square as on the previous slide.

Point out how the colours change: bright green in May and July, paler in late summer, brown in autumn, dark in winter, and the snow on 13 January 2025 – year after year.

Winter tiles are often weeks away from their target date because clouds hide the ground. In the 2026 row, the last two tiles are from November because December 2026 and February 2027 have not happened yet.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# Long-term Natural Processes - Meandering Rivers

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/iquitos.gif" alt="Landsat time series 1984–2022: Iquitos, Peru" /><figcaption>Iquitos, Peru</figcaption></figure>
  <figure><img src="./figures/timelapse/kosi.gif" alt="Landsat time series 1984–2022: Kosi River, Bihar, India" /><figcaption>Kosi River, Bihar, India</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# Human-driven Processes – Urbanization

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/vegas.gif" alt="Landsat time series 1984–2022: Las Vegas, Nevada, USA" /><figcaption>Las Vegas, Nevada, USA</figcaption></figure>
  <figure><img src="./figures/timelapse/dubai.gif" alt="Landsat time series 1984–2022: Coastal expansion, Dubai, UAE" /><figcaption>Coastal expansion, Dubai, UAE</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# Human-influenced Processes – Ice and Water

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/columbia.gif" alt="Landsat time series 1984–2022: Columbia Glacier, Alaska, USA" /><figcaption>Columbia Glacier, Alaska, USA</figcaption></figure>
  <figure><img src="./figures/timelapse/aral.gif" alt="Landsat time series 1984–2022: Aral Sea, Kazakhstan and Uzbekistan" /><figcaption>Aral Sea, Kazakhstan and Uzbekistan</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

<!--
The Columbia Glacier retreats as the climate warms; the Aral Sea shrinks because the rivers feeding it were diverted for irrigation.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# Human-driven Processes – Deforestation

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/rondonia.gif" alt="Landsat time series 1984–2022: Rondônia, Brazil" /><figcaption>Rondônia, Brazil</figcaption></figure>
  <figure><img src="./figures/timelapse/nuflo.gif" alt="Landsat time series 1984–2022: Ñuflo de Chávez, Bolivia" /><figcaption>Ñuflo de Chávez, Bolivia</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

<!--
In Rondônia (Brazil) and Ñuflo de Chávez (Bolivia), forest is cleared for agriculture – first along roads, then in ever larger patterns.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# Our local view hides global processes

<div class="familiar-views">
  <figure>
    <div class="pin-frame">
      <img src="./figures/act1/poppelsdorfer-schloss.webp" alt="Street-level view of Poppelsdorfer Schloss in Bonn" />
      <div class="map-pin" style="left: 49%; top: 37%;"><carbon-location-filled /></div>
    </div>
    <figcaption>From the ground</figcaption>
  </figure>
  <figure>
    <div class="pin-frame">
      <img src="./figures/act1/airplane-window.jpg" alt="View out of an airplane window over Köln" />
      <div class="map-pin" style="left: 52%; top: 62%;"><carbon-location-filled /></div>
    </div>
    <figcaption>From the airplane window</figcaption>
  </figure>
</div>

<div class="coordinate-message local-view-message">
  <span v-click>We see <strong>one place</strong> at <strong>one moment</strong>.</span>
  <span v-click>To see how the Earth changes, we need to <strong>zoom out</strong>.</span>
</div>

<style>
.course-intro .pin-frame img { height: 240px; }
.local-view-message { display: flex; flex-direction: column; gap: 4px; }
</style>

<div class="intro-credit">Screenshot: Google Street View (left) · Photo: Marc Rußwurm (right)</div>

<!--
Draft: callback to "Familiar Perspectives of The World" at the start of Act I – same two pictures, same pins. Bridge into "The pulse of the Earth".

Remember where we started: Poppelsdorfer Schloss from the street, Köln from the airplane window. This is how we personally experience the world.

Click: From here we see one place at one moment. Even if we come back every week, we only notice that our garden turns green and brown – not that this is part of something much larger. Rivers moving over decades, cities growing, forests disappearing: too slow and too large to notice from where we stand.

Click: To understand these processes, we need to step back – zoom out in space and in time.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
---
# Zooming out makes global processes obvious

<div class="pulse-stage" :class="{ 'is-split': $clicks >= 1 }">
  <div class="pulse-africa-bleed">
    <img src="./figures/act1/modis-ndvi-time-series-animation.gif" alt="MODIS NDVI time series animation of Africa: vegetation greening and browning with the seasons" />
  </div>
  <div class="pulse-co2">
    <img src="./figures/act1/Atmospheric_CO2.webp" alt="Atmospheric carbon dioxide at Mauna Loa, 2019–2022: highest in spring, lowest in autumn" />
  </div>
  <p class="pulse-subline">… and allows us to make connections to long-term changes of our planet.</p>
</div>

<div v-click="1" class="pulse-click-anchor" aria-hidden="true"></div>

<div class="intro-credit">Africa: Google Earth Engine, <a href="https://developers.google.com/earth-engine/tutorials/community/modis-ndvi-time-series-animation" target="_blank" rel="noopener noreferrer">MODIS NDVI time series animation</a>, CC-BY · CO₂ curve: NASA Science, <a href="https://science.nasa.gov/earth/explore/earth-indicators/carbon-dioxide/" target="_blank" rel="noopener noreferrer">Carbon Dioxide</a>.</div>

<!--
Adapted from lecture 2 of the GRL course, slide 14 ("Time: The Earth is Dynamic"); figures copied from there. Renamed "Zooming out makes global processes obvious" (earlier: "The pulse of the Earth").

Our own view is local, both in space and in time. Large, slow processes are invisible from where we stand. Here, the whole of Africa breathes: vegetation greens and browns with the rainy and dry seasons, a band of green moving north and south across the continent every year.

Click (CO2 curve and "… and allows us to make connections to long-term changes of our planet."): The same pulse is visible in the air. Atmospheric CO2 measured at Mauna Loa rises and falls with the seasons – it drops while plants in the Northern Hemisphere grow – on top of a year-to-year increase.

Say (not on the slide): We want to understand and model large-scale processes that directly impact our lives, but are hard to experience from a local perspective.
-->


---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
clicks: 3
---
# Geodata and Models for Informed Decisions

<WorldToDecisions :step="$clicks" />

<div class="intro-credit">Globe: NASA EPIC Team, DSCOVR EPIC natural-colour images of 21 June 2026, interpolated between images.</div>

<!--
Merges "We need models to make informed decisions" and "We need effective representations of heterogeneous geodata" (both in the hidden appendix).

Our world. To take good decisions about our planet, we need to understand it. How do we get there?
Click: First, we need geodata: measurements of our environment, tied to coordinates. That is Act II – the data.
Click: Then we need models of our world that turn these data into understanding. That is Act III – and where we hit the limit.
Click: Only with both can we make informed decisions.
-->

---
layout: bonn-section
sectionColor: "#2f7d32"
section: act-2
sectionTitle: Act II · The Data
---
# <span class="act-label">Act II</span> The Data

<p class="act-logline">A satellite that never stops looking –<br />and a mountain of data.</p>

<div class="act-stage"><img src="./figures/acts/act2-stage.webp" alt="Watercolour stage scene for Act II – The Data: actors in Elizabethan costume holding satellite imagery, maps, weather records, field notes, time series and geospatial layers, a jester juggling rice grains" /></div>

<style>
.bonn-section-content > .act-stage { grid-column: 2; grid-row: 1 / 3; position: absolute; inset: 0; margin: 0; overflow: hidden; z-index: 0; }
.bonn-section-content > .act-stage img { display: block; width: 100%; height: 100%; max-height: none; margin: 0; object-fit: cover; object-position: 50% 42%; }
.bonn-section-content > .act-logline { grid-column: 1; grid-row: 2; align-self: end; margin: 0 28px 84px 72px; color: var(--bonn-section-text-color); opacity: .9; }
</style>

<!--
Act II: meet the satellite and the scale of the data it produces.
-->

---
class: course-intro
section: act-2
sectionTitle: Act II · The Data
---
# We image the entire Earth every 2–5 days

<div class="sat-imaging">
  <video src="./figures/Sentinel-2-from5s.mp4" autoplay muted loop playsinline preload="auto" aria-label="Animation of a pair of satellites imaging the Earth's surface"></video>
  <div class="sat-facts">
    <div><carbon-earth /><span>the <strong>entire land surface</strong></span></div>
    <div><carbon-time /><span>every <strong>2–5 days</strong></span></div>
    <div><carbon-satellite /><span>at <strong>10 m</strong> resolution</span></div>
  </div>
</div>

<div class="intro-credit">Video: European Space Agency / Copernicus.</div>

<!--
Simplified from "ESA's Sentinel-2 Constellation". Satellites image the entire land surface of the Earth every 2–5 days at 10 m resolution (Copernicus Sentinel-2: two satellites; revisit 5 days at the equator, 2–3 days at mid-latitudes such as Bonn). The video loops without player controls; it is a copy of figures/Sentinel-2.mp4 starting at second 5 (the slow start of the original is skipped).
-->

---
class: course-intro
section: act-2
sectionTitle: Act II · The Data
---
# With many different Scientific, Earth Observation, and Meteorological Satellites

<div class="intro-satellite-archive">
  <img src="./figures/course-introduction/image6.jpeg" alt="Timeline of Earth observation missions from ESA" />
  <svg v-click="1" class="s2-circles" viewBox="0 0 1872 800" aria-label="Sentinel-2A, 2B and 2C highlighted">
    <ellipse cx="806" cy="150" rx="66" ry="42" />
    <ellipse cx="946" cy="187" rx="70" ry="33" />
    <ellipse cx="1094" cy="308" rx="84" ry="58" />
  </svg>
  <div v-click="1" class="intro-archive-caption">Sentinel-2 archive: <strong>about 49 petabytes</strong><br />Growing by <strong>about 5 PB per year</strong><small>Copernicus Data Space Ecosystem, Nov 2026</small></div>
</div>

<div class="intro-credit">Image: European Space Agency · Archive figures: Copernicus Data Space Ecosystem (dashboard, Nov 2026; Annual Report 2024).</div>

<!--
Source: why_need_representations.pptx, slide 2. Archive figures updated on 27 Nov 2026 from the Copernicus Data Space Ecosystem dashboard (Sentinel-2: 49.10 PB published since the start of operations) and the CDSE Annual Report 2024, Table 2 (4,924 TB of new standard Sentinel-2 products in 2024; the further 12,465 TB published in 2024 were reprocessed historical data and are not counted as growth). Earlier slide values: 45 PB and 4 PB/year. Title changed from "Observing the Earth at unprecedented scales".

Europe alone operates many satellites: scientific missions, the Copernicus Earth observation fleet, and meteorological satellites.
Click: Sentinel-2A, 2B and 2C are circled – the satellites from the previous slide. Their archive alone holds almost 50 petabytes, growing by about 5 petabytes every year.
-->

---
class: course-intro
section: act-2
sectionTitle: Act II · The Data
clicks: 3
---
# <span v-if="$clicks < 2">Imagine every pixel were a grain of rice</span><span v-else>A pile of rice 700 m wide and 350 m tall</span>

<div class="rice-anim" :class="[`rice-step-${$clicks}`]">
  <div class="rice-s2">
    <img class="rice-s2-img" src="./figures/act1/sentinel2-poppelsdorf/2025-06-19.png" alt="Sentinel-2 true-colour image of Bonn-Poppelsdorf, 19 June 2025, 160 × 160 pixels of 10 m" />
    <div class="rice-s2-caption">Sentinel-2 · Bonn-Poppelsdorf · 19 June 2025 · 160 × 160 pixels</div>
    <div class="rice-pick"></div>
    <svg class="rice-leader" viewBox="0 0 980 552"><line x1="363" y1="220" x2="597" y2="278" /></svg>
    <div class="rice-loupe">
      <img src="./figures/act1/sentinel2-poppelsdorf/2025-06-19.png" alt="" />
      <div class="rice-loupe-pixel"></div>
    </div>
    <div class="rice-loupe-label">1 pixel = 10 m × 10 m</div>
  </div>
  <div class="rice-aerial">
    <img src="./figures/act2/bonn-allee.webp" alt="Google Earth 3D view of Bonn-Südstadt with the Poppelsdorfer Allee" />
    <img class="rice-cone" src="./figures/act2/rice_pile_bonn_transparent.webp" alt="The same view with a semi-transparent cone of rice over the Poppelsdorfer Allee: about 700 m wide at the base and 350 m tall" />
  </div>
</div>

<div class="rice-pile-badge">
  <div class="rice-pile-equation">
    <img src="./figures/act2/rice-grain.webp" alt="A single grain of white rice" />
    <span class="rice-pile-eq">=</span>
    <div class="rice-pile-pixel" aria-label="One pixel"></div>
  </div>
  <div>One grain of rice = a single pixel</div>
</div>

<div v-if="$clicks < 2" class="intro-credit">Contains modified Copernicus Sentinel-2 data (ESA), 2025, L2A true-colour product via Element84 Earth Search. Rice grain: Yarzaryeni, Wikimedia Commons, CC0.</div>
<div v-else class="intro-credit rice-pile-credit">Background: Google Earth 3D view of Bonn (Poppelsdorfer Allee). Cone: synthetic rendering to scale. Rice grain: Yarzaryeni, Wikimedia Commons, CC0.</div>

<style>
.rice-anim { position: absolute; inset: 0; z-index: 0; }
/* step 0–1: Sentinel-2 chip; one pixel (98, 47) on the lawn of the Poppelsdorfer Allee */
.rice-s2 { position: absolute; inset: 0; transition: opacity .8s ease; }
.course-intro .rice-s2-img { position: absolute; left: 130px; top: 108px; width: 370px; height: 370px; max-width: none; image-rendering: pixelated; filter: brightness(1.6); border-radius: 4px; box-shadow: 0 4px 14px rgba(0,0,0,.25); }
.rice-s2-caption { position: absolute; left: 130px; top: 483px; width: 370px; text-align: center; font-size: .62rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
.rice-pick { position: absolute; left: 351px; top: 211px; width: 14px; height: 14px; border: 2px solid #fff; outline: 2px solid #d93025; border-radius: 2px; }
.rice-leader { position: absolute; inset: 0; width: 980px; height: 552px; pointer-events: none; overflow: visible; }
.rice-leader line { stroke: #d93025; stroke-width: 2.5; stroke-dasharray: 5 4; }
.rice-loupe { position: absolute; left: 595px; top: 205px; width: 190px; height: 190px; border-radius: 50%; overflow: hidden; border: 4px solid #d93025; box-shadow: 0 4px 14px rgba(0,0,0,.3); background: #000; }
.course-intro .rice-loupe img { position: absolute; left: -1776.5px; top: -807.5px; width: 3040px; height: 3040px; max-width: none; image-rendering: pixelated; filter: brightness(1.6); }
.rice-loupe-pixel { position: absolute; left: 85.5px; top: 85.5px; width: 19px; height: 19px; box-shadow: 0 0 0 3px #fff, 0 0 0 5px #d93025; }
.rice-loupe-label { position: absolute; left: 595px; top: 405px; width: 190px; text-align: center; font-size: .8rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
.rice-pick, .rice-leader, .rice-loupe, .rice-loupe-label { opacity: 0; transition: opacity .6s ease; }
.rice-step-1 .rice-pick, .rice-step-1 .rice-leader, .rice-step-1 .rice-loupe, .rice-step-1 .rice-loupe-label { opacity: 1; }
/* step 2: aerial view of the Allee; step 3: cone fades in */
.rice-aerial { position: absolute; inset: 0; overflow: hidden; opacity: 0; transition: opacity 1s ease; }
.course-intro .rice-aerial img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0%; max-width: none; }
.course-intro .rice-aerial .rice-cone { opacity: 0; transition: opacity 1.4s ease; }
.rice-step-2 .rice-aerial, .rice-step-3 .rice-aerial { opacity: 1; }
.rice-step-2 .rice-s2, .rice-step-3 .rice-s2 { opacity: 0; }
.course-intro .rice-step-3 .rice-cone { opacity: 1; }
.course-intro h1 { position: absolute; top: 22px; left: 34px; z-index: 3; max-width: 360px; margin: 0; padding: 10px 18px; border-radius: 8px; background: rgba(255,255,255,.9); font-size: 1.75rem; line-height: 1.15; box-shadow: 0 3px 10px rgba(0,0,0,.25); }
.rice-pile-badge { position: absolute; top: 22px; right: 34px; z-index: 3; padding: 10px 18px; border-radius: 8px; background: var(--bonn-blue, #00457c); color: #fff; font-size: 1.05rem; font-weight: 700; line-height: 1.25; text-align: center; box-shadow: 0 3px 10px rgba(0,0,0,.25); opacity: 0; transition: opacity .6s ease; }
.rice-step-1 ~ .rice-pile-badge, .rice-step-2 ~ .rice-pile-badge, .rice-step-3 ~ .rice-pile-badge { opacity: 1; }
.rice-pile-equation { display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 6px; }
.course-intro .rice-pile-equation img { width: 84px; height: 55px; object-fit: cover; border-radius: 6px; border: 2px solid #fff; }
.rice-pile-eq { font-size: 1.6rem; font-weight: 700; }
.rice-pile-pixel { width: 52px; height: 52px; border: 3px solid #fff; background: rgb(72, 99, 60); box-shadow: inset 0 0 0 1px rgba(0,0,0,.2); }
.rice-pile-credit { z-index: 3; color: #fff !important; text-shadow: 0 1px 3px rgba(0,0,0,.9); }
</style>

<!--
The whole Sentinel-2 archive as rice. Animation in four steps.

Start: a Sentinel-2 image of Poppelsdorf – the same 1.6 km square as in Act I: 160 × 160 pixels, each 10 m × 10 m. The straight green strip is the Poppelsdorfer Allee.
Click: we pick one pixel on the lawn of the Allee and zoom in. Imagine this one pixel were a single grain of rice.
Click: now take every pixel Sentinel-2 has ever recorded – and pile up the rice. Here is the Poppelsdorfer Allee from above, about 700 m from the station to the Schloss. The pile would be 700 m wide and 350 m tall.
Click: this is what it would look like – it covers the entire Allee, and it is taller than the Eiffel Tower.

Background numbers: one pixel = the full 13-band spectrum (13 bands × 2 bytes ≈ 26 bytes). 43 PB ÷ 26 B ≈ 1.7 × 10^15 grains; about 36,000 grains per litre → about 46 million m³. Piled as a cone with 45° slopes: about 353 m tall and 705 m across. With the current 49 PB the cone would be about 4% larger in each direction (about 370 m tall, 740 m wide). About 41 million tonnes of rice.

Rendering: drawn to scale over a Google Earth view, scale set by the length of the Poppelsdorfer Allee; viewing angle estimated (~55° from nadir), so the height is accurate to about ±15%. The pixel colour in the badge is the colour of the chosen Sentinel-2 pixel.
-->

---
class: course-intro
section: act-2
sectionTitle: Act II · The Data
---
# Finding the 🍚🍚🍚 in the pile ⛰️

<Sentinel2Picker />

<div class="intro-credit">Live: Copernicus Sentinel-2 L2A (ESA), true-colour product, cloud-optimised GeoTIFFs on AWS via Element84 Earth Search · Map: Esri World Imagery</div>

<!--
Live demo – needs internet. Click anywhere on the world map: the browser searches the Sentinel-2 archive for cloud-free images of that place (less than 2 % clouds) from a random year since 2017, picks one at random, and reads only the 500 × 500 pixels (5 × 5 km) around the click from the 10,980 × 10,980 pixel scene – one block of about 2 MB out of a 340 MB file. Typically 2–5 seconds. After a moment it slowly zooms in by itself to the central 100 × 100 pixels (1 × 1 km) – every square is one grain of rice from the previous slide: 10,000 grains, roughly three bowls of rice (the three bowls in the title). Click the image to zoom out and in again.

Suggested clicks: Bonn (zoom in on the map first), a desert, the Alps, the Nile delta, a place someone in the audience names.

Talking points: This mountain of data is not just stored somewhere. Our infrastructure lets us pick exactly the image we need – one place, one day – out of petabytes, in seconds, on a laptop. Finding the grain of rice in the pile is solved. Understanding the pile is not.
-->

---
class: course-intro
section: act-2
sectionTitle: Act II · The Data
---
# Open data infrastructure makes this possible

<div class="infra">
  <div class="infra-cards">
    <div class="infra-card"><span class="infra-flag">🇪🇺</span><div><strong>Copernicus</strong><small>EU Earth observation programme – free and open data for everyone since 2014; Copernicus Data Space Ecosystem</small></div></div>
    <div class="infra-card"><span class="infra-flag">🇵🇱</span><div><strong>CloudFerro</strong><small>Warsaw – runs the cloud infrastructure behind the Copernicus Data Space Ecosystem</small></div></div>
    <div class="infra-card"><span class="infra-flag">🇺🇸</span><div><strong>Amazon Web Services</strong><small>Registry of Open Data – the whole Sentinel-2 archive as cloud-optimised files: what the demo just read</small></div></div>
    <div class="infra-card"><span class="infra-flag">🇺🇸</span><div><strong>Google</strong><small>Earth Engine and Google Cloud public datasets – Sentinel-2 and Landsat, free for research and education</small></div></div>
  </div>
  <figure class="infra-shot">
    <img src="./figures/act2/source-cooperative-products.webp" alt="Screenshot of the Source Cooperative products page listing freely available geospatial datasets" />
    <figcaption><strong>Source Cooperative</strong> – a non-profit repository sharing geodata for free · source.coop</figcaption>
  </figure>
</div>

<div class="infra-message">Petabytes on server farms – <strong>free of charge</strong>, for anyone, in seconds.</div>

<div class="intro-credit">Screenshot: source.coop/products, 27 Nov 2026.</div>

<style>
.infra { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; align-items: start; margin-top: 4px; }
.infra-cards { display: grid; grid-template-columns: 1fr; gap: 10px; }
.infra-card { display: flex; gap: 12px; align-items: center; padding: 9px 14px; border-radius: 10px; background: #f3f6f9; border-left: 4px solid var(--bonn-blue, #00457c); }
.infra-flag { font-size: 1.7rem; line-height: 1; }
.infra-card strong { display: block; color: var(--bonn-blue, #00457c); font-size: .95rem; }
.infra-card small { display: block; font-size: .66rem; line-height: 1.3; color: var(--bonn-text, #333); }
.infra-shot { margin: 0; }
.course-intro .infra-shot img { display: block; width: 100%; border: 1px solid var(--bonn-rule, #d6dbe0); border-radius: 8px; box-shadow: 0 4px 14px rgba(0,0,0,.15); }
.infra-shot figcaption { margin-top: 6px; font-size: .66rem; text-align: center; color: var(--bonn-text, #333); }
.infra-shot figcaption strong { color: var(--bonn-blue, #00457c); }
.infra-message { margin-top: 14px; text-align: center; font-size: 1.15rem; color: var(--bonn-text, #222); }
.infra-message strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
Appreciation slide. What we just saw – any place on Earth, any day since 2017, in a few seconds – is not a law of nature. It works because public programmes and companies store petabytes on server farms and make them available free of charge:

- Copernicus (EU): the satellites and the free, full and open data policy (since 2014); the Copernicus Data Space Ecosystem is the official access point.
- CloudFerro (Poland): operates the cloud infrastructure of the Copernicus Data Space Ecosystem.
- Amazon Web Services (US): hosts the whole Sentinel-2 archive as cloud-optimised GeoTIFFs in its Registry of Open Data – the demo read directly from there, with the catalogue (Earth Search) run by Element 84.
- Google (US): Earth Engine and Google Cloud public datasets – Sentinel-2, Landsat and much more, free for research and education.
- Source Cooperative (screenshot): a non-profit data repository by Radiant Earth where anyone can share and download geodata for free – e.g. the Fields of The World dataset of agricultural fields.

Say: Open access is a deliberate choice. It makes research like ours possible – thank you to everyone who keeps these servers running.
-->

---
class: course-intro
section: act-2
sectionTitle: Act II · The Data
---
# Raw data is messy

<div class="denethor">
  <figure class="denethor-raw">
    <img src="./figures/act3/denethor-sample.webp" alt="Animation: daily satellite images of farmland and forest over one year, fields changing colour through the seasons" />
    <figcaption>Daily satellite images of farmland over one year</figcaption>
  </figure>
  <figure class="denethor-expert denethor-raw-chart">
    <img src="./figures/act2/breizhcrops-raw-6139251.svg" alt="Line chart: raw Sentinel-2 reflectances of all 13 spectral bands for one maize field in Brittany in 2017 – 49 observations, jagged lines with many spikes up to 0.87 caused by clouds" />
    <figcaption>What the satellite delivers: raw reflectances of one field in Brittany, 2017</figcaption>
  </figure>
</div>

<div class="intro-credit">Rußwurm, M., Pelletier, C., Zollner, M., Lefèvre, S., &amp; Körner, M. (2020). BreizhCrops: A time series dataset for crop type mapping. <em>ISPRS Archives</em>, XLIII-B2-2020, 1545–1551. <a href="https://isprs-archives.copernicus.org/articles/XLIII-B2-2020/1545/2020/">doi:10.5194/isprs-archives-XLIII-B2-2020-1545-2020</a> · Animation: DENETHOR (Kondmann et al., 2021)</div>

<style>
.denethor { display: flex; gap: 20px; align-items: center; margin: 14px -30px 0 -40px; }
.denethor figure { margin: 0; }
.denethor-raw { flex: 0 0 250px; }
.course-intro .denethor-raw img { display: block; width: 250px; height: 250px; border-radius: 8px; box-shadow: 0 4px 14px rgba(0,0,0,.2); }
.denethor-expert { flex: 1 1 auto; min-width: 0; }
.course-intro .denethor-raw-chart img { display: block; width: 100%; height: auto; }
.course-intro .denethor-expert img { display: block; width: 100%; height: auto; }
.denethor figcaption { margin-top: 6px; text-align: center; font-size: .7rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
</style>

<!--
Closes Act II (part 1 of 2). Yes – we can get any image of any place within seconds. But what can we do with it?

Left: one year of daily images of farmland (DENETHOR). Fields turn green, yellow, brown – thousands of fields, every day.
Right: what this looks like as numbers. One single field in Brittany (BreizhCrops dataset, field 6139251, silage maize, 2017): 49 Sentinel-2 observations, 13 spectral bands each, from blue light (443 nm, light lines) to short-wave infrared (2190 nm, dark lines). The spikes are mostly clouds: 33 of the 49 observations carry a cloud flag. This is the raw data – messy, noisy, hard to read.

Say: Yes, we can get a lot of data fast. But this is what it looks like – who can read this?
-->

---
class: course-intro
section: act-2
sectionTitle: Act II · The Data
---
# We need experts to visually interpret the data

<div class="denethor">
  <figure class="denethor-raw">
    <img src="./figures/act3/denethor-sample.webp" alt="Animation: daily satellite images of farmland and forest over one year, fields changing colour through the seasons" />
    <figcaption>Daily satellite images of farmland over one year</figcaption>
  </figure>
  <figure class="denethor-expert">
    <img src="./figures/act3/denethor-example.webp" alt="Vegetation index (NDVI) over the year for wheat and meadow fields, with image snippets from 21 May, 5 July, 30 July and 8 September 2018: wheat drops sharply in July at harvest, meadows drop and regrow after each mowing" />
    <figcaption>What an expert reads from it: wheat vs. meadows</figcaption>
  </figure>
</div>

<div class="intro-credit">Kondmann, L., Toker, A., Rußwurm, M., Camero, A., Peressuti, D., Milcinski, G., Mathieu, P.-P., Longépé, N., Davis, T., Marchisio, G., et al. (2021). DENETHOR: The DynamicEarthNET dataset for Harmonized, inter-Operable, analysis-Ready, daily crop monitoring from space. <em>NeurIPS Track on Datasets and Benchmarks</em>. Figures: <a href="https://github.com/lukaskondmann/DENETHOR">github.com/lukaskondmann/DENETHOR</a></div>

<style>
.denethor { display: flex; gap: 20px; align-items: center; margin: 14px -30px 0 -40px; }
.denethor figure { margin: 0; }
.denethor-raw { flex: 0 0 250px; }
.course-intro .denethor-raw img { display: block; width: 250px; height: 250px; border-radius: 8px; box-shadow: 0 4px 14px rgba(0,0,0,.2); }
.denethor-expert { flex: 1 1 auto; min-width: 0; }
.course-intro .denethor-raw-chart img { display: block; width: 100%; height: auto; }
.course-intro .denethor-expert img { display: block; width: 100%; height: auto; }
.denethor figcaption { margin-top: 6px; text-align: center; font-size: .7rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
</style>

<!--
Closes Act II (part 2 of 2). Raw data is messy – we need experts to understand it.

Example from our DENETHOR dataset (NeurIPS 2021): daily, cloud-free satellite images of farmland in northern Germany over two years, with crop labels for every field.

Left: one year of daily images. Fields turn green, yellow, brown – thousands of fields, every day. On its own, this is just colours changing: messy, hard to read.

Click: what an expert reads from it. For each field we compute a vegetation index (NDVI – how green and vital the plants are) and follow it through the year. Two crop types:
- Wheat (blue): greens up in spring, peaks in late May (day 140), then drops sharply – the grain ripens and turns yellow – and is harvested in July (lowest around day 200–210, the pale field in the 30 July snippet). After the harvest it slowly greens up again (stubble, weeds, catch crops).
- Meadows (orange): also peak in late May, but are mown: the curve drops in early July (5 July snippet, ~day 185), the grass regrows within weeks (back up by 30 July, day 210), and is mown again in late August (~day 240).
- The small map on the right shows where the two fields lie; the thin lines are other fields of the same crop.

Say: An expert can tell wheat from meadow, harvest from mowing, just by looking at these curves. But there are millions of fields on Earth, every day – no expert can look at all of them.
-->

---
layout: bonn-section
sectionColor: "#5f625f"
section: act-3
sectionTitle: Act III · The Flood
---
# <span class="act-label">Act III</span> The Flood

<p class="act-logline">More raw data than<br />we could ever look at.</p>

<div class="act-stage"><img src="./figures/acts/act3-stage.webp" alt="Watercolour stage scene for Act III – The Flood: a scholar in Elizabethan costume buried in sacks and piles of rice labelled maps, satellite observations, geospatial data and field surveys, while rice rains from a satellite" /></div>

<style>
.bonn-section-content > .act-stage { grid-column: 2; grid-row: 1 / 3; position: absolute; inset: 0; margin: 0; overflow: hidden; z-index: 0; }
.bonn-section-content > .act-stage img { display: block; width: 100%; height: 100%; max-height: none; margin: 0; object-fit: cover; object-position: 50% 42%; }
.bonn-section-content > .act-logline { grid-column: 1; grid-row: 2; align-self: end; margin: 0 28px 84px 72px; color: var(--bonn-section-text-color); opacity: .9; }
</style>

<!--
Act III: the climax. We have the data, but turning it into understanding is the hard part.

Back to the rice: every single grain is a pixel – and every 2–5 days the satellites add another layer to the pile. An expert can look at one field, one curve, a few hundred images. But nobody can look at 49 petabytes. We have far more raw data than we could ever process visually – we are buried in it, and it keeps raining down.

Say: We have more data than any human – or any army of experts – could ever look at.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# We have more data than we can ever analyze and visually understand

<div class="beyond">
  <div class="beyond-seen">
    <div class="beyond-head"><carbon-view /> What we can annotate</div>
    <img src="./figures/act1/sentinel2-poppelsdorf/2025-06-19.png" alt="True-colour Sentinel-2 image of Bonn-Poppelsdorf" />
    <p>Images that look like photos – what our eyes are trained for</p>
  </div>
  <div v-click class="beyond-hidden">
    <div class="beyond-head"><carbon-view-off /> What is hard for us to read</div>
    <div class="beyond-grid">
      <div><carbon-satellite-radar /><strong>Radar</strong><span>sees through clouds, at night</span></div>
      <div><carbon-layers /><strong>13 spectral bands</strong><span>colours beyond the visible</span></div>
      <div><carbon-chart-line-data /><strong>Time series</strong><span>every few days, for years</span></div>
      <div><carbon-mountain /><strong>Elevation</strong><span>terrain and height</span></div>
      <div><carbon-temperature /><strong>Weather &amp; climate</strong><span>rain, temperature, wind</span></div>
      <div><carbon-sprout /><strong>Field data</strong><span>soil, species, crops</span></div>
    </div>
  </div>
</div>

<div v-click class="beyond-message">Many patterns only appear <strong>across these modalities</strong> – beyond what any of us can perceive.<br />Geospatial foundation models can learn them.</div>

<style>
.beyond { display: grid; grid-template-columns: .8fr 1.5fr; gap: 26px; margin-top: 8px; align-items: start; }
.beyond-head { display: flex; align-items: center; gap: 8px; font-size: .9rem; font-weight: 700; color: var(--bonn-blue, #00457c); padding-bottom: 5px; margin-bottom: 10px; border-bottom: 2px solid var(--bonn-blue, #00457c); }
.beyond-head svg { font-size: 1.2rem; }
.course-intro .beyond-seen img { display: block; width: 100%; height: 205px; object-fit: cover; image-rendering: pixelated; filter: brightness(1.6); border-radius: 8px; }
.beyond-seen p { margin: 8px 0 0; font-size: .72rem; color: var(--bonn-text, #333); }
.beyond-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.beyond-grid > div { display: flex; flex-direction: column; align-items: flex-start; gap: 3px; padding: 12px; border-radius: 10px; background: #f3f6f9; }
.beyond-grid svg { font-size: 1.7rem; color: var(--bonn-blue, #00457c); margin-bottom: 4px; }
.beyond-grid strong { font-size: .8rem; color: var(--bonn-blue, #00457c); }
.beyond-grid span { font-size: .66rem; color: var(--bonn-text, #333); line-height: 1.3; }
.beyond-message { margin-top: 16px; text-align: center; font-size: 1.05rem; line-height: 1.45; color: var(--bonn-text, #222); }
.beyond-message strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
Opening of Act III – The Flood: we have more data than we can ever analyze and visually understand. Experts can only annotate what they can see – and much of the pile is hard for us to read.

Left: we are good at images that look like photos – that is what our eyes are trained for.
Click: but geodata is much more: radar that sees through clouds and at night, 13 spectral bands (and more) beyond visible colours, dense time series over years, elevation, weather and climate, field measurements. These are hard to interpret for us – even for experts.
Click: many patterns only become visible when you combine these modalities – they are hidden in any single one, and beyond what any one of us can perceive. There is a lot of potential in these patterns – and this is where geospatial foundation models come in: they merge the patterns from different modalities.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# Expert-led studies use only a slice of the pile

<div class="slice">
  <div class="slice-left">
    <div class="slice-experts">
      <div class="slice-card">
        <img class="slice-result" src="./figures/course-introduction/image10.png" alt="Map of blue ice in Antarctica" />
        <div class="slice-who"><img class="slice-face" src="./figures/course-introduction/image12.png" alt="Veronica Tollenaar" /><div><strong>Blue ice in Antarctica</strong><span>Veronica Tollenaar</span></div></div>
      </div>
      <div class="slice-card">
        <img class="slice-result" src="./figures/course-introduction/image16.png" alt="Drifting litter patches off Accra" />
        <div class="slice-who"><img class="slice-face" src="./figures/course-introduction/image17.png" alt="Gabrielė Tijūnaitytė" /><div><strong>Marine litter</strong><span>Gabrielė Tijūnaitytė</span></div></div>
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
        <img class="slice-result" src="./figures/act3/slice-trees.webp" alt="Map of tree species in a Dutch forest region" />
        <div class="slice-who"><img class="slice-face" src="./figures/course-introduction/image21.jpeg" alt="Takayuki Ishikawa" /><div><strong>Tree species</strong><span>Takayuki Ishikawa</span></div></div>
      </div>
    </div>
    <p class="slice-caption">One expert, one problem, one study at a time</p>
  </div>
  <div v-click class="slice-right">
    <p class="slice-claim">Remote sensing data is <strong>not fully used yet</strong></p>
    <div class="slice-hero"><span class="slice-num">13×</span><span>downloads per Sentinel-2 image on average …</span></div>
    <div class="slice-hero"><span class="slice-num">8&nbsp;%</span><span>… but only 8 % of downloads are images older than one year</span></div>
  </div>
</div>

<div class="intro-credit">Statistics: Copernicus Sentinel Data Access Annual Report 2022 (Serco for ESA, 2023): Archive Exploitation Ratio for Sentinel-2 (all hubs, since start of operations); age of downloaded Sentinel-2 data (Copernicus Open Access Hub, 2022).</div>

<style>
.slice { display: grid; grid-template-columns: 1.75fr 1fr; gap: 26px; margin: 2px -20px 0 -30px; align-items: center; }
.slice-experts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.slice-card { border-radius: 12px; background: #f3f6f9; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,.08); }
.course-intro .slice-result { display: block; width: 100%; height: 86px; object-fit: cover; }
.course-intro .slice-result-forest { object-position: 100% 100%; }
.slice-who { display: flex; align-items: center; gap: 8px; padding: 6px 9px 7px; }
.course-intro .slice-face { flex: 0 0 auto; width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.2); }
.slice-who strong { display: block; font-size: .7rem; line-height: 1.2; color: var(--bonn-blue, #00457c); }
.slice-who span { display: block; font-size: .58rem; color: var(--bonn-muted, #666); }
.slice-caption { margin: 10px 0 0; text-align: center; font-size: .95rem; color: var(--bonn-text, #333); }
.slice-right { padding: 22px 22px; border-radius: 14px; background: #f3f6f9; border-top: 4px solid var(--bonn-blue, #00457c); }
.slice-claim { margin: 0 0 16px; font-size: 1.25rem; line-height: 1.35; color: var(--bonn-text, #222); }
.slice-claim strong { color: var(--bonn-blue, #00457c); }
.slice-hero + .slice-hero { margin-top: 14px; }
.slice-hero { display: flex; align-items: center; gap: 14px; font-size: .82rem; line-height: 1.35; color: var(--bonn-text, #333); }
.slice-num { flex: 0 0 auto; min-width: 2.05em; white-space: nowrap; font-size: 2.6rem; font-weight: 700; line-height: 1; color: var(--bonn-blue, #00457c); font-variant-numeric: tabular-nums; }
</style>

<!--
Opening of Act III – The Flood: how we use the pile today. Each expert-led study takes only a small slice of it.

Left: six researchers and their results – blue ice (Veronica Tollenaar), marine litter (Gabrielė Tijūnaitytė), forest change (Thien-Anh Nguyen), river plastics among water hyacinths (Giel Hagenbeek), wildlife in camera-trap images (Valentin Gabeff), tree species in the Dutch Forest Inventory (Takayuki Ishikawa). The environmental studies we just saw are super important, and we can measure amazing things with Sentinel-2. But they are expert-driven: an expert reads into a particular problem, acquires the data for one region and period, annotates examples and shows an AI model what to classify in the raw data, and produces a result. With deep learning, too – the AI model needs this guidance. It is a long, work-intensive process, specific to one use case. Industry works much the same way.
Click – right: this is why we are not using the data to its full potential. ESA's own statistics (Copernicus Sentinel Data Access Annual Report 2022, the last one with these numbers):
- On average, each Sentinel-2 image was downloaded about 13 times since the start of operations ("Archive Exploitation Ratio" 1:13) …
- … but almost only when it is fresh: on the Copernicus Open Access Hub, 75 % of Sentinel-2 downloads in 2022 were of images at most 2 days old (on the hubs used by Copernicus services and partners: more than 85–90 %) …
- … and only 8 % were of images older than one year. (Partly because older images are moved offline after a while and must be requested – but that is exactly the point: the archive is treated as an archive.)
So: ten years of observations of every place on Earth stay largely untouched – each study takes a small, hand-labelled slice.

Background: newer CDSE reports (2023, 2024) no longer report the age of downloaded data; in 2024, about 20.7 PB were published (Sentinel-2: 84 %) and more than 200 PB delivered to users – including federated clouds.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# Teaching AI by example: supervised deep learning

<div class="sdl">
  <div class="sdl-col">
    <div class="sdl-step">1 · Many examples with labels</div>
    <div class="sdl-images">
      <figure><img src="./figures/act3/sdl-forest.webp" alt="Satellite image of forest" /><figcaption>forest</figcaption></figure>
      <figure><img src="./figures/act3/sdl-farmland.webp" alt="Satellite image of farmland" /><figcaption>farmland</figcaption></figure>
      <figure><img src="./figures/act3/sdl-airport.webp" alt="Satellite image of an airport" /><figcaption>airport</figcaption></figure>
    </div>
    <div class="sdl-ts">
      <svg viewBox="-4 -4 158 54" aria-label="Vegetation index of a maize field over one year"><path d="M41.5,17.9 L57.9,23.4 L62.1,29.7 L70.3,20.0 L80.5,12.7 L88.8,8.9 L97.0,23.3 L103.2,20.8 L105.2,25.6 L107.3,25.6 L113.4,22.8 L127.8,5.7 L129.9,5.1 L136.0,5.6 L140.1,6.2 L148.4,4.9" /></svg>
      <span class="sdl-tag">maize</span>
    </div>
    <div class="sdl-more">… and many thousands more</div>
  </div>

  <div v-click class="sdl-col sdl-model">
    <div class="sdl-step">2 · Train a deep neural network</div>
    <svg class="sdl-net" viewBox="0 0 170 190" aria-label="Diagram of a neural network with four layers"><g class="sdl-edges"><line x1="15" y1="56" x2="62" y2="30" /><line x1="15" y1="56" x2="62" y2="56" /><line x1="15" y1="56" x2="62" y2="82" /><line x1="15" y1="56" x2="62" y2="108" /><line x1="15" y1="56" x2="62" y2="134" /><line x1="15" y1="56" x2="62" y2="160" /><line x1="15" y1="82" x2="62" y2="30" /><line x1="15" y1="82" x2="62" y2="56" /><line x1="15" y1="82" x2="62" y2="82" /><line x1="15" y1="82" x2="62" y2="108" /><line x1="15" y1="82" x2="62" y2="134" /><line x1="15" y1="82" x2="62" y2="160" /><line x1="15" y1="108" x2="62" y2="30" /><line x1="15" y1="108" x2="62" y2="56" /><line x1="15" y1="108" x2="62" y2="82" /><line x1="15" y1="108" x2="62" y2="108" /><line x1="15" y1="108" x2="62" y2="134" /><line x1="15" y1="108" x2="62" y2="160" /><line x1="15" y1="134" x2="62" y2="30" /><line x1="15" y1="134" x2="62" y2="56" /><line x1="15" y1="134" x2="62" y2="82" /><line x1="15" y1="134" x2="62" y2="108" /><line x1="15" y1="134" x2="62" y2="134" /><line x1="15" y1="134" x2="62" y2="160" /><line x1="62" y1="30" x2="108" y2="30" /><line x1="62" y1="30" x2="108" y2="56" /><line x1="62" y1="30" x2="108" y2="82" /><line x1="62" y1="30" x2="108" y2="108" /><line x1="62" y1="30" x2="108" y2="134" /><line x1="62" y1="30" x2="108" y2="160" /><line x1="62" y1="56" x2="108" y2="30" /><line x1="62" y1="56" x2="108" y2="56" /><line x1="62" y1="56" x2="108" y2="82" /><line x1="62" y1="56" x2="108" y2="108" /><line x1="62" y1="56" x2="108" y2="134" /><line x1="62" y1="56" x2="108" y2="160" /><line x1="62" y1="82" x2="108" y2="30" /><line x1="62" y1="82" x2="108" y2="56" /><line x1="62" y1="82" x2="108" y2="82" /><line x1="62" y1="82" x2="108" y2="108" /><line x1="62" y1="82" x2="108" y2="134" /><line x1="62" y1="82" x2="108" y2="160" /><line x1="62" y1="108" x2="108" y2="30" /><line x1="62" y1="108" x2="108" y2="56" /><line x1="62" y1="108" x2="108" y2="82" /><line x1="62" y1="108" x2="108" y2="108" /><line x1="62" y1="108" x2="108" y2="134" /><line x1="62" y1="108" x2="108" y2="160" /><line x1="62" y1="134" x2="108" y2="30" /><line x1="62" y1="134" x2="108" y2="56" /><line x1="62" y1="134" x2="108" y2="82" /><line x1="62" y1="134" x2="108" y2="108" /><line x1="62" y1="134" x2="108" y2="134" /><line x1="62" y1="134" x2="108" y2="160" /><line x1="62" y1="160" x2="108" y2="30" /><line x1="62" y1="160" x2="108" y2="56" /><line x1="62" y1="160" x2="108" y2="82" /><line x1="62" y1="160" x2="108" y2="108" /><line x1="62" y1="160" x2="108" y2="134" /><line x1="62" y1="160" x2="108" y2="160" /><line x1="108" y1="30" x2="155" y2="69" /><line x1="108" y1="30" x2="155" y2="95" /><line x1="108" y1="30" x2="155" y2="121" /><line x1="108" y1="56" x2="155" y2="69" /><line x1="108" y1="56" x2="155" y2="95" /><line x1="108" y1="56" x2="155" y2="121" /><line x1="108" y1="82" x2="155" y2="69" /><line x1="108" y1="82" x2="155" y2="95" /><line x1="108" y1="82" x2="155" y2="121" /><line x1="108" y1="108" x2="155" y2="69" /><line x1="108" y1="108" x2="155" y2="95" /><line x1="108" y1="108" x2="155" y2="121" /><line x1="108" y1="134" x2="155" y2="69" /><line x1="108" y1="134" x2="155" y2="95" /><line x1="108" y1="134" x2="155" y2="121" /><line x1="108" y1="160" x2="155" y2="69" /><line x1="108" y1="160" x2="155" y2="95" /><line x1="108" y1="160" x2="155" y2="121" /></g><g class="sdl-nodes"><circle cx="15" cy="56" r="7" /><circle cx="15" cy="82" r="7" /><circle cx="15" cy="108" r="7" /><circle cx="15" cy="134" r="7" /><circle cx="62" cy="30" r="7" /><circle cx="62" cy="56" r="7" /><circle cx="62" cy="82" r="7" /><circle cx="62" cy="108" r="7" /><circle cx="62" cy="134" r="7" /><circle cx="62" cy="160" r="7" /><circle cx="108" cy="30" r="7" /><circle cx="108" cy="56" r="7" /><circle cx="108" cy="82" r="7" /><circle cx="108" cy="108" r="7" /><circle cx="108" cy="134" r="7" /><circle cx="108" cy="160" r="7" /><circle cx="155" cy="69" r="7" /><circle cx="155" cy="95" r="7" /><circle cx="155" cy="121" r="7" /></g></svg>
    <div class="sdl-note">it learns which patterns<br />belong to which category</div>
  </div>

  <div v-click class="sdl-col">
    <div class="sdl-step">3 · Classify new data</div>
    <div class="sdl-ts">
      <svg viewBox="-4 -4 158 54" aria-label="Vegetation index of a new, unlabelled field over one year"><path d="M0.0,40.3 L2.1,39.8 L4.3,41.3 L6.4,39.7 L8.6,40.9 L10.7,39.6 L12.9,41.4 L15.0,42.0 L17.1,40.6 L19.3,41.9 L21.4,40.8 L23.6,34.2 L25.7,37.9 L27.9,39.4 L30.0,39.8 L32.1,25.9 L34.3,36.5 L36.4,39.4 L38.6,40.4 L40.7,28.8 L42.9,39.6 L45.0,35.3 L47.1,40.9 L49.3,33.3 L51.4,35.8 L53.6,34.3 L55.7,32.3 L57.9,30.6 L60.0,29.1 L62.1,28.7 L64.3,28.4 L66.4,22.8 L68.6,41.0 L70.7,40.1 L72.9,19.1 L75.0,36.0 L77.1,36.6 L79.3,40.8 L81.4,41.2 L83.6,24.0 L85.7,37.7 L87.9,27.2 L90.0,27.9 L92.1,36.7 L94.3,30.3 L96.4,37.7 L98.6,39.1 L100.7,30.1 L102.9,31.8 L105.0,30.0 L107.1,30.8 L109.3,32.2 L111.4,38.1 L113.6,32.3 L115.7,34.8 L117.9,32.7 L120.0,32.1 L122.1,40.6 L124.3,33.5 L126.4,37.4 L128.6,40.5 L130.7,31.8 L132.9,42.0 L135.0,40.7 L137.1,41.0 L139.3,40.4 L141.4,40.3 L143.6,40.6 L145.7,41.0 L147.9,37.3" /></svg>
      <span class="sdl-tag sdl-tag-unknown">?</span>
    </div>
    <div class="sdl-bars">
      <div><span>winter barley</span><i style="width: 97.8%" /><b>98 %</b></div>
      <div><span>clover</span><i style="width: 0.9%" /><b>1 %</b></div>
      <div><span>maize</span><i style="width: 0.6%" /><b>1 %</b></div>
      <div><span>meadow</span><i style="width: 0.4%" /><b>0 %</b></div>
    </div>
  </div>
</div>

<div class="intro-credit">Images: DENETHOR (Kondmann et al., 2021) · Time series and predictions: BreizhCrops (Rußwurm et al., 2020), fields in Brittany, vegetation index (NDVI) from Sentinel-2</div>

<style>
.sdl { display: grid; grid-template-columns: 1.25fr .95fr 1fr; gap: 22px; margin-top: 10px; align-items: stretch; }
.sdl-col { position: relative; padding: 12px 14px 14px; border-radius: 12px; background: #f3f6f9; }
.sdl-col + .sdl-col::before { content: "→"; position: absolute; left: -19px; top: 46%; color: var(--bonn-blue, #00457c); font-size: 1.1rem; font-weight: 700; }
.sdl-step { font-weight: 700; color: var(--bonn-blue, #00457c); font-size: .85rem; margin-bottom: 10px; }
.sdl-images { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.sdl-images figure { margin: 0; }
.course-intro .sdl-images img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 6px; }
.sdl-images figcaption, .sdl-tag { display: inline-block; margin-top: 4px; padding: 1px 8px; border-radius: 10px; background: var(--bonn-blue, #00457c); color: #fff; font-size: .62rem; font-weight: 700; }
.sdl-images figcaption { display: block; text-align: center; }
.sdl-ts { display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 6px 8px; border-radius: 8px; background: #fff; }
.sdl-ts svg { flex: 1; height: 54px; }
.sdl-ts path { fill: none; stroke: #2a78d6; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.sdl-tag-unknown { background: #d93025; font-size: .8rem; padding: 1px 10px; }
.sdl-more { margin-top: 10px; font-size: .65rem; color: var(--bonn-muted, #666); text-align: center; }
.sdl-model { text-align: center; }
.sdl-net { width: 100%; height: 165px; margin: 2px 0 6px; }
.sdl-edges line { stroke: #9bb3c9; stroke-width: .8; }
.sdl-nodes circle { fill: var(--bonn-blue, #00457c); stroke: #fff; stroke-width: 2; }
.sdl-note { font-size: .7rem; color: var(--bonn-text, #333); }
.sdl-bars { margin-top: 14px; display: grid; gap: 7px; }
.sdl-bars div { display: grid; grid-template-columns: 82px 1fr 34px; align-items: center; gap: 6px; font-size: .64rem; }
.sdl-bars i { display: block; height: 10px; min-width: 2px; border-radius: 0 4px 4px 0; background: #2a78d6; }
.sdl-bars div:first-child span, .sdl-bars div:first-child b { font-weight: 700; color: var(--bonn-blue, #00457c); }
.sdl-bars b { font-weight: 500; text-align: right; }
</style>

<!--
First slide of Act III: the tool that helps – supervised deep learning.

1. We collect many examples where we already know the answer: satellite images labelled "forest", "farmland", "airport" – or time series of fields labelled with the crop that grew there (here: the vegetation index of a maize field in Brittany over one year).
Click 2. We show these examples to a deep neural network. It adjusts millions of internal parameters until it gives the right label for the examples – it learns which patterns belong to which category.
Click 3. Then we give it data it has never seen: a new field (the "?"). The model answers: winter barley, with 98 % confidence – correct. And it does this in milliseconds, for millions of fields.

The new field: BreizhCrops time series (normalised Sentinel-2 bands, vegetation index shown); the bars are the probabilities of a model trained on BreizhCrops (the model was already sure at 63 % of the season).

Say: Instead of experts looking at every field, we teach a model with examples – and then it can look at all of them.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# AI models learn patterns from many examples

<div class="selfatt">
  <div class="selfatt-col">
    <div class="selfatt-head">Computer vision · SAM 2</div>
    <img class="selfatt-video" src="./figures/act3/sam2-tracking.webp" alt="Animation: in a video of a person juggling a football, a click selects the ball and then the person; SAM 2 outlines both and keeps the outlines on them in every frame as they move." />
    <div class="selfatt-label">One click selects the ball or the person – SAM 2 then follows them through every frame of the video. It learned this from a huge number of examples.</div>
  </div>
  <div v-click class="selfatt-col">
    <div class="selfatt-head">Satellite time series · ignore clouds, identify crop types</div>
    <div class="selfatt-crop">
      <img class="selfatt-fields" src="./figures/act3/denethor-sample.webp" alt="Animation: daily satellite images of farmland over one year, fields changing colour through the seasons" />
      <div class="selfatt-label">Daily images of cropland: every field becomes a time series – with clouds in between</div>
    </div>
    <img src="./figures/act3/self-attention-clouds.webp" alt="Animation: a raw Sentinel-2 time series with 13 bands and many cloud peaks; below it, attention lines from three attention heads connect each time step to a few selected observations – mostly cloud-free ones in the valleys of the curves, while the cloudy peaks are skipped." />
    <div class="selfatt-label">↑ Self-attention picks the cloud-free observations and skips the cloudy peaks</div>
  </div>
</div>

<div class="intro-credit">Ravi, N., et al. (2025). SAM 2: Segment Anything in Images and Videos. <em>ICLR 2025</em>. · Rußwurm, M., &amp; Körner, M. (2020). Self-attention for raw optical satellite time series classification. <em>ISPRS Journal of Photogrammetry and Remote Sensing</em>, 169, 421–435. <a href="https://doi.org/10.1016/j.isprsjprs.2020.06.006">doi:10.1016/j.isprsjprs.2020.06.006</a> · Animation: DENETHOR (Kondmann et al., 2021)</div>

<style>
.selfatt { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; margin: 12px -24px 0 -30px; align-items: start; }
.selfatt-head { font-size: .85rem; font-weight: 700; color: var(--bonn-blue, #00457c); padding-bottom: 4px; margin-bottom: 8px; border-bottom: 2px solid var(--bonn-blue, #00457c); }
.course-intro .selfatt img { display: block; width: 100%; height: auto; }
.course-intro .selfatt .selfatt-video { display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 8px; }
.course-intro .selfatt .selfatt-col > img { width: auto; max-width: 100%; height: 118px; margin: 0 auto; }
.course-intro .selfatt .selfatt-col > img.selfatt-video { width: 100%; height: auto; }
.selfatt-crop { display: flex; gap: 12px; align-items: center; margin-bottom: 6px; }
.course-intro .selfatt img.selfatt-fields { flex: 0 0 120px; width: 120px; height: 120px; border-radius: 6px; }
.selfatt-label { font-size: .64rem; font-weight: 700; color: var(--bonn-text, #333); margin: 4px 0; line-height: 1.3; }
</style>

<!--
Title changed from "Deep learning models learn to ignore clouds"; left example changed from SAM 2 to DINOv3 and back to SAM 2 (28 Nov 2026; the DINOv3 demo video is still in figures/act3/dinov3-demo.mp4).

Left (start here): AI models learn patterns from a very large number of examples. SAM 2 (Meta, 2024): one click on the ball, one click on the person – and the model outlines both (instance segmentation) and follows them frame by frame through the video, even when the ball moves fast or is partly hidden. It learned this from millions of annotated examples.

Click – right: the same principle on satellite data. Daily images of cropland – every field becomes a time series. Below: the raw Sentinel-2 time series of one field – all 13 bands over one year, cloudy observations included (the peaks).
The self-attention mechanism of the model: each line shows which observations the model pays attention to; the animation cycles through three attention heads. The model focuses on a few informative, cloud-free observations in the "valleys" of the curves – and largely skips the cloudy peaks. Nobody told it what a cloud is; it learned this from the labelled examples alone – and from these observations it identifies the crop type of the field.

Say: We did not teach the model what clouds are – it learned by itself that they do not help to recognise a crop.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# Experts teach – models replicate

<div class="teach">
  <div class="teach-step"><carbon-view class="teach-icon" /><strong>1 · An expert learns</strong><p>how a process looks in geospatial data – blue ice, floating litter, a growing forest</p></div>
  <div class="teach-arrow" aria-hidden="true">→</div>
  <div v-click class="teach-step"><carbon-pen class="teach-icon" /><strong>2 · The expert annotates</strong><p>examples by hand – outlines what they see in the images</p></div>
  <div v-click class="teach-arrow" aria-hidden="true">→</div>
  <div v-click="2" class="teach-step"><carbon-machine-learning-model class="teach-icon" /><strong>3 · A neural network learns</strong><p>to replicate the expert's annotations</p></div>
  <div v-click="3" class="teach-arrow" aria-hidden="true">→</div>
  <div v-click="3" class="teach-step"><carbon-earth class="teach-icon" /><strong>4 · … and applies it everywhere</strong><p>across whole continents and decades of images</p></div>
</div>

<div v-click="4" class="teach-limit">Powerful – but the model only replicates <strong>what experts have shown it</strong>.</div>

<style>
.teach { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr; gap: 10px; align-items: stretch; margin-top: 26px; }
.teach-step { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 18px 12px; border-radius: 12px; background: #f3f6f9; }
.teach-icon { font-size: 2.6rem; color: var(--bonn-blue, #00457c); margin-bottom: 10px; }
.teach-step strong { font-size: .88rem; color: var(--bonn-blue, #00457c); }
.teach-step p { margin: 8px 0 0; font-size: .74rem; line-height: 1.4; color: var(--bonn-text, #333); }
.teach-arrow { align-self: center; font-size: 1.5rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
.teach-limit { margin-top: 34px; text-align: center; font-size: 1.2rem; color: var(--bonn-text, #222); }
.teach-limit strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
Introduces the application examples that follow – they all share this recipe.

1. A domain expert – a glaciologist, an oceanographer, a forest scientist – learns over years how a process looks in geospatial data: what blue ice looks like from space, how floating litter appears in Sentinel-2, how a forest edge shows up in an old aerial photo.
Click 2. The expert annotates examples: draws outlines, labels images.
Click 3. We train a neural network to replicate exactly these annotations.
Click 4. The model applies what it learned everywhere – to whole continents and to decades of images, which no expert could ever look at.
Click: The limitation: the model can only replicate what experts have shown it – one model per task, one expert per process.

Now: three examples from our work.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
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
section: act-3
sectionTitle: Act III · The Flood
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
section: act-3
sectionTitle: Act III · The Flood
---
# Detecting litter in open waters: the Marine Debris Explorer

<iframe class="litter-app" src="https://marcrusswurm.users.earthengine.app/view/marinedebrisexplorer" title="Marine Debris Explorer – Google Earth Engine app" loading="lazy" allow="fullscreen"></iframe>

<div class="intro-credit">Rußwurm, M., Venkatesa, S. J., &amp; Tuia, D. (2023). Large-scale detection of marine debris in coastal areas with Sentinel-2. <em>iScience</em>, 26(12). <a href="https://go.epfl.ch/marinedebrisdetector">Marine debris detector</a> · Live app: marcrusswurm.users.earthengine.app/view/marinedebrisexplorer</div>

<style>
.course-intro h1 { position: absolute; top: 12px; left: 56px; margin: 0; font-size: 1.3rem; }
/* the slide is 980 × 552 and gets scaled up to the screen; give the app a desktop-sized viewport (≈1700 px wide) and scale it down, so it looks like a normal browser window */
.litter-app { position: absolute; left: 20px; top: 50px; width: calc((980px - 40px) / .55); height: calc((552px - 50px - 30px) / .55); transform: scale(.55); transform-origin: 0 0; border: 0; border-radius: 14px; box-shadow: 0 3px 12px rgba(0,0,0,.2); background: #eef1f3; z-index: 2; }
</style>

<!--
Live demo – needs internet. The Marine Debris Explorer (Google Earth Engine app): our detector applied to Sentinel-2 scenes along coastlines worldwide. Zoom in on a coast to see where the model finds floating debris.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# Forest change in the Swiss Alps

<div class="forest-stage">
  <figure class="forest-fig" :class="{ 'is-hidden': $clicks >= 1 }">
    <figcaption><strong>Forest gain:</strong> the tree line moves upwards, 1946–2020</figcaption>
    <img src="./figures/act3/forest-gain-tce.webp" alt="Aerial images of an alpine slope in 1946, 1971, 1986, 2005 and 2020, and below them the model's forest prediction in yellow: the forest grows steadily uphill and fills most of the slope by 2020" />
  </figure>
  <figure v-click class="forest-fig forest-fig-2">
    <figcaption><strong>Forest loss:</strong> a forest disappears, 1992–2010</figcaption>
    <img src="./figures/act3/forest-loss-convgru.webp" alt="Aerial images of a forested slope in 1992, 1998, 2004, 2007 and 2010, and below them the model's forest prediction in yellow: a large forest in 1992 and 1998 is mostly gone by 2004, with only patches remaining" />
  </figure>
</div>

<div class="intro-person forest-person"><img src="./figures/act3/thien-anh-nguyen.jpeg" alt="Thien-Anh Nguyen" /><span><strong>Thien-Anh Nguyen</strong> · EPFL<br />2,660 places · 75 years of aerial photos</span></div>

<div class="intro-credit">Nguyen, T.-A., Rußwurm, M., Lenczner, G., &amp; Tuia, D. (2024). Multi-temporal forest monitoring in the Swiss Alps with knowledge-guided deep learning. <em>Remote Sensing of Environment</em>, 305, 114109.</div>

<style>
.forest-stage { position: relative; height: 330px; margin-top: 4px; }
.forest-fig { position: absolute; inset: 0; margin: 0; display: flex; flex-direction: column; align-items: center; transition: opacity .5s ease; background: var(--bonn-bg, #fff); }
.forest-fig.is-hidden { opacity: 0; }
.forest-fig figcaption { align-self: flex-start; margin: 0 0 6px 20px; font-size: .85rem; color: var(--bonn-text, #333); }
.forest-fig figcaption strong { color: var(--bonn-blue, #00457c); }
.course-intro .forest-fig img { display: block; max-width: 100%; max-height: 300px; width: auto; height: auto; }
.forest-person { position: absolute; top: 128px; right: 44px; z-index: 3; margin: 0; line-height: 1.35; }
.forest-person strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
Work by Thien-Anh Nguyen (EPFL): 75 years of historic aerial photos of the Swiss Alps, from black-and-white 1946 to colour 2020 – 2,660 tiles of 1 km × 1 km, each photographed 12–20 times. A deep learning model maps the forest (yellow) in every photo – consistently over time, even though the old photos look very different from the new ones.

First example: forest gain. On this slope the forest steadily climbs uphill – the tree line advances upwards with a warming climate (and with less grazing on alpine pastures).
Click: forest loss. Here a large forest stands in 1992 and 1998 – and by 2004 most of it is gone; only patches remain or regrow.

Say: No expert could compare 2,660 places through 75 years by eye – the model can.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# Remote sensing foundation models

<p class="fm-sub">Merging data from many different satellite and geospatial sensors into one model</p>

<img class="fm-fig" src="./figures/act3/dofa-foundation-model.webp" alt="Diagram of the DOFA foundation model: data from different sensors – high-resolution aerial images (NAIP), multispectral satellite images (RGB-NIR, Sentinel-2), hyperspectral images (EnMAP) and radar images (Sentinel-1) – flow into one unified multimodal Earth foundation model, which is then used for downstream tasks such as soil parameters, wildfire, flood mapping, land cover and forest monitoring" />

<div class="intro-credit">Xiong, Z., Wang, Y., Zhang, F., Stewart, A. J., Hanna, J., Borth, D., Papoutsis, I., Le Saux, B., Camps-Valls, G., &amp; Zhu, X. X. (2024). Neural plasticity-inspired multimodal foundation model for Earth observation (DOFA). arXiv:2403.15356. Figure via the Esri ArcGIS Blog.</div>

<style>
.fm-sub { margin: 0 0 6px; font-size: .95rem; color: var(--bonn-text, #333); }
.course-intro .fm-fig { display: block; width: auto; max-width: 100%; height: 305px; margin: 0 auto; }
</style>

<!--
The next step beyond specialised, expert-annotated models: foundation models for remote sensing. Instead of one model per task and per satellite, one large model is trained on data from many different sensors – aerial photos, multispectral satellites like Sentinel-2, hyperspectral (EnMAP) and radar (Sentinel-1) – and can then be adapted to many tasks: soil, wildfire, floods, land cover, forest monitoring.

Example: DOFA ("Dynamic One-For-All"), which adapts itself to whichever sensor it is given.

Say: These models are a big step – they merge all the different sensors. But they still mostly learn from images alone.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# There is no ChatGPT for our planet – yet.

<div class="parallel">
  <div class="parallel-row">
    <div class="parallel-who"><carbon-chat /> The internet</div>
    <div class="parallel-cell"><carbon-data-base class="parallel-icon" /><span><strong>15+ years</strong> of text and images piled up online</span></div>
    <div class="parallel-arrow" aria-hidden="true"></div>
    <div class="parallel-cell parallel-model"><carbon-machine-learning-model class="parallel-icon" /><span><strong>Large AI models</strong> – ChatGPT, Claude – learned from all of it, without hand-made labels</span></div>
  </div>
  <div v-click class="parallel-row">
    <div class="parallel-who"><carbon-earth /> Our planet</div>
    <div class="parallel-cell"><carbon-satellite class="parallel-icon" /><span><strong>10+ years</strong> of satellite images – a pile taller than the Eiffel Tower</span></div>
    <div class="parallel-arrow" aria-hidden="true"></div>
    <div class="parallel-cell parallel-model parallel-missing"><carbon-help class="parallel-icon" /><span>A model that learns from <strong>the whole pile</strong> – does not exist yet</span></div>
  </div>
</div>

<div v-click class="parallel-message">How could such a model learn – without an expert labelling every image?</div>

<style>
.parallel { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-top: 14px; }
.parallel-row { display: flex; flex-direction: column; align-items: stretch; gap: 0; }
.parallel-who { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; font-size: 1rem; color: var(--bonn-blue, #00457c); margin-bottom: 10px; }
.parallel-who svg { font-size: 1.5rem; flex: 0 0 auto; }
.parallel-cell { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border-radius: 12px; background: #f3f6f9; font-size: .85rem; line-height: 1.4; color: var(--bonn-text, #333); min-height: 74px; }
.parallel-cell strong { color: var(--bonn-blue, #00457c); }
.parallel-icon { flex: 0 0 auto; font-size: 2.2rem; color: var(--bonn-blue, #00457c); }
.parallel-model { border: 2px solid var(--bonn-blue, #00457c); background: #fff; min-height: 104px; }
.parallel-missing { border-style: dashed; }
.parallel-arrow { align-self: center; width: 0; height: 34px; margin: 6px 0 12px; border-left: 4px solid var(--bonn-yellow, #fcba00); position: relative; }
.parallel-arrow::after { content: ""; position: absolute; left: -12px; bottom: -14px; border: 10px solid transparent; border-top: 16px solid var(--bonn-yellow, #fcba00); }
.parallel-message { margin-top: 26px; text-align: center; font-size: 1.15rem; color: var(--bonn-text, #222); }
</style>

<!--
Turning point of the play – the parallel to the internet.

For 15 years and more, we humans piled up text and images on the internet – and for a long time, most of it was just lying there, used by search engines, not "understood". Then large AI models like ChatGPT and Claude learned from all of it – without anyone labelling the data by hand. That is what made them so powerful.
Click: Our planet has the same kind of pile: more than ten years of satellite images of every place on Earth – the pile of rice taller than the Eiffel Tower. But we use it piece by piece, study by study, with expert labels. A model that learns from the whole pile – a ChatGPT for our planet – does not exist yet. Technologically, it should be possible.
Click: The question is: how could such a model learn, without an expert labelling every image? That is Act IV – and the answer comes from a game.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# Two things we need to change in AI for geodata

<div class="change">
  <div class="change-card">
    <div class="change-num">1</div>
    <div class="change-visual"><img class="change-minecraft" src="./figures/act3/minecraft-earth.webp" alt="The Earth built from cubes, like a Minecraft world" /></div>
    <p>We store the Earth in <strong>blocks</strong> – images and time series, as in a <strong>Minecraft</strong> world</p>
  </div>
  <div v-click class="change-card">
    <div class="change-num">2</div>
    <div class="change-visual change-geo">
      <div class="change-earth"><img src="./figures/act3/earth-globe.webp" alt="The real Earth seen from space" /><carbon-location-filled class="change-pin" /></div>
      <img class="change-logo" src="./figures/act3/geoguessr-wordmark.webp" alt="GeoGuessr logo" />
    </div>
    <p>We don't use <strong>geospatial training objectives</strong> – we should play more <strong>GeoGuessr</strong></p>
  </div>
</div>

<div class="intro-credit">Image left: Stable Diffusion Online, CC0 1.0 · Earth and GeoGuessr logo: Wikimedia Commons</div>

<style>
.change { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; margin-top: 18px; }
.change-card { position: relative; display: flex; flex-direction: column; align-items: center; padding: 26px 22px 20px; border-radius: 14px; background: #f3f6f9; border-top: 4px solid var(--bonn-blue, #00457c); }
.change-num { position: absolute; top: -18px; left: 20px; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: var(--bonn-blue, #00457c); color: #fff; font-weight: 700; font-size: 1.1rem; }
.change-visual { height: 215px; display: flex; align-items: center; justify-content: center; gap: 14px; }
.course-intro .change-minecraft { width: 200px; height: 200px; object-fit: cover; border-radius: 14px; box-shadow: 0 4px 14px rgba(0,0,0,.2); }
.change-geo { flex-direction: column; gap: 10px; }
.change-earth { position: relative; width: 150px; height: 150px; }
.course-intro .change-earth img { width: 150px; height: 150px; border-radius: 50%; }
.change-pin { position: absolute; left: 42%; top: 30%; transform: translate(-50%, -100%); font-size: 3rem; color: #d93025; filter: drop-shadow(0 3px 3px rgba(0,0,0,.45)); }
.course-intro .change-logo { width: 240px; height: auto; }
.change-card p { margin: 14px 0 0; text-align: center; font-size: 1.05rem; line-height: 1.45; color: var(--bonn-text, #222); }
.change-card p strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
Hot take: two things we need to change to improve AI for geodata. (From the Open Earth Monitor Global Workshop 2026 talk.)

1. We store and treat the Earth in blocks – as images and time series, like a Minecraft world. But geodata is highly heterogeneous: vector data like building footprints, raster data in many resolutions, complex numbers from radar, linear tracks of point measurements from lidar. Current foundation models need many different encoders, one for each modality – this creates complexity and effectively limits them to the few most accessible data sources. The real Earth is continuous, not made of blocks.
Click: 2. We don't use geospatial training objectives. Today's foundation models mostly learn by masking out parts of an image and filling them in – and that teaches them simple, low-level concepts: if I cover part of this image, you will guess very accurately that underneath are the same kind of roofs and streets as in the neighbourhood. We need training objectives that make a model really understand places – and here a game comes in: we should play more GeoGuessr. That is Act IV.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
---
# My take: Why Geospatial Foundation Models fail

<div class="objective">
  <div class="objective-col">
    <div class="objective-head">Today's foundation models ask:<br /><strong>What is under this mask?</strong></div>
    <div class="objective-img">
      <img src="./figures/act3/city-aerial.webp" alt="Aerial image of a European city centre with a yellow square masking part of it" />
      <div class="objective-mask">?</div>
    </div>
    <div class="objective-chips"><span>“regular city blocks”</span><span>“gabled roofs”</span><span>“dense housing”</span></div>
    <p class="objective-note">Masked auto-encoding – borrowed from language and computer vision</p>
  </div>
  <div v-click class="objective-col">
    <div class="objective-head">We should ask:<br /><strong>What makes this place unique?</strong></div>
    <div class="objective-img">
      <img src="./figures/act3/city-aerial.webp" alt="The same aerial image with a dotted yellow line tracing the zigzag outline of the old star fortress around the city centre" />
      <svg class="objective-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="83.6,100 73.5,84.6 52.8,79.6 45.7,64.4 24.6,54.4 37.1,34.5 37.2,28.1 37.2,21.7 37.3,15.3 51.1,7.1 54.5,2.1" /></svg>
    </div>
    <div class="objective-chips"><span>“European city layout”</span><span>“star fortress”</span><span>“&gt; 300 years old”</span></div>
  </div>
</div>

<style>
.objective { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin: 4px -20px 0; }
.objective-col { display: flex; flex-direction: column; align-items: center; }
.objective-head { text-align: center; font-size: .9rem; line-height: 1.35; color: var(--bonn-text, #333); margin-bottom: 8px; }
.objective-head strong { font-size: 1.15rem; color: var(--bonn-blue, #00457c); }
.objective-img { position: relative; width: 255px; height: 249px; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,.2); }
.course-intro .objective-img img { display: block; width: 100%; height: 100%; }
.objective-mask { position: absolute; left: 32.5%; top: 32.3%; width: 36.8%; height: 37.7%; background: #eab90c; display: flex; align-items: center; justify-content: center; font-size: 2.6rem; font-weight: 700; color: #fff; }
.objective-outline { position: absolute; inset: 0; width: 100%; height: 100%; }
.objective-outline polyline { fill: none; stroke: #eab90c; stroke-width: 6; stroke-dasharray: .1 11; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.objective-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 10px; }
.objective-chips span { white-space: nowrap; padding: 3px 8px; border-radius: 12px; background: #f3f6f9; font-size: .68rem; color: var(--bonn-text, #333); }
.objective-note { margin: 6px 0 0; font-size: .62rem; color: var(--bonn-muted, #666); }
</style>

<!--
My take on why geospatial foundation models fail: we don't use geospatial training objectives.

Left: most foundation models today learn by masked auto-encoding – an idea borrowed from language models and computer vision. You hide part of an image and ask the model: what is under this mask? But look at this city: you can guess very accurately what is under the mask – regular city blocks, gabled roofs, dense housing – just the same as in the neighbourhood. The model learns simple, low-level concepts.
Click – right: we should ask a different question: what makes this place unique? Here: a European city layout, the zigzag outline of an old star fortress (the dotted line), more than 300 years old. That is the kind of knowledge that makes a place a place – and that we need a model to learn. We need a new way of thinking, from first principles. And this is where GeoGuessr comes in – Act IV.
-->

---
layout: bonn-section
sectionColor: "#ff7900"
section: act-4
sectionTitle: Act IV · The Game
---
# <span class="act-label">Act IV</span> The Game

<p class="act-logline">What a game can teach<br />a machine about the world.</p>

<div class="act-stage"><img src="./figures/acts/act4-stage.webp" alt="Watercolour stage scene for Act IV – The Game: a jester with a telescope looks at photos of places and a map with a location pin, like a game of GeoGuessr" /></div>

<style>
.bonn-section-content > .act-stage { grid-column: 2; grid-row: 1 / 3; position: absolute; inset: 0; margin: 0; overflow: hidden; z-index: 0; }
.bonn-section-content > .act-stage img { display: block; width: 100%; height: 100%; max-height: none; margin: 0; object-fit: cover; object-position: 50% 42%; }
.bonn-section-content > .act-logline { grid-column: 1; grid-row: 2; align-self: end; margin: 0 28px 84px 72px; color: var(--bonn-section-text-color); opacity: .9; }
</style>

<!--
Act IV: the solution comes from an unexpected place – a game.
-->

---
class: course-intro
section: act-4
sectionTitle: Act IV · The Game
---
# We can learn an amazing mental map of our environment

<div class="rb">
<div class="act4-video rb-video">
  <video src="./figures/rainbolt.mp4" poster="./figures/rainbolt-poster.jpg" playsinline preload="auto" aria-label="YouTube short: Trevor Rainbolt plays GeoGuessr and recognises the island from the rocks in a single image"
    @click="e => { const v = e.currentTarget; if (v.paused) v.play(); else v.pause(); }"
    @play="e => e.currentTarget.parentElement.classList.add('is-playing')"
    @pause="e => e.currentTarget.parentElement.classList.remove('is-playing')"
    @ended="e => e.currentTarget.parentElement.classList.remove('is-playing')"></video>
  <!-- hides the burned-in caption of the original short -->
  <div class="act4-video-mask" aria-hidden="true"></div>
  <button class="act4-play" type="button" aria-label="Play video" @click="e => { const v = e.currentTarget.parentElement.querySelector('video'); v.muted = false; v.currentTime = v.ended ? 0 : v.currentTime; v.play(); }"><carbon-play-filled-alt /> Play</button>
</div>
  <div class="rb-text">
    <img class="rb-gg" src="./figures/geoguessr-logo.png" alt="GeoGuessR" />
    <p class="rb-explain"><strong>GeoGuessR:</strong> you see a single street-level photo from somewhere on Earth – and have to guess where it was taken. Trevor Rainbolt is one of the best players in the world.</p>
    <div class="rb-icons">
      <svg viewBox="0 0 100 60" aria-hidden="true"><path d="M2 18 H58 V2 L98 30 L58 58 V42 H2 Z" fill="#5f625f" stroke="#222" stroke-width="2" /></svg>
      <img src="./figures/icon-brain.svg" alt="Brain" />
      <img src="./figures/icon-map.svg" alt="Map" />
    </div>
    <p class="rb-claim">A detailed <strong><em>mental map</em></strong><br />allows Trevor Rainbolt to<br />connect unique <strong>concepts</strong><br />to precise locations</p>
    <div class="act4-credit">Video: Trevor Rainbolt – professional GeoGuessr player · YouTube Short: <a href="https://youtube.com/shorts/OV6SYabHM_w" target="_blank" rel="noopener noreferrer">youtube.com/shorts/OV6SYabHM_w</a></div>
  </div>
</div>


<style>
.rb { display: grid; grid-template-columns: auto 1fr; gap: 44px; align-items: center; height: 344px; margin-top: -6px; }
.rb-explain { margin: 0 0 14px; font-size: .9rem; line-height: 1.45; color: var(--bonn-text, #333); }
.rb-explain strong { color: #ff7900; }
.rb-icons { display: flex; align-items: center; justify-content: flex-end; gap: 20px; margin: 0 0 10px; }
.course-intro .rb-icons img { width: 70px; height: 70px; }
.rb-icons svg { width: 70px; height: 44px; }
.rb-claim { margin: 0; text-align: right; font-size: 1.25rem; line-height: 1.35; color: var(--bonn-text, #222); }
.rb-claim strong { color: var(--bonn-blue, #00457c); }
.course-intro img.rb-gg { display: block; height: 30px; width: auto; margin: 0 0 10px; }
.rb-video { position: relative; height: 344px; aspect-ratio: 9 / 16; border-radius: 14px; overflow: hidden; box-shadow: 0 6px 22px rgba(0,0,0,.25); background: #000; }
.act4-video video { display: block; width: 100%; height: 100%; object-fit: cover; cursor: pointer; }
.act4-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; align-items: center; gap: 8px; padding: 12px 22px; border: 0; border-radius: 999px; background: #ff7900; color: #fff; font-size: 1.05rem; font-weight: 700; box-shadow: 0 4px 16px rgba(0,0,0,.35); cursor: pointer; z-index: 3; transition: opacity .3s ease, transform .2s ease; }
.act4-play:hover { transform: translate(-50%, -50%) scale(1.05); }
.act4-play svg { font-size: 1.3rem; }
.act4-video.is-playing .act4-play { opacity: 0; pointer-events: none; }
.act4-video-mask { position: absolute; left: 0; right: 0; top: 38.7%; height: 9.5%; background: #fff; pointer-events: none; }
.act4-credit { margin-top: 14px; text-align: right; font-size: .55rem; color: var(--bonn-muted, #666); }
.act4-credit a { color: inherit; border-bottom: 1px solid currentColor; }
</style>

<!--
GeoGuessR: you see a single street-level photo from somewhere on Earth and have to guess where it was taken.
Left: Trevor Rainbolt, one of the best GeoGuessr players in the world, sees a single image – a few rocks and bushes – and knows which island he is on. Press the orange Play button to start the video (with sound); click the video to pause or resume.
Right: what makes this possible is a detailed mental map – it connects unique concepts (rocks, vegetation, road markings) to precise locations.
-->

---
section: act-4
sectionTitle: Act IV · The Game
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
class: course-intro
section: act-4
sectionTitle: Act IV · The Game
---
# Geolocalization: vision and a mental map

<div class="pp">
  <div class="pp-line " style="left:374px;top:232px;width:433px;height:4px;--c:#07529A"></div>
  <div class="pp-line pp-arrow-down" style="left:803px;top:232px;width:4px;height:46px;--c:#07529A"></div>
  <div class="pp-line " style="left:300px;top:440px;width:507px;height:4px;--c:#EAB90C"></div>
  <div class="pp-line pp-arrow-up" style="left:803px;top:392px;width:4px;height:52px;--c:#EAB90C"></div>
  <img src="./figures/act1/poppelsdorfer-schloss-topdown.webp" alt="Poppelsdorfer Schloss in Bonn seen from straight above: a palace with a round courtyard, formal gardens, a moat and a tree-lined avenue" style="left:95px;top:103px;width:279px;height:254px;object-fit:cover;" />
  <div class="pp-icon" style="left:390px;top:100px;width:111px;height:105px;background:#fff;"><carbon-view /></div>
  <div class="pp-label" style="left:404px;top:202px;width:90px;height:25px;">Vision</div>
  <div class="pp-text" style="left:510px;top:110px;width:205px;font-size:16px;background:#fff;padding:0 4px;">palace, round courtyard,<br />formal gardens,<br />moat, tree-lined avenue,<br />large old buildings</div>
  <div class="pp-text" style="left:190px;top:400px;width:120px;font-weight:600;background:#fff;">Location</div>
  <div class="pp-icon" style="left:388px;top:322px;width:114px;height:114px;background:#fff;"><carbon-map /></div>
  <div class="pp-label" style="left:367px;top:452px;width:371px;height:33px;">(Mental) mapping or context</div>
  <div class="pp-text" style="left:510px;top:318px;width:198px;font-size:16px;background:#fff;padding:0 4px;">baroque palace,<br />18th century<br />German university town<br />Rhineland, mid-sized city</div>
  <div class="pp-geo" style="left:714px;top:283px;width:182px;height:101px;">Geolocalization</div>
</div>

<div class="intro-credit">Image: Poppelsdorfer Schloss, Bonn · Google Earth 3D city model</div>

<style>
.pp { position: absolute; left: 0; top: 28px; width: 960px; height: 540px; transform: scale(1.0208); transform-origin: 0 0; pointer-events: none; }
.pp > * { position: absolute; pointer-events: auto; }
.pp-text { color: #005172; font-size: 18px; line-height: 1.3; }
.pp-label { display: flex; align-items: center; justify-content: center; background: #EAB90C; color: #005172; font-size: 17px; font-weight: 600; }
.pp-icon { display: flex; align-items: center; justify-content: center; color: #000; }
.pp-icon svg { width: 100%; height: 100%; }
.pp-line { background: var(--c); }
.pp-arrow-down::after, .pp-arrow-up::after, .pp-arrow-right::after { content: ""; position: absolute; border: 8px solid transparent; }
.pp-arrow-down::after { left: 50%; bottom: -14px; transform: translateX(-50%); border-top: 12px solid var(--c); }
.pp-arrow-up::after { left: 50%; top: -14px; transform: translateX(-50%); border-bottom: 12px solid var(--c); }
.pp-arrow-right::after { right: -14px; top: 50%; transform: translateY(-50%); border-left: 12px solid var(--c); }
.pp-geo { display: flex; align-items: center; justify-content: center; border-radius: 16px; background: #000; color: #fff; font-size: 22px; font-weight: 600; }
.pp-enc { clip-path: polygon(0 0, 100% 20%, 100% 80%, 0 100%); display: flex; align-items: center; justify-content: center; color: #fff; }
.pp-enc svg { width: 62%; height: 62%; margin-right: 10%; }
.pp-head { color: #005172; font-size: 20px; font-weight: 600; text-align: center; line-height: 1.15; }
.pp-vec { display: flex; flex-direction: column; gap: 4px; }
.pp-vec b { display: flex; align-items: center; justify-content: center; width: 22px; height: 22px; border: 2px solid #005172; border-radius: 5px; background: #fff; color: #005172; font-size: 12px; font-style: italic; font-weight: 400; }
.pp-vec b sub { font-size: 8px; }
.pp-space-axis { background: #606058; }
.pp-axislabel { color: #005172; font-size: 17px; font-style: italic; }
.pp-point { width: 26px; height: 26px; border-radius: 50%; overflow: hidden; border: 3px solid var(--c); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.course-intro .pp-point img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pp-small { font-size: 12px; line-height: 1.15; }
</style>

<!--
Let's dissect what Trevor Rainbolt is doing – two things at once.
Top (blue) – vision: he looks at the image – Poppelsdorfer Schloss from above – and sees concepts: a palace with a round courtyard, formal gardens, a moat and a tree-lined avenue, large old buildings.
Bottom (yellow) – mental mapping or context: he compares what he sees with his memory and intuition of places: a baroque palace from the 18th century, in a German university town in the Rhineland, a mid-sized city.
Where both come together – that is the answer: Bonn, Poppelsdorfer Schloss. (The same place as at the very beginning of the talk.)
Next slide: we can teach exactly this to AI models.
-->

---
class: course-intro
section: act-4
sectionTitle: Act IV · The Game
---
# Emulating GeoGuessR with AI models

<div class="pp">
  <div class="pp-line " style="left:355px;top:232px;width:309px;height:4px;--c:#07529A"></div>
  <div class="pp-line " style="left:660px;top:232px;width:4px;height:75px;--c:#07529A"></div>
  <div class="pp-line " style="left:373px;top:415px;width:291px;height:4px;--c:#EAB90C"></div>
  <div class="pp-line " style="left:660px;top:303px;width:4px;height:116px;--c:#EAB90C"></div>
  <div class="pp-line pp-arrow-right" style="left:660px;top:303px;width:58px;height:4px;--c:#606058"></div>
  <img src="./figures/act1/poppelsdorfer-schloss-topdown.webp" alt="Poppelsdorfer Schloss in Bonn seen from straight above: a palace with a round courtyard, formal gardens, a moat and a tree-lined avenue" style="left:120px;top:119px;width:235px;height:229px;object-fit:cover;" />
  <div class="pp-text" style="left:121px;top:392px;width:251px;text-align:center;background:#fff;"><strong>Location</strong><br />(longitude, latitude, time)</div>
  <div class="pp-head" style="left:395px;top:128px;width:125px;">Image<br />Encoder</div>
  <div class="pp-enc" style="left:408px;top:190px;width:96px;height:89px;background:#07529A;"><carbon-view /></div>
  <div class="pp-head" style="left:395px;top:312px;width:130px;">Location<br />Encoder</div>
  <div class="pp-enc" style="left:408px;top:372px;width:96px;height:89px;background:#EAB90C;"><carbon-map /></div>
  <div class="pp-vec" style="left:611px;top:186px;"><b>e<sub>1</sub></b><b>e<sub>2</sub></b><b>e<sub>3</sub></b><b>e<sub>4</sub></b></div>
  <div class="pp-vec" style="left:611px;top:364px;"><b>e<sub>1</sub></b><b>e<sub>2</sub></b><b>e<sub>3</sub></b><b>e<sub>4</sub></b></div>
  <div class="pp-head" style="left:700px;top:128px;width:240px;">Geospatial Earth<br />Embeddings</div>
  <div class="pp-space-axis" style="left:735px;top:410px;width:190px;height:3px;"></div>
  <div class="pp-space-axis" style="left:735px;top:215px;width:3px;height:198px;"></div>
  <div class="pp-axislabel" style="left:915px;top:414px;">e<sub>1</sub></div>
  <div class="pp-axislabel" style="left:712px;top:200px;">e<sub>2</sub></div>
  <div class="pp-point" style="left:800px;top:250px;--c:#07529A;"><img src="./figures/act4/emb-point-1.webp" alt="" /></div>
  <div class="pp-point" style="left:826px;top:274px;--c:#07529A;"><img src="./figures/act4/emb-point-2.webp" alt="" /></div>
  <div class="pp-point" style="left:770px;top:350px;--c:#606058;"><img src="./figures/act4/emb-point-3.webp" alt="" /></div>
  <div class="pp-small" style="left:862px;top:252px;color:#07529A;">similar<br />(close)</div>
  <div class="pp-small" style="left:806px;top:358px;color:#606058;">different<br />(far)</div>
</div>

<div class="intro-credit">Image: Poppelsdorfer Schloss, Bonn · Google Earth 3D city model</div>

<style>
.pp { position: absolute; left: 0; top: 28px; width: 960px; height: 540px; transform: scale(1.0208); transform-origin: 0 0; pointer-events: none; }
.pp > * { position: absolute; pointer-events: auto; }
.pp-text { color: #005172; font-size: 18px; line-height: 1.3; }
.pp-label { display: flex; align-items: center; justify-content: center; background: #EAB90C; color: #005172; font-size: 17px; font-weight: 600; }
.pp-icon { display: flex; align-items: center; justify-content: center; color: #000; }
.pp-icon svg { width: 100%; height: 100%; }
.pp-line { background: var(--c); }
.pp-arrow-down::after, .pp-arrow-up::after, .pp-arrow-right::after { content: ""; position: absolute; border: 8px solid transparent; }
.pp-arrow-down::after { left: 50%; bottom: -14px; transform: translateX(-50%); border-top: 12px solid var(--c); }
.pp-arrow-up::after { left: 50%; top: -14px; transform: translateX(-50%); border-bottom: 12px solid var(--c); }
.pp-arrow-right::after { right: -14px; top: 50%; transform: translateY(-50%); border-left: 12px solid var(--c); }
.pp-geo { display: flex; align-items: center; justify-content: center; border-radius: 16px; background: #000; color: #fff; font-size: 22px; font-weight: 600; }
.pp-enc { clip-path: polygon(0 0, 100% 20%, 100% 80%, 0 100%); display: flex; align-items: center; justify-content: center; color: #fff; }
.pp-enc svg { width: 62%; height: 62%; margin-right: 10%; }
.pp-head { color: #005172; font-size: 20px; font-weight: 600; text-align: center; line-height: 1.15; }
.pp-vec { display: flex; flex-direction: column; gap: 4px; }
.pp-vec b { display: flex; align-items: center; justify-content: center; width: 22px; height: 22px; border: 2px solid #005172; border-radius: 5px; background: #fff; color: #005172; font-size: 12px; font-style: italic; font-weight: 400; }
.pp-vec b sub { font-size: 8px; }
.pp-space-axis { background: #606058; }
.pp-axislabel { color: #005172; font-size: 17px; font-style: italic; }
.pp-point { width: 26px; height: 26px; border-radius: 50%; overflow: hidden; border: 3px solid var(--c); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.course-intro .pp-point img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pp-small { font-size: 12px; line-height: 1.15; }
</style>

<!--
Now the same for AI models – geolocalization as a retrieval problem.
Top (blue): an image encoder – the model's "vision" – turns the image into a list of numbers, an embedding (e1, e2, …).
Bottom (yellow): a location encoder – the model's "mental map" – turns a location (longitude, latitude, and time) into an embedding of the same kind.
We train both together, so that an image and the place where it was taken end up close together in a shared space of geospatial Earth embeddings (blue points: similar, close), and images and places that do not match end up far apart (grey point: different, far).
Once trained, the location encoder holds a mental map of the whole Earth.
-->

---
class: course-intro
section: act-4
sectionTitle: Act IV · The Game
---
# Teaching a neural network to play GeoGuessr

<div class="condensed-figure">
  <img src="./figures/satclip-training.png" alt="Satellite image patches and their coordinates are encoded by an image encoder and a location encoder, and the network learns which image belongs to which location" />
</div>

<p class="condensed-text">Together with <strong>Microsoft Research</strong>, we let a neural network play GeoGuessr with satellite images: which image belongs to which place on Earth?</p>

<div class="slide-citation">
  <a href="https://arxiv.org/abs/2311.17179" target="_blank" rel="noopener noreferrer">
    Klemmer, K., Rolf, E., Robinson, C., Mackey, L., &amp; Rußwurm, M. (2025). SatCLIP: Global, general-purpose location embeddings with satellite imagery. <em>AAAI 2025</em>.
  </a>
</div>

<!--
Condensed from the slides "Geolocalization to Learn a Mental Map", "Geolocalization as Retrieval Problem", "Learning a Map Representation" and the SatCLIP slides (all in the hidden appendix).
In a collaboration with Microsoft we emulate playing GeoGuessr: the network sees satellite images from around the globe and has to match each image to its location. One part of the network looks at the image, another part looks at the coordinates, and both have to agree.
-->

---
class: course-intro
section: act-4
sectionTitle: Act IV · The Game
---
# Explore SatCLIP AI's Mental Map of Similar Places

<SatclipSimilarity />

<div class="intro-credit">Live: SatCLIP location encoder (microsoft/SatCLIP-ViT16-L40) on a 0.5° land grid · cosine similarity between location embeddings · Klemmer, K., Rolf, E., Robinson, C., Mackey, L., &amp; Rußwurm, M. (2025). SatCLIP: Global, general-purpose location embeddings with satellite imagery. <em>AAAI 2025</em>.</div>

<!--
Interactive – works offline (all data is in the slide, about 5 MB).

Key message (from the former slide "A mental map of what makes a place unique"): the goal is not to pinpoint locations precisely. By learning to play, the network stores what makes each place unique – a mental map of the whole planet. Places that are similar end up close together in this mental map, places that are different far apart – just like Trevor Rainbolt's mental map, but for the whole planet. Before clicking, the colours show the first three principal components of the embeddings: similar colours = similar places.
Click any place on land (or use the buttons: Bonn, Sahara, Amazon, Himalaya): every other place on Earth is coloured by how similar it is to the selected place in the model's mental map – red = similar, blue = dissimilar. Hover to see the value. Drag the globe to rotate it, or switch to the flat map to see the whole world at once.
Suggested story: click Bonn – the similar places are not only near Bonn, but also in other temperate, densely populated regions (far but similar). Then the Sahara, the Amazon … the model has learned what makes each place unique, without anyone labelling it.
"Show PCA colours" returns to the colour view of the previous slide.
-->

---
class: course-intro
section: act-4
sectionTitle: Act IV · The Game
---
# What is SatCLIP's mental map good for?

<div class="use-grid">
  <div class="use-card"><div class="use-head"><carbon-ai-generate class="use-icon" /><strong>Image generation</strong></div><span>Synthetic satellite images that fit the place</span><em><a href="https://doi.org/10.1109/CVPRW63382.2024.00051" target="_blank" rel="noopener noreferrer">GeoSynth, CVPRW 2024</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-zoom-in class="use-icon" /><strong>Sharper images</strong></div><span>Super-resolution that knows the landscape</span><em><a href="https://doi.org/10.1109/WACV61041.2025.00598" target="_blank" rel="noopener noreferrer">Panangian &amp; Bittner, WACV 2025</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-sprout class="use-icon" /><strong>Species ranges</strong></div><span>Where plant species live across Europe</span><em><a href="https://doi.org/10.1111/2041-210x.70200" target="_blank" rel="noopener noreferrer">MaskSDM, Zbinden et al. 2025</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-earth-filled class="use-icon" /><strong>Plant traits</strong></div><span>Global trait maps from citizen-science photos</span><em><a href="https://doi.org/10.1609/aaai.v40i46.41272" target="_blank" rel="noopener noreferrer">PlantTraitNet, AAAI 2026</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-tree class="use-icon" /><strong>Individual trees</strong></div><span>Single trees mapped across whole countries</span><em><a href="https://arxiv.org/abs/2508.21437" target="_blank" rel="noopener noreferrer">Trees as Gaussians, 2025</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-windy class="use-icon" /><strong>Air quality</strong></div><span>PM2.5 – even at brand-new stations</span><em><a href="https://doi.org/10.1080/15481603.2025.2594797" target="_blank" rel="noopener noreferrer">GIScience &amp; RS 2025</a> · <a href="https://doi.org/10.1109/M2GARSS67833.2026.11582769" target="_blank" rel="noopener noreferrer">M2GARSS 2026</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-user-multiple class="use-icon" /><strong>Health &amp; society</strong></div><span>Filling gaps in health and socio-economic data</span><em><a href="https://arxiv.org/abs/2411.07207" target="_blank" rel="noopener noreferrer">Google PDFM, 2024</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-snowflake class="use-icon" /><strong>Arctic</strong></div><span>Permafrost landforms and infrastructure</span><em><a href="https://doi.org/10.1109/JSTARS.2025.3648673" target="_blank" rel="noopener noreferrer">Perera et al., IEEE JSTARS 2025</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-building class="use-icon" /><strong>Cultural heritage</strong></div><span>Spotting looted archaeological sites</span><em><a href="https://doi.org/10.1109/WACVW68408.2026.00093" target="_blank" rel="noopener noreferrer">Tadesse et al., WACVW 2026</a></em></div>
  <div class="use-card"><div class="use-head"><carbon-umbrella class="use-icon" /><strong>Insurance</strong></div><span>Location knowledge for natural risks</span><em><a href="https://arxiv.org/abs/2511.17954" target="_blank" rel="noopener noreferrer">Holvoet et al. 2025</a></em></div>
  <div class="use-card use-ongoing"><div class="use-head"><carbon-rain-drop class="use-icon" /><strong>Amazon forests</strong></div><span>Plant functional types where field data are scarce</span><em>ongoing, Wageningen</em></div>
  <div class="use-card use-summary"><span class="use-big">≈300</span><strong>citations of SatCLIP</strong><span>One model – many applications</span></div>
</div>

<div class="intro-credit">Sastry et al. (2024) GeoSynth, CVPRW · Panangian &amp; Bittner (2025) WACV · Zbinden et al. (2025) Methods Ecol. Evol. · Sharma et al. (2026) PlantTraitNet, AAAI · Gominski et al. (2025) Trees as Gaussians · Karimzadeh et al. (2025) GIScience &amp; RS · SATCLIP-GNN (2026) M2GARSS · Agarwal et al. (2024) PDFM · Perera et al. (2025) IEEE JSTARS · Tadesse et al. (2026) WACVW · Holvoet et al. (2025)</div>

<style>
.use-grid { position: absolute; left: 128px; right: 128px; top: 136px; bottom: 74px; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(3, 1fr); gap: 8px; }
.use-card { display: flex; flex-direction: column; gap: 3px; padding: 7px 10px; border-radius: 10px; background: #f3f6f9; border-top: 3px solid var(--bonn-blue, #00457c); min-height: 0; }
.use-head { display: flex; align-items: center; gap: 7px; }
.use-icon { flex: 0 0 auto; font-size: 1.2rem; color: var(--bonn-blue, #00457c); }
.use-card strong { font-size: .7rem; line-height: 1.15; color: var(--bonn-blue, #00457c); }
.use-card span { font-size: .58rem; line-height: 1.3; color: var(--bonn-text, #333); }
.use-card em { margin-top: auto; font-size: .5rem; font-style: normal; color: var(--bonn-muted, #777); }
.use-ongoing { border-top-color: #ff7900; background: #fff4ea; }
.use-ongoing .use-icon { color: #ff7900; }
.use-summary { justify-content: center; align-items: center; text-align: center; background: var(--bonn-blue, #00457c); border-top-color: var(--bonn-blue, #00457c); }
.use-summary .use-big { font-size: 1.8rem; font-weight: 700; line-height: 1; color: #fff; }
.use-summary strong { color: #fff; }
.use-summary span { color: #d6e4f2; }
.intro-credit { font-size: .46rem !important; }
.use-card em a { color: inherit; text-decoration: none; border-bottom: 1px dotted currentColor; }
.use-card em a:hover { color: var(--bonn-blue, #00457c); }
</style>

<!--
Why are we doing this? A mental map of the Earth is useful far beyond the game. SatCLIP – the location encoder you just explored – is already used by many other groups, for very different applications. Every card is a published study that uses SatCLIP (checked in the full text), except the orange one, which is ongoing work.

- Generating satellite images: GeoSynth conditions an image generator on SatCLIP, so it knows what a place should look like.
- Sharper satellite images: super-resolution that takes the location into account.
- Species distributions: where plant species live across Europe (Zbinden, Tuia et al.) – SatCLIP features as predictors.
- Plant traits worldwide, mapping individual trees.
- Air quality: PM2.5 predictions, even at new measuring stations without history.
- Population, health and society: Google's Population Dynamics Foundation Model uses SatCLIP as an extra signal.
- Arctic infrastructure, looted archaeological sites, insurance risk.
- Ongoing: plant functional types in the Amazon (Wageningen) – not yet published.
About 300 papers cite SatCLIP (Semantic Scholar, November 2026). Not all of them use it, but many build on it – one model, many applications.
-->

---
layout: bonn-section
sectionColor: "#00457c"
section: act-5
sectionTitle: Act V · The Work
---
# <span class="act-label">Act V</span> The Work

<p class="act-logline">What we are building now –<br />and how you can join.</p>

<div class="act-stage"><img src="./figures/acts/act5-stage.webp" alt="Watercolour stage scene for Act V – The Work: a scholar in Elizabethan costume writing at a desk under a banner reading From Complexity to Insight" /></div>

<style>
.bonn-section-content > .act-stage { grid-column: 2; grid-row: 1 / 3; position: absolute; inset: 0; margin: 0; overflow: hidden; z-index: 0; }
.bonn-section-content > .act-stage img { display: block; width: 100%; height: 100%; max-height: none; margin: 0; object-fit: cover; object-position: 50% 42%; }
.bonn-section-content > .act-logline { grid-column: 1; grid-row: 2; align-self: end; margin: 0 28px 84px 72px; color: var(--bonn-section-text-color); opacity: .9; }
</style>

<!--
Act V: a look at what my group is doing right now.
-->

---
class: course-intro
section: act-5
sectionTitle: Act V · The Work
---
# Earth Embeddings: Learning Mental Maps in Neural Nets

<p class="eng-kicker"><strong>DFG Emmy Noether Group</strong> · started in 2026 · funded for 3 + 3 years (2026–2032)</p>

<div class="eng">
  <div class="eng-team">
    <figure><img src="./figures/intro/staff-marc.jpg" alt="Marc Rußwurm" /><figcaption><strong>Marc Rußwurm</strong><span>Professor · group leader</span></figcaption></figure>
    <figure><img src="./figures/intro/staff-sawssen.png" alt="Sawssen Hannachi" /><figcaption><strong>Sawssen Hannachi</strong><span>Doctoral researcher</span></figcaption></figure>
    <figure><img src="./figures/intro/staff-gabriele.jpeg" alt="Gabrielė Tijūnaitytė" /><figcaption><strong>Gabrielė Tijūnaitytė</strong><span>Doctoral researcher</span></figcaption></figure>
  </div>
  <div class="eng-fund">
    <div class="eng-noether">
      <img src="./figures/intro/emmy-noether.jpg" alt="Portrait of the mathematician Emmy Noether" />
      <span><strong>Emmy Noether</strong> (1882–1935), mathematician – namesake of the programme</span>
    </div>
    <div class="eng-logos">
      <img src="./figures/intro/logo-dfg.svg" alt="Deutsche Forschungsgemeinschaft (DFG)" />
      <img src="./figures/intro/logo-bmftr.svg" alt="Federal Ministry of Research, Technology and Space (BMFTR)" />
      <img class="eng-gmi" src="./figures/intro/logo-global-minds-initiative.jpg" alt="Global Minds Initiative Germany (1000 Köpfe Plus)" />
    </div>
    <p class="eng-note">DFG Emmy Noether Programme within the BMFTR <strong>1000 Köpfe Plus</strong> programme</p>
  </div>
</div>

<div class="intro-credit">Portraits: meo-lab.com · Emmy Noether: photograph before 1910, public domain (Wikimedia Commons) · Logos: DFG, BMFTR, Global Minds Initiative Germany</div>

<style>
.course-intro h1 { font-size: 1.7rem; }
.eng-kicker { margin: -4px 0 14px; font-size: .9rem; color: var(--bonn-text, #333); }
.eng-kicker strong { color: var(--bonn-blue, #00457c); }
.eng { display: grid; grid-template-columns: 1.35fr 1fr; gap: 30px; align-items: center; }
.eng-team { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; text-align: center; }
.eng-team figure { margin: 0; }
.course-intro .eng-team img { width: 128px; height: 128px; margin: 0 auto; border-radius: 50%; object-fit: cover; object-position: center top; box-shadow: 0 3px 10px rgba(0,0,0,.18); }
.eng-team figcaption { margin-top: 10px; line-height: 1.3; }
.eng-team strong { display: block; font-size: .85rem; color: var(--bonn-blue, #00457c); }
.eng-team span { font-size: .68rem; color: var(--bonn-muted, #666); }
.eng-fund { padding: 12px 16px; border-radius: 14px; background: #f3f6f9; }
.eng-noether { display: flex; align-items: center; gap: 12px; font-size: .68rem; line-height: 1.4; color: var(--bonn-text, #333); }
.course-intro .eng-noether img { width: 52px; height: 66px; object-fit: cover; object-position: center 20%; border-radius: 6px; filter: grayscale(1); box-shadow: 0 2px 6px rgba(0,0,0,.2); }
.eng-noether strong { color: var(--bonn-blue, #00457c); }
.eng-logos { display: grid; grid-template-columns: 1fr 1fr; align-items: center; justify-items: center; gap: 12px 16px; margin: 10px 0 8px; padding: 8px 12px; border-radius: 10px; background: #fff; }
.course-intro .eng-logos img { height: 38px; width: auto; max-width: 100%; object-fit: contain; }
.course-intro .eng-logos img.eng-gmi { grid-column: 1 / -1; height: 46px; }
.eng-note { margin: 0; font-size: .62rem; line-height: 1.4; color: var(--bonn-muted, #666); }
.eng-note strong { color: var(--bonn-text, #333); }
</style>

<!--
Opens Act V – the future: our Emmy Noether Group has just started.

Our core team and the Emmy Noether Group "Earth Embeddings: Learning Mental Maps in Neural Nets", funded by the DFG (German Research Foundation) within the BMFTR's 1000 Köpfe Plus programme (Global Minds Initiative Germany). The group started this year and runs for the next three to six years.
Team: Marc Rußwurm (professor, group leader), Sawssen Hannachi and Gabrielė Tijūnaitytė (doctoral researchers).
The programme is named after Emmy Noether (1882–1935), one of the most important mathematicians of the 20th century – whose theorem links symmetries to conservation laws.
-->

---
class: course-intro
section: act-5
sectionTitle: Act V · The Work
---
# Neural Earth Fields Hackathon in Bonn

<p class="nef-facts"><strong>Benchmark &amp; Hackathon</strong> · 7–8 December 2026 · University of Bonn · 24-hour sprint · <a href="https://neuralearthfields.github.io" target="_blank" rel="noopener noreferrer">neuralearthfields.github.io</a></p>

<div class="nef-stage"><NeuralFieldsParticipants /></div>

<div class="nef-sponsors">
  <span class="nef-sponsors-label">Main sponsors</span>
  <img src="./figures/act5/sponsors/tra-modelling.webp" alt="TRA Modelling – University of Bonn" />
  <img src="./figures/act5/sponsors/taylor-geospatial.svg" alt="Taylor Geospatial" />
  <span class="nef-sponsor-pair"><img src="./figures/act5/sponsors/asterisk-labs.png" alt="Asterisk Labs" /><img src="./figures/act5/sponsors/asterisk-labs_1.png" alt="Earth Compress" /><small>Asterisk Labs<br />through Earth Compress</small></span>
</div>

<style>
.nef-facts { margin: -2px 0 10px; font-size: .78rem; color: var(--bonn-text, #333); }
.nef-facts strong { color: #ff7900; }
.nef-stage { position: absolute; left: 128px; right: 50px; top: 160px; bottom: 96px; }
.nef-sponsors { position: absolute; left: 128px; right: 200px; bottom: 34px; height: 52px; display: flex; align-items: center; gap: 30px; padding: 0 16px; border-radius: 10px; background: #f3f6f9; }
.nef-sponsors-label { font-size: .7rem; font-weight: 700; color: #ff7900; white-space: nowrap; }
.course-intro .nef-sponsors img { height: 34px; width: auto; }
.nef-sponsor-pair { display: flex; align-items: center; gap: 8px; }
.course-intro .nef-sponsor-pair img { height: 34px; }
.nef-sponsor-pair small { font-size: .55rem; line-height: 1.25; color: var(--bonn-text, #333); }
</style>

<!--
Main sponsors: TRA Modelling (University of Bonn), Taylor Geospatial, and Asterisk Labs through Earth Compress.

Next week (7–8 December 2026) we bring twelve excellent early-career researchers from across Europe – and one from Colombia – to Bonn for the Neural Earth Fields benchmark and hackathon: a 24-hour overnight sprint, six teams, learning continuous representations of our planet.
Hover over a participant card or a dot on the map: their line to Bonn lights up. Tromsø, Uppsala, London, Paris, Liège, Leuven, Genoa, Salzburg, Berlin, Münster, Osnabrück – and Santander in Colombia.
-->

---
class: course-intro
section: act-5
sectionTitle: Act V · The Work
---
# Research across borders and disciplines

<div class="stl">
  <figure class="stl-main"><img src="./figures/act5/stlouis-freqsphere.jpg" alt="Two researchers present their project idea 'FreqSphere' in front of a whiteboard: a frequency analysis of SatCLIP L10 and L40 embeddings" /></figure>
  <figure class="stl-side"><img src="./figures/act5/stlouis-team.jpg" alt="About twenty researchers sit around tables in a meeting room and listen to the presentation" /></figure>
</div>

<p class="stl-caption"><strong>St. Louis, November 2026</strong> – researchers from different countries and disciplines plan together how to advance the research. Here: a team pitches "FreqSphere", a frequency analysis of the SatCLIP embeddings you just explored.</p>

<style>
.stl { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 8px; }
.stl figure { margin: 0; }
.course-intro .stl img { display: block; width: 100%; height: 290px; object-fit: cover; border-radius: 10px; box-shadow: 0 3px 12px rgba(0,0,0,.18); }
.course-intro .stl-main img { object-position: 50% 45%; }
.stl-caption { margin: 14px 0 0; font-size: .85rem; line-height: 1.45; color: var(--bonn-text, #333); }
.stl-caption strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
What our work looks like in practice. Two weeks ago in St. Louis, at Taylor Geospatial: an international, multidisciplinary group – computer scientists, geographers, remote sensing and environmental researchers – planning how to advance the research together.
Left: one team pitches its idea "FreqSphere" – they take SatCLIP embeddings (L10 and L40), run a 2D Fourier transform per embedding dimension and compare which spatial frequencies each model captures. Exactly the kind of mental map you just explored on the interactive globe.
-->

---
class: course-intro
section: act-5
sectionTitle: Act V · The Work
---
# Neural Fields of the World – Taylor Geospatial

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
  <a class="nftw-try" href="https://research.taylorgeospatial.org/neuralftw/demo" target="_blank" rel="noopener noreferrer">
    <img src="./figures/act5/neuralftw-demo-qr.svg" alt="QR code linking to research.taylorgeospatial.org/neuralftw/demo" />
    <span><strong>Try it yourself</strong>research.taylorgeospatial.org<br />/neuralftw/demo</span>
  </a>
</div>

<div class="intro-credit">Live demo: Neural Fields of the World (NeuralFTW), Taylor Geospatial · <a href="https://research.taylorgeospatial.org/neuralftw/demo" target="_blank" rel="noopener noreferrer">research.taylorgeospatial.org/neuralftw/demo</a></div>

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
.nftw-try strong { display: block; font-size: .82rem; color: var(--bonn-blue); margin-bottom: 2px; word-break: normal; }
</style>

<!--
Live demo – needs internet and a browser with WebGPU (e.g. Chrome or Edge).
Neural Fields of the World (NeuralFTW) by the Taylor Geospatial: a neural field of the Earth that runs live in the browser. Two weeks ago I was in St. Louis to work on it together with colleagues from the US.
-->

---
class: course-intro
section: act-5
sectionTitle: Act V · The Work
---
# Become part of it: study with us in Bonn

<p class="join-lead">Many paths lead into this research:</p>

<div class="join">
  <div class="join-paths">
    <div><carbon-earth /><strong>Geography</strong></div>
    <div><carbon-code /><strong>Computer Science</strong></div>
    <div><carbon-function-math /><strong>Mathematics</strong></div>
    <div><carbon-chemistry /><strong>Physics</strong></div>
    <div><carbon-tools /><strong>Engineering</strong></div>
    <p class="join-contact">Questions? Talk to us – <strong>meo-lab.com</strong></p>
  </div>
  <div class="join-highlights">
    <div class="join-card join-geodesy">
      <div class="join-head"><carbon-satellite /><strong>Geodesy and Geoinformation</strong></div>
      <p>A long tradition in Bonn – and very few students: plenty of professors per student and a personal, high-quality education. <strong>Guaranteed.</strong></p>
      <div class="join-btns"><a class="join-btn" href="https://www.uni-bonn.de/de/studium/studienangebot/studiengaenge-a-z/geodasie-und-geoinformation-bsc" target="_blank" rel="noopener noreferrer">B.Sc. <carbon-arrow-up-right /></a><a class="join-btn" href="https://www.uni-bonn.de/de/studium/studienangebot/studiengaenge-a-z/geodasie-und-geoinformation-msc" target="_blank" rel="noopener noreferrer">M.Sc. <carbon-arrow-up-right /></a></div>
    </div>
    <div class="join-card">
      <div class="join-head"><carbon-wheat /><strong>Agricultural Economics</strong></div>
      <p>Where satellite data meets farms, food and markets – an adjacent programme with direct links to this research.</p>
      <div class="join-btns"><a class="join-btn" href="https://www.uni-bonn.de/en/studying/degree-programs/degree-programs-a-z/agricultural-and-food-economics-msc" target="_blank" rel="noopener noreferrer">M.Sc. Agricultural and Food Economics (AFECO) <carbon-arrow-up-right /></a></div>
    </div>
    <div class="join-dynamic"><carbon-direction-fork /><p>There is no single right degree: this field changes fast. <strong>Stay curious, change topics, move into new fields.</strong></p></div>
  </div>
</div>


<style>
.join-lead { margin: -6px 0 8px; font-size: 1rem; color: var(--bonn-text, #333); }
.join { display: grid; grid-template-columns: .85fr 1.15fr; gap: 26px; align-items: start; }
.join-paths { display: grid; grid-template-columns: 1fr; gap: 8px; }
.join-paths > div { display: flex; align-items: center; gap: 12px; padding: 9px 14px; border-radius: 10px; background: #f3f6f9; }
.join-paths svg { font-size: 1.5rem; color: var(--bonn-blue, #00457c); flex: 0 0 auto; }
.join-paths strong { font-size: .9rem; color: var(--bonn-blue, #00457c); }
.join-highlights { display: grid; gap: 8px; }
.join-card { padding: 9px 14px; border-radius: 12px; background: #f3f6f9; border-left: 5px solid var(--bonn-blue, #00457c); }
.join-geodesy { background: #fff6e0; border-left-color: var(--bonn-yellow, #fcba00); }
.join-head { display: flex; align-items: center; gap: 10px; }
.join-head svg { font-size: 1.6rem; color: var(--bonn-blue, #00457c); flex: 0 0 auto; }
.join-head strong { font-size: 1.05rem; color: var(--bonn-blue, #00457c); }
.join-card p { margin: 8px 0 0; font-size: .8rem; line-height: 1.45; color: var(--bonn-text, #333); }
.join-card p strong { color: var(--bonn-blue, #00457c); }
.join-btns { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; }
.join-btn { display: inline-flex; align-items: center; gap: 5px; padding: 4px 12px; border-radius: 999px; background: var(--bonn-blue, #00457c); color: #fff !important; font-size: .7rem; font-weight: 700; text-decoration: none; border-bottom: none !important; }
.join-btn:hover { background: #ff7900; }
.join-btn svg { font-size: .8rem; }
.join-card p { margin-top: 6px !important; }
.join-dynamic { display: flex; align-items: center; gap: 12px; padding: 8px 14px; border-radius: 12px; background: var(--bonn-blue, #00457c); color: #fff; }
.join-dynamic svg { flex: 0 0 auto; font-size: 1.7rem; color: var(--bonn-yellow, #fcba00); }
.join-dynamic p { margin: 0; font-size: .8rem; line-height: 1.45; }
.join-dynamic strong { color: var(--bonn-yellow, #fcba00); }
.join-contact { margin: 10px 0 0 4px; font-size: .85rem; color: var(--bonn-text, #333); }
.join-contact strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
Closing – how to become part of this. You can come into this research from many directions: geography, computer science, mathematics, physics, engineering – all good entry points.
Two programmes I want to highlight:
- Geodesy and Geoinformation: a field with a very long history – and today very few students. That means plenty of professors for very few students and a high-quality, personal education. I guarantee it.
- Agricultural Economics: an adjacent programme that is very relevant here – where satellite data meets farms, food and markets.
And most importantly: this field changes dynamically. There is not one study programme to do – what matters is being open to changing topics and moving into new fields as they appear.
Come and talk to us.
-->

---
class: course-intro closing-slide
section: act-5
sectionTitle: Act V · The Work
---

# Thank you!

<div class="closing">
  <img class="closing-logo" src="./figures/closing/meo-lab-logo.png" alt="MEO Lab – Machine Learning in Earth Observation" />
  <div class="closing-qrs">
    <figure>
      <img src="./figures/closing/qr-website.svg" alt="QR code to meo-lab.com" />
      <figcaption><strong>MEO Lab</strong><br><a href="https://meo-lab.com">meo-lab.com</a></figcaption>
    </figure>
    <figure>
      <img src="./figures/closing/qr-slides.svg" alt="QR code to these slides" />
      <figcaption><strong>Slides</strong><br><a href="https://meo-lab.github.io/talks/20261202_DiesAcademicus/">meo-lab.github.io/talks</a></figcaption>
    </figure>
  </div>
</div>

<!--
Thank the audience. Point to the MEO Lab website and the slides for later reading.
-->

---
layout: bonn-section
sectionColor: "#5f625f"
section: appendix
sectionTitle: Appendix
hide: true
---
# Appendix

<!-- Hidden slides that were cut from the main storyline. Remove `hide: true` from a slide to bring it back. -->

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
hide: true
---

# Motivation and Setup

<img class="bonn-section-image-sm" src="./figures/course-introduction/image33.gif" alt="The rotating Earth" />

<!--
Block 1: our planet is dynamic, we have to take long-term decisions, we have enormous amounts of data, and we need AI to make use of it.
-->

---
section: motivation
sectionTitle: Motivation
hide: true
---

<div style="position: relative; width: 680px; height: 260px; margin: 90px auto 0;">
  <svg width="680" height="260" style="position: absolute; inset: 0; pointer-events: none;">
    <line x1="265" y1="122" x2="310" y2="92" stroke="var(--bonn-blue)" stroke-width="2" />
  </svg>
  <div style="position: absolute; left: 0; top: 0; width: 265px; height: 255px; border: 2px solid var(--bonn-blue); border-radius: 22px; background: #f5f7f9;"></div>
  <div style="position: absolute; left: 310px; top: 37px; width: 370px; height: 92px; border: 2px solid var(--bonn-blue); border-radius: 18px; display: flex; align-items: center; padding: 0 26px; font-size: 1.5rem; font-weight: 600; color: var(--bonn-blue);">
    Test slide – hello world
  </div>
</div>

---
layout: bonn-section
sectionColor: "#2f7d32"
section: foundation-models
sectionTitle: Foundation Models
hide: true
---

# Geospatial Foundation Models

<img class="bonn-section-image-sm" src="./figures/mmearth.png" alt="Geospatial foundation model overview" />

<!--
TODO Block 2 (to be discussed): no ChatGPT/Claude-style breakthrough in geospatial AI yet, even though we need it. Candidate slides: PANGAEA benchmark, agriculture 3:3 example, "Hot take: why do foundation models fail?" (DETECT/Barcelona decks), plus the mmearth / AlphaEarth slides currently further down.
-->

---
class: course-intro
section: motivation
sectionTitle: Motivation
hide: true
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
hide: true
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
hide: true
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
hide: true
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
hide: true
---
# Timelapse: Construction

<div class="timelapse-pair">
  <figure><img src="./figures/timelapse/schonefeld.gif" alt="Landsat time series 1984–2022: Berlin Brandenburg Airport, Germany" /><figcaption>Berlin Brandenburg Airport, Germany</figcaption></figure>
  <figure><img src="./figures/timelapse/sf.gif" alt="Landsat time series 1984–2022: Bay Bridge, California, USA" /><figcaption>Bay Bridge, California, USA</figcaption></figure>
</div>

<div class="intro-credit">Google Earth Engine Timelapse · Landsat / Copernicus, 1984–2022 · earthengine.google.com/timelapse</div>

---
class: course-intro
section: motivation
sectionTitle: Motivation
hide: true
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
hide: true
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
hide: true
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
hide: true
---
# Tree species classification

<div class="intro-person intro-person-right"><img src="./figures/course-introduction/image21.jpeg" alt="Takayuki Ishikawa" /><span>Takayuki Ishikawa · WUR MSc student</span></div>
<div class="intro-trees"><img src="./figures/course-introduction/tree-species-chart.svg" alt="Comparison of tree-species classification results using deep embeddings" /><img src="./figures/course-introduction/image22.png" alt="Detailed tree-species map of a forest region" /><img src="./figures/course-introduction/image20.png" alt="Dutch Forest Inventory locations and the detailed study region" /></div>
<div class="intro-credit">Ishikawa, T., Bonannella, C., Lerink, B. J. W., &amp; Rußwurm, M. (2026). Assessing the effectiveness of deep embeddings for tree species classification in the Dutch Forest Inventory. <em>Science of Remote Sensing</em>, 14, 100498. <a href="https://doi.org/10.1016/j.srs.2026.100498">doi:10.1016/j.srs.2026.100498</a></div>

<!-- Source: why_need_representations.pptx, slide 8. Source chart recovered from the PDF embedded in image23.emf and converted to SVG; original EMF also retained. -->

---
section: geoguessr
sectionTitle: GeoGuessr
hide: true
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
hide: true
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
hide: true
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
hide: true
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
hide: true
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
hide: true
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
hide: true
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
hide: true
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
hide: true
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
hide: true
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
hide: true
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
hide: true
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

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
hide: true
---
# Poppelsdorfer Schloss

<img class="street-photo" src="./figures/act1/poppelsdorfer-schloss.webp" alt="Street-level view of Poppelsdorfer Schloss in Bonn, seen across the cobblestone square at the end of Poppelsdorfer Allee" />

<div class="intro-credit">Screenshot: Google Street View</div>

<!--
Talking points: We all know this place. We know how it feels to walk here, we have memories of it and an intuition for it – the trees, the people, the light at different times of year. This intuition is a kind of knowledge we never wrote down.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
hide: true
---
# From the airplane window

<div class="airplane-view">
  <img src="./figures/act1/airplane-window.jpg" alt="View out of an airplane window: the wing, and below it a city on a large river with bridges and harbour basins" />
  <p>Rivers, cities and fields become patterns. We recognise the large structures – and lose the details we know from the street.</p>
</div>

<div class="intro-credit">Photo: Marc Rußwurm</div>

<!--
Talking points: Looking out of the airplane window we see the same world from even higher up. Fields, forests, rivers and cities become patterns. We recognise much of it, but we lose the details we know from the street.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
hide: true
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
hide: true
---
# The Cast

<div class="cast-grid">
  <div class="cast-member"><div class="cast-icon"><carbon-location /></div><strong>The Place</strong><span>Poppelsdorfer Allee, Bonn</span></div>
  <div class="cast-member"><img class="cast-photo" src="./figures/sentinel2-satellite.jpg" alt="The Sentinel-2 satellite" /><strong>The Satellite</strong><span>Sentinel-2</span></div>
  <div class="cast-member"><div class="cast-icon"><carbon-data-base /></div><strong>The Mountain of Data</strong><span>petabytes of images</span></div>
  <div class="cast-member"><div class="cast-icon"><carbon-machine-learning-model /></div><strong>The Neural Network</strong><span>learns from examples</span></div>
  <div class="cast-member"><img class="cast-photo" src="./figures/rainbolt-poster.jpg" alt="Trevor Rainbolt" style="object-position: 50% 90%;" /><strong>Trevor Rainbolt</strong><span>guest star</span></div>
  <div class="cast-member"><div class="cast-icon"><carbon-user-multiple /></div><strong>You</strong><span>the audience</span></div>
</div>

<!--
Light opening: tonight's talk is a small play in five acts. Introduce the cast in one breath each.
The Place: a street everyone in Bonn knows. The Satellite: Sentinel-2, watching the whole planet. The Mountain of Data: what the satellite produces. The Neural Network: the student that has to learn from it. Trevor Rainbolt: a guest star from the world of games. And you, the audience – you will be asked to play along later.
-->

---
class: course-intro
section: act-1
sectionTitle: Act I · The Place
hide: true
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
class: course-intro
section: act-1
sectionTitle: Act I · The Place
hide: true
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
section: act-1
sectionTitle: Act I · The Place
hide: true
---
# The Earth faces global challenges

<div class="intro-challenges">
  <figure><img src="./figures/course-introduction/image3.gif" alt="Animated satellite time series of urban expansion" /><figcaption>Urbanization</figcaption></figure>
  <img class="intro-earth" src="./figures/course-introduction/image5.png" alt="The Earth viewed from space" />
  <figure><img src="./figures/course-introduction/image4.gif" alt="Animated satellite time series of deforestation" /><figcaption>Deforestation</figcaption></figure>
</div>

<div class="intro-message"><strong>We need large-scale measurements of our environment</strong><br />tied to locations and coordinates.</div>

<div class="intro-credit">Images: Google Earth Engine Time Series Gallery · Adapted from the Open Earth Monitor talk, October 2026.</div>

<!--
Our planet is faced with global challenges.

Click: Rapid uncontrolled urbanization leads to urban heat islands and air pollution with direct impact on human health.

Click: Deforestation without limits leads to biodiversity loss and the collapse of entire ecosystems.

Click: We need to analyze geodata at large scale to make informed decisions early, on the right policies that impact biodiversity, food security, human health and livelihoods.

End of Act I: we need large-scale measurements of our environment, tied to locations and coordinates. (Previous on-slide message: "We need to analyze geodata at large scale – to inform policies on biodiversity, food security, human health, and livelihoods.")

Source: DETECT_Land_and_Climate_Seminar.pptx, slide 3 (notes); why_need_representations.pptx, slide 1. Original GIFs retained.
-->

---
class: course-intro
section: act-3
sectionTitle: Act III · The Flood
hide: true
---
# Deep learning models learn to ignore clouds

<div class="selfatt">
  <div class="selfatt-col">
    <div class="selfatt-head">Computer vision · video</div>
    <img class="selfatt-video" src="./figures/act3/sam2-tracking.webp" alt="Animation: in a video of a person juggling a football, a click selects the ball and then the person; SAM 2 outlines both and keeps the outlines on them in every frame as they move." />
    <div class="selfatt-label">One click selects the ball or the person – SAM 2 then follows them through every frame, attending to earlier frames</div>
  </div>
  <div class="selfatt-col">
    <div class="selfatt-head">Crop type mapping · satellite time series</div>
    <div class="selfatt-crop">
      <img class="selfatt-fields" src="./figures/act3/denethor-sample.webp" alt="Animation: daily satellite images of farmland over one year, fields changing colour through the seasons" />
      <div class="selfatt-label">Daily images of cropland: every field becomes a time series – with clouds in between</div>
    </div>
    <img src="./figures/act3/self-attention-clouds.webp" alt="Animation: a raw Sentinel-2 time series with 13 bands and many cloud peaks; below it, attention lines from three attention heads connect each time step to a few selected observations – mostly cloud-free ones in the valleys of the curves, while the cloudy peaks are skipped." />
    <div class="selfatt-label">↑ Self-attention picks the cloud-free observations and skips the cloudy peaks</div>
  </div>
</div>

<div class="intro-credit">Ravi, N., et al. (2025). SAM 2: Segment Anything in Images and Videos. <em>ICLR 2025</em>. · Rußwurm, M., &amp; Körner, M. (2020). Self-attention for raw optical satellite time series classification. <em>ISPRS Journal of Photogrammetry and Remote Sensing</em>, 169, 421–435. <a href="https://doi.org/10.1016/j.isprsjprs.2020.06.006">doi:10.1016/j.isprsjprs.2020.06.006</a> · Animation: DENETHOR (Kondmann et al., 2021)</div>

<style>
.selfatt { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; margin: 12px -24px 0 -30px; align-items: start; }
.selfatt-head { font-size: .85rem; font-weight: 700; color: var(--bonn-blue, #00457c); padding-bottom: 4px; margin-bottom: 8px; border-bottom: 2px solid var(--bonn-blue, #00457c); }
.course-intro .selfatt img { display: block; width: 100%; height: auto; }
.course-intro .selfatt img.selfatt-video { border-radius: 8px; }
.selfatt-crop { display: flex; gap: 12px; align-items: center; margin-bottom: 6px; }
.course-intro .selfatt img.selfatt-fields { flex: 0 0 120px; width: 120px; height: 120px; border-radius: 6px; }
.selfatt-label { font-size: .64rem; font-weight: 700; color: var(--bonn-text, #333); margin: 4px 0; line-height: 1.3; }
</style>

<!--
Remember the messy raw data from the end of Act II: clouds everywhere. Classic approaches first had to remove clouds with hand-made rules and filters. A deep learning model can learn to deal with them by itself.

Right (crop type mapping): daily images of cropland – every field becomes a time series. Below: the raw Sentinel-2 time series of one field – all 13 bands over one year, cloudy observations included (the peaks).
Bottom: the self-attention mechanism of the model. Each line shows which observations the model pays attention to; the animation cycles through three attention heads. The model focuses on a few informative, cloud-free observations in the "valleys" of the curves – and largely skips the cloudy peaks. Nobody told it what a cloud is; it learned this from the labelled examples alone.

Left (computer vision, start here): SAM 2 (Meta, 2024): one click on the ball, one click on the person – and the model outlines both and follows them frame by frame through the video. An attention mechanism over the previous frames tells it what to follow, even when the ball moves fast or is partly hidden. The same kind of attention that lets our crop model skip clouds.

Say: We did not teach the model what clouds are – it learned by itself that they do not help to recognise a crop. The same principle lets video models follow a person through a scene.
-->
