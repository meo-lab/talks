---
addons:
  - "../"
download: true
exportFilename: slides
export:
  waitUntil: load
  wait: 1000
  timeout: 120000
title: Neural Earth Fields Hackathon
author: Marc Rußwurm, Jürgen Gall, Jürgen Kusche, Konstantin Klemmer, Alistair Francis, Isaac Corley, Kyle Gao, Arjun Rao, Gabrielė Tijūnaitytė, Sawssen Hannachi, Sirui Hu
event: NEF Hackathon 2026
date: 2026-12-07
license: CC BY-NC 4.0
lang: en
defaults:
  layout: bonn-content
layout: bonn-cover
home: ../
---

<div class="hero">
  <div class="hero-kicker">Benchmark &amp; Hackathon</div>
  <h1 class="hero-title">Neural<br>Earth Fields</h1>
  <img class="hero-globes" src="./figures/nef-globes.webp" alt="Four globes in a row, linked by flowing blue light: a satellite view of the Earth, the Earth under a coordinate grid, the Earth as coloured points, and the Earth as a glowing neural network" />
  <p class="hero-tag">Learning continuous representations of our planet.</p>
  <div class="hero-pills">
    <span>7–8 December 2026</span><span>University of Bonn</span><span>24-hour overnight sprint</span><span>6 teams</span><span>English</span>
    <a class="hero-btn" href="https://huggingface.co/spaces/taylor-geospatial/neural-earth-fields-competition" target="_blank" rel="noopener noreferrer">Competition submission ↗</a>
  </div>
  <div class="hero-authors">
    <span class="ca-lead">Marc Rußwurm</span> <span>Jürgen Gall</span> <span>Jürgen Kusche</span> <span>Konstantin Klemmer</span> <span>Alistair Francis</span> <span>Isaac Corley</span> <span>Kyle Gao</span> <span>Arjun Rao</span> <span>Gabrielė Tijūnaitytė</span> <span>Sawssen Hannachi</span> <span>Sirui Hu</span>
  </div>
  <div class="hero-affils"><span>University of Bonn</span> <span>University College London</span> <span>Asterisk Labs</span> <span>Taylor Geospatial</span> <span>Aalto University</span> <span>University of British Columbia</span></div>
</div>

<style>
/* light, Uni Bonn version of the neuralearthfields.github.io hero */
:global(.bonn-cover-layout) { background: #ffffff !important; }
:global(.bonn-cover-layout .bonn-cover-panel) { position: static !important; width: auto !important; min-height: 0 !important; padding: 0 !important; background: transparent !important; }
.hero { position: absolute; inset: 0; }
.hero-kicker { position: absolute; left: 56px; top: 40px; font-size: .74rem; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: var(--bonn-blue, #00457c); }
.hero-kicker::before { content: ""; display: inline-block; width: 26px; height: 4px; margin-right: 10px; vertical-align: middle; background: var(--bonn-yellow, #fcba00); }
.bonn-cover-panel h1.hero-title { position: absolute; left: 52px; top: 62px; margin: 0; font-size: 4.3rem; font-weight: 800; line-height: .98; letter-spacing: -.03em; text-transform: none; color: var(--bonn-blue, #00457c); z-index: 2; }
.hero-globes { position: absolute; left: 420px; top: 64px; width: 540px; height: auto; z-index: 1; pointer-events: none; }
.hero-tag { position: absolute; left: 56px; top: 258px; margin: 0; font-size: 1.15rem; color: var(--bonn-muted, #5f625f); }
.hero-pills { position: absolute; left: 56px; top: 298px; width: 860px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.hero-pills span { padding: 3px 12px; border: 1.5px solid #d3dbe3; border-radius: 999px; background: #f3f6f9; font-size: .66rem; color: var(--bonn-text, #333); }
.hero-btn { margin-left: 8px; padding: 5px 14px; border-radius: 6px; background: var(--bonn-yellow, #fcba00); color: var(--bonn-blue, #00457c) !important; font-size: .68rem; font-weight: 700; text-decoration: none; border-bottom: none !important; }
.hero-authors { position: absolute; left: 56px; top: 350px; width: 560px; font-size: .74rem; line-height: 1.55; font-weight: 600; color: #4b5563; }
.hero-authors span, .hero-affils span { white-space: nowrap; }
.hero-authors span:not(:last-child)::after { content: " ·"; font-size: .74rem; font-weight: 400; color: #9ca3af; }
.hero-authors .ca-lead { font-size: .95rem; color: var(--bonn-blue, #00457c); }
.hero-affils { position: absolute; left: 56px; top: 400px; width: 560px; font-size: .58rem; line-height: 1.4; color: #6b7280; }
.hero-affils span:not(:last-child)::after { content: " ·"; }
</style>

<!--
Welcome.
-->

---
class: course-intro
---
# Thank You to Our Sponsors and Supporters

<div class="ty-label ty-l1">Financial sponsors</div>
<div class="ty-row ty-r1">
  <div class="ty-card"><img src="./figures/sponsors/tra-modelling.webp" alt="TRA Modelling – University of Bonn" /></div>
  <div class="ty-card"><img src="./figures/sponsors/asterisk-labs.png" alt="Asterisk Labs" /></div>
  <div class="ty-card"><img src="./figures/sponsors/asterisk-labs_1.png" alt="Earth Compress" /></div>
  <div class="ty-card"><img src="./figures/sponsors/taylor-geospatial.svg" alt="Taylor Geospatial" /></div>
</div>

<div class="ty-label ty-l2">Supporters</div>
<div class="ty-row ty-r2">
  <div class="ty-card"><img src="./figures/sponsors/impulse.png" alt="IMPULSE House" /></div>
  <div class="ty-card"><img src="./figures/sponsors/uni-bonn.jpg" alt="University of Bonn" /></div>
  <div class="ty-card"><img src="./figures/sponsors/isprs.jpg" alt="ISPRS – information from imagery" /></div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.ty-label { position: absolute; left: 126px; font-size: .62rem; font-weight: 700; color: #ff7900; text-transform: uppercase; letter-spacing: .04em; }
.ty-l1 { top: 136px; }
.ty-l2 { top: 300px; }
.ty-row { position: absolute; left: 126px; width: 804px; height: 124px; display: grid; gap: 14px; }
.ty-r1 { top: 156px; grid-template-columns: repeat(4, 1fr); }
.ty-r2 { top: 320px; grid-template-columns: repeat(3, 1fr); }
.ty-card { display: flex; align-items: center; justify-content: center; padding: 16px 20px; border: 1.5px solid var(--bonn-blue, #00457c); border-radius: 10px; background: #fff; }
.ty-card img { max-width: 100%; max-height: 84px; object-fit: contain; }
</style>

<!--
Before we start: a big thank you to the people who made this possible.
Financial sponsors: TRA Modelling (University of Bonn), Asterisk Labs and Earth Compress, and Taylor Geospatial.
Supporters: IMPULSE House, the University of Bonn and ISPRS.
-->

---
class: course-intro
---
# Neural Earth Fields Hackathon in Bonn

<p class="nef-facts"><strong>Benchmark &amp; Hackathon</strong> · 7–8 December 2026 · University of Bonn · 24-hour sprint · <a href="https://neuralearthfields.github.io" target="_blank" rel="noopener noreferrer">neuralearthfields.github.io</a></p>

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
.nef-facts { margin: -2px 0 10px; font-size: .78rem; color: var(--bonn-text, #333); }
.nef-facts strong { color: #ff7900; }
.nef-stage { position: absolute; left: 128px; right: 50px; top: 160px; bottom: 96px; }
.nef-sponsors { position: absolute; left: 128px; right: 180px; bottom: 30px; height: 60px; box-sizing: border-box; display: flex; align-items: center; gap: 18px; padding: 0 16px; border-radius: 10px; background: #f3f6f9; }
.nef-sp-group { display: flex; flex-direction: column; gap: 3px; }
.nef-sp-logos { display: flex; align-items: center; gap: 16px; }
.nef-sp-sep { align-self: stretch; width: 1.5px; margin: 8px 0; background: #d3dbe3; }
.nef-sponsors-label { font-size: .56rem; font-weight: 700; color: #ff7900; white-space: nowrap; text-transform: uppercase; letter-spacing: .04em; }
.course-intro .nef-sponsors img { height: 28px; width: auto; mix-blend-mode: multiply; }
.nef-sponsor-pair { display: flex; align-items: center; gap: 6px; }
.course-intro .nef-sponsor-pair img { height: 28px; }
.nef-sponsor-pair small { font-size: .5rem; line-height: 1.25; color: var(--bonn-text, #333); }
</style>

<!--
Main sponsors: TRA Modelling (University of Bonn), Taylor Geospatial, and Asterisk Labs through Earth Compress. Technical sponsors: University of Bonn, MEO Lab, ISPRS and IMPULSE House.

Twelve excellent early-career researchers from across Europe – and one from Colombia – in Bonn for the Neural Earth Fields benchmark and hackathon: a 24-hour overnight sprint, six teams, learning continuous representations of our planet.
Hover over a participant card or a dot on the map: their line to Bonn lights up. Tromsø, Uppsala, Paris, Liège, Leuven, Genoa, Salzburg, Berlin, Münster, Osnabrück, Bonn – and Santander in Colombia.
The map also shows where our mentors come from: London, Espoo, Vancouver – and Bonn.
-->

---
class: course-intro
---

# Our Mentors

<div class="mt-cards">
  <div class="mt-card">
    <img src="./figures/mentors/konstantin-klemmer.jpg" alt="Portrait of Konstantin Klemmer" />
    <div class="mt-name">Konstantin Klemmer</div>
    <div class="mt-aff">University College London &amp; LGND</div>
    <div class="mt-tags"><span>location encoders</span><span>Earth embeddings</span></div>
    <p>Expert in location encoders, Earth embeddings and <strong>geospatial representations</strong>.</p>
  </div>
  <div class="mt-card">
    <img src="./figures/mentors/alistair-francis.jpg" alt="Portrait of Alistair Francis" />
    <div class="mt-name">Alistair Francis</div>
    <div class="mt-aff">Asterisk Labs · Earth Compress PI</div>
    <div class="mt-tags"><span>compression</span><span>data formats</span></div>
    <p>Expert in <strong>compression</strong> and efficient representation of geospatial data, in data formats and in embeddings.</p>
  </div>
  <div class="mt-card">
    <img src="./figures/mentors/arjun-rao.jpg" alt="Portrait of Arjun Rao" />
    <div class="mt-name">Arjun Rao</div>
    <div class="mt-aff">University of British Columbia &amp; Pioneer Centre for AI, Copenhagen</div>
    <div class="mt-tags"><span>positional encodings</span><span>location encoders</span></div>
    <p>Expert in <strong>positional encodings</strong>, location encoder models and geospatial embeddings.</p>
  </div>
  <div class="mt-card">
    <img src="./figures/mentors/kyle-gao.jpg" alt="Portrait of Kyle Gao" />
    <div class="mt-name">Kyle Gao</div>
    <div class="mt-aff">Aalto University</div>
    <div class="mt-tags"><span>INRs</span><span>3D scenes</span><span>vision</span></div>
    <p>Expert in <strong>INRs for 3D scene modelling</strong> and computer vision: transferring functional models of 3D scenes to the Earth.</p>
  </div>
</div>

<div class="intro-credit mt-credit">Photos: <a href="https://neuralearthfields.github.io" target="_blank" rel="noopener noreferrer">neuralearthfields.github.io</a></div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.mt-cards { position: absolute; left: 126px; top: 140px; width: 770px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.mt-card { height: 286px; box-sizing: border-box; padding: 18px 14px 14px; border-radius: 20px; background: #eef3f9; display: flex; flex-direction: column; align-items: center; text-align: center; }
.course-intro .mt-card img { display: block; width: 84px; height: 84px; border-radius: 50%; object-fit: cover; border: 3px solid var(--bonn-yellow, #f2c300); margin-bottom: 10px; }
.mt-name { font-size: .88rem; font-weight: 700; line-height: 1.2; color: var(--bonn-blue, #00457c); }
.mt-aff { min-height: 30px; margin-top: 3px; font-size: .56rem; line-height: 1.3; color: var(--bonn-muted, #5f625f); }
.mt-tags { display: flex; flex-wrap: wrap; justify-content: center; align-content: flex-start; gap: 4px; min-height: 42px; margin: 8px 0 4px; }
.mt-tags span { padding: 1px 7px; border-radius: 999px; background: var(--bonn-blue, #00457c); color: #fff; font-size: .5rem; font-weight: 600; line-height: 1.6; }
.mt-card p { margin: 0; font-size: .64rem; line-height: 1.4; color: var(--bonn-text, #333); }
.mt-card p strong { color: var(--bonn-blue, #00457c); }
.course-intro .intro-credit { position: absolute; left: 72px; right: 100px; bottom: 42px; font-size: .54rem; line-height: 1.3; color: #666; }
.mt-credit { left: 126px !important; }
.mt-credit a { color: var(--bonn-blue, #00457c); }
</style>

<!--
Four mentors are with us through the night – each brings a different angle on the same question.
Konstantin Klemmer, UCL and LGND: location encoders, Earth embeddings and geospatial representations – he co-developed SatCLIP, which we saw earlier.
Alistair Francis, Asterisk Labs and PI of Earth Compress: compression and efficient representation of geospatial data – in data formats and in embeddings. Ask him when you think about parameter efficiency.
Arjun Rao, University of British Columbia and the Pioneer Centre for AI in Copenhagen: positional encodings, location encoder models and geospatial embeddings.
Kyle Gao, Aalto University: implicit neural representations for 3D scene modelling and computer vision – inspiration from vision, transferring functional models of 3D scenes to the Earth.
-->

---
class: course-intro
---
# The Neural Earth Fields Team

<img class="grp-photo" src="./figures/photos/group.webp" alt="Group photo of all hackathon participants and mentors in front of the yellow baroque facade of the Poppelsdorfer Schloss in Bonn" />

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.grp-photo { position: absolute; left: 126px; top: 128px; width: 806px; height: 360px; object-fit: cover; object-position: center 72%; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,.18); }
</style>

<!--
Participants and mentors together in front of the Poppelsdorfer Schloss.
-->

---
class: course-intro
---
# The Hackathon in Pictures

<div class="ph-grid">
  <img class="ph-big" src="./figures/photos/talk.webp" alt="A mentor presents a slide on implicit vs explicit representations to seated participants" />
  <img src="./figures/photos/room-day.webp" alt="Participants work on laptops at tables arranged in a U in a vaulted seminar room" />
  <img src="./figures/photos/lounge.webp" alt="A team discusses in a lounge, seen through glass-panelled doors" />
  <img src="./figures/photos/night-1.webp" alt="Teams keep coding late in the evening under a large chandelier" />
  <img src="./figures/photos/night-2.webp" alt="Participants at laptops around white tables during the night" />
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.ph-grid { position: absolute; left: 126px; top: 128px; width: 806px; height: 300px; display: grid; grid-template-columns: 400px 199px 199px; grid-template-rows: 146px 146px; gap: 8px; }
.ph-grid img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,.18); }
.ph-grid .ph-big { grid-row: span 2; }
</style>

<!--
A few impressions from the 24 hours: mentor talks, team work in the seminar room and the lounge, and the long night of submissions.
-->

---
class: course-intro
---
# Leaderboard: A Night of Submissions

<LeaderboardRace />

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
</style>

<!--
The public leaderboard of the competition over time – both awards side by side.
Press the orange Play button (or drag the slider) to replay the night: every submission appears at the time it was made, new ones pulse, the large dots are each team's best so far, and the leader is outlined and labelled.
Left – Most Efficient Overfitter: errors E against size P (both log scales); exact fits (E = 0) land in the green strip at the bottom. The dotted curves join points of equal score S = P + E²: the leader touches the dark one, the fainter ones are 10× and 100× worse.
Right – Overparameterized Interpolator: accuracy on the held-out points against size P; the line marks the best accuracy so far.
Data: public leaderboard of huggingface.co/spaces/taylor-geospatial/neural-earth-fields-competition; refresh with `node scripts/leaderboard/fetch.mjs`. Times shown in Bonn time (CET).
-->

---
class: course-intro
---
# Let's Explore the World – GeoGuessr

<div class="pp">
  <div v-click="2" class="pp-line " style="left:374px;top:368px;width:310px;height:4px;--c:var(--bonn-blue)"></div>
  <div v-click="2" class="pp-line " style="left:680px;top:306px;width:4px;height:66px;--c:var(--bonn-blue)"></div>
  <div v-click="2" class="pp-line pp-arrow-right" style="left:680px;top:306px;width:20px;height:4px;--c:var(--bonn-blue)"></div>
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
  <div v-click="2" class="pp-icon" style="left:473px;top:294px;width:111px;height:66px;background:#fff;"><carbon-view /></div>
  <div v-click="2" class="pp-label" style="left:484px;top:378px;width:90px;height:28px;">Vision</div>
  <div v-click="1" class="pp-geo" style="left:714px;top:220px;width:190px;height:120px;"><span>Geolocalization</span><img src="./figures/geoguessr-logo.png" alt="GeoGuessr logo" /></div>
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
Let's dissect what Trevor Rainbolt is doing – two things at once.
Top (blue) – vision: he looks at the image – Poppelsdorfer Schloss from above – and sees concepts: a palace with a round courtyard, formal gardens, a moat and a tree-lined avenue, large old buildings.
Bottom (yellow) – mental mapping or context: he compares what he sees with his memory and intuition of places: a baroque palace from the 18th century, in a German university town in the Rhineland, a mid-sized city.
Where both come together – that is the answer: Bonn, Poppelsdorfer Schloss. (The same place as at the very beginning of the talk.)
Next slide: we can teach exactly this to AI models.
-->


---
class: course-intro
---
# Remote Sensing FMs Are Trained to Answer:

<div class="objective">
  <div class="objective-col">
    <div class="objective-head"><br /><strong>What is under this mask?</strong></div>
    <div class="objective-img">
      <img src="./figures/act3/city-aerial.webp" alt="Aerial image of a European city centre with a yellow square masking part of it" />
      <div class="objective-mask">?</div>
    </div>
    <div class="objective-level">which extracts low-level features</div>
    <div class="objective-chips"><span>“regular city blocks”</span><span>“gabled roofs”</span><span>“dense housing”</span></div>
    <p class="objective-note">Masked auto-encoding – borrowed from language and computer vision</p>
  </div>
  <div v-click class="objective-col">
    <div class="objective-head">RSFMs are outperformed by<br /><strong>simple supervised baselines</strong></div>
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
.objective { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin: 4px -20px 0; }
.objective-col { display: flex; flex-direction: column; align-items: center; }
.objective-head { text-align: center; font-size: .9rem; line-height: 1.35; color: var(--bonn-text, #333); margin-bottom: 8px; }
.objective-head strong { font-size: 1.15rem; color: var(--bonn-blue, #00457c); }
.objective-img { position: relative; width: 255px; height: 249px; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,.2); }
.course-intro .objective-img img { display: block; width: 100%; height: 100%; }
.objective-mask { position: absolute; left: 32.5%; top: 32.3%; width: 36.8%; height: 37.7%; background: var(--bonn-yellow); display: flex; align-items: center; justify-content: center; font-size: 2.6rem; font-weight: 700; color: #fff; }
.objective-outline { position: absolute; inset: 0; width: 100%; height: 100%; }
.objective-outline polyline { fill: none; stroke: var(--bonn-yellow); stroke-width: 6; stroke-dasharray: .1 11; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.objective-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 10px; }
.objective-chips span { white-space: nowrap; padding: 3px 8px; border-radius: 12px; background: #f3f6f9; font-size: .68rem; color: var(--bonn-text, #333); }
.objective-note { margin: 6px 0 0; font-size: .62rem; color: var(--bonn-muted, #666); }
.objective-level { margin-top: 10px; font-size: .72rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
.objective-level + .objective-chips { margin-top: 4px; }
</style>

<!--
My take on why geospatial foundation models fail: we don't use geospatial training objectives.

Left: most foundation models today learn by masked auto-encoding – an idea borrowed from language models and computer vision. You hide part of an image and ask the model: what is under this mask? But look at this city: you can guess very accurately what is under the mask – regular city blocks, gabled roofs, dense housing – just the same as in the neighbourhood. The model learns simple, low-level concepts.
Click – right: and the benchmarks show it. PANGAEA compared 14 models on 11 datasets – floods, burn scars, crops, land cover, biomass. With full training labels, a plain UNet – 15 million parameters, trained from scratch, no pretraining – is among the top two on 6 of 11 datasets, more than any foundation model. Best foundation model, Scale-MAE: 3. The authors: foundation models "do not consistently outperform supervised models". On AI4SmallFarms the UNet reaches 46 mIoU, the best foundation model 27.
Fair caveat: with only 10% of the labels, CROMA leads (top-2 on 6) and the UNet drops to 2 – pretraining helps when labels are scarce. But the big promise does not hold yet.
-->

---
class: course-intro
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
Let's dissect what Trevor Rainbolt is doing – two things at once.
Top (blue) – vision: he looks at the image – Poppelsdorfer Schloss from above – and sees concepts: a palace with a round courtyard, formal gardens, a moat and a tree-lined avenue, large old buildings.
Bottom (yellow) – mental mapping or context: he compares what he sees with his memory and intuition of places: a baroque palace from the 18th century, in a German university town in the Rhineland, a mid-sized city.
Where both come together – that is the answer: Bonn, Poppelsdorfer Schloss. (The same place as at the very beginning of the talk.)
Next slide: we can teach exactly this to AI models.
-->


---
class: course-intro
hide: true
---
# But If We Ask Instead:

<div class="objective">
  <div class="objective-col">
    <div class="objective-head"><br /><strong>What makes this place unique?</strong></div>
    <div class="objective-img">
      <img src="./figures/act3/city-aerial.webp" alt="The same aerial image with a dotted yellow line tracing the zigzag outline of the old star fortress around the city centre" />
      <svg v-click="1" class="objective-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="83.6,100 73.5,84.6 52.8,79.6 45.7,64.4 24.6,54.4 37.1,34.5 37.2,28.1 37.2,21.7 37.3,15.3 51.1,7.1 54.5,2.1" /></svg>
    </div>
    <div v-click="1" class="objective-level">high-level knowledge</div>
    <div class="objective-chips"><span>“European city layout”</span><span v-click="1">“star fortress”</span><span v-click="1">“&gt; 300 years old”</span></div>
  </div>
  <div v-click="2" class="objective-col">
    <div class="objective-head">This is more analogous to language, where we ask:<br /><strong>“… and the detective is <span class="mask-tok">&lt;mask&gt;</span>”</strong></div>
    <div class="objective-img act4-video">
      <video src="./figures/sutskever-next-word.mp4" poster="./figures/sutskever-next-word-poster.jpg" playsinline preload="auto" aria-label="YouTube short: Ilya Sutskever explains next-word prediction with the example of a detective novel"
        @click="e => { const v = e.currentTarget; if (v.paused) v.play(); else v.pause(); }"
        @play="e => e.currentTarget.parentElement.classList.add('is-playing')"
        @pause="e => e.currentTarget.parentElement.classList.remove('is-playing')"
        @ended="e => e.currentTarget.parentElement.classList.remove('is-playing')"></video>
      <button class="act4-play" type="button" aria-label="Play video" @click="e => { const v = e.currentTarget.parentElement.querySelector('video'); v.muted = false; v.currentTime = v.ended ? 0 : v.currentTime; v.play(); }"><carbon-play-filled-alt /> Play</button>
    </div>
    <p class="objective-note vid-credit">Original interview: Ilya Sutskever &amp; Jensen Huang, NVIDIA GTC 2023 (<a href="https://resources.nvidia.com/en-us-summer-of-learning-for-students/gtcspring23-s52092" target="_blank" rel="noopener noreferrer">session S52092</a>)<br />YouTube Short: <a href="https://www.youtube.com/shorts/c2UGZmmgd0g" target="_blank" rel="noopener noreferrer">youtube.com/shorts/c2UGZmmgd0g</a></p>
  </div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.objective { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin: 4px -20px 0; }
.objective-col { display: flex; flex-direction: column; align-items: center; }
.objective-head { text-align: center; font-size: .9rem; line-height: 1.35; color: var(--bonn-text, #333); margin-bottom: 8px; }
.objective-head strong { font-size: 1.15rem; color: var(--bonn-blue, #00457c); }
.objective-img { position: relative; width: 255px; height: 249px; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,.2); }
.course-intro .objective-img img { display: block; width: 100%; height: 100%; }
.objective-mask { position: absolute; left: 32.5%; top: 32.3%; width: 36.8%; height: 37.7%; background: var(--bonn-yellow); display: flex; align-items: center; justify-content: center; font-size: 2.6rem; font-weight: 700; color: #fff; }
.objective-outline { position: absolute; inset: 0; width: 100%; height: 100%; }
.objective-outline polyline { fill: none; stroke: var(--bonn-yellow); stroke-width: 6; stroke-dasharray: .1 11; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.objective-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 10px; }
.objective-chips span { white-space: nowrap; padding: 3px 8px; border-radius: 12px; background: #f3f6f9; font-size: .68rem; color: var(--bonn-text, #333); }
.objective-note { margin: 6px 0 0; font-size: .62rem; color: var(--bonn-muted, #666); }
.objective-level { margin-top: 10px; font-size: .72rem; font-weight: 700; color: var(--bonn-blue, #00457c); }
.objective-level + .objective-chips { margin-top: 4px; }
.mask-tok { padding: 0 5px; border-radius: 4px; background: var(--bonn-yellow, #f2c300); color: #fff; }
.act4-video { background: #000; }
.act4-video video { display: block; width: 100%; height: 100%; object-fit: cover; cursor: pointer; }
.act4-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; align-items: center; gap: 8px; padding: 10px 20px; border: 0; border-radius: 999px; background: var(--bonn-yellow); color: var(--bonn-blue); font-size: 1rem; font-weight: 700; cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,.3); transition: opacity .2s, transform .2s; }
.act4-play:hover { transform: translate(-50%, -50%) scale(1.05); }
.act4-video.is-playing .act4-play { opacity: 0; pointer-events: none; }
.vid-credit { text-align: center; line-height: 1.35; margin-top: 8px; font-size: .54rem; }
.vid-credit a { color: inherit; border-bottom: 1px solid currentColor; }
</style>

<!--
My take on why geospatial foundation models fail: we don't use geospatial training objectives.

Left: most foundation models today learn by masked auto-encoding – an idea borrowed from language models and computer vision. You hide part of an image and ask the model: what is under this mask? But look at this city: you can guess very accurately what is under the mask – regular city blocks, gabled roofs, dense housing – just the same as in the neighbourhood. The model learns simple, low-level concepts.
Click – right: we should ask a different question: what makes this place unique? Here: a European city layout, the zigzag outline of an old star fortress (the dotted line), more than 300 years old. That is the kind of knowledge that makes a place a place – and that we need a model to learn. We need a new way of thinking, from first principles.
-->

---
class: course-intro
---
# SatCLIP: Learn a Mental Map of Unique Places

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
hide: true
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
---
# Computer Vision Is Solved
## We can extract descriptive patterns in pixel embeddings

<div class="pp">
  <div class="pp-line pp-arrow-right" style="left:415px;top:274px;width:127px;height:4px;--c:var(--bonn-blue)"></div>
  <img src="./figures/dino/rocks.webp" alt="Still frame from the GeoGuessr video: rocky ground, green bushes and trees, and shallow water in front" style="left:125px;top:164px;width:290px;height:221px;object-fit:cover;border-radius:6px;box-shadow:0 2px 10px rgba(0,0,0,.2);" />
  <div class="pp-enc pp-enc-sm" style="left:428px;top:222px;width:106px;height:108px;background:var(--bonn-blue);"><carbon-view /><span>Vision<br />Encoder</span></div>
  <div class="pp-dino" style="left:560px;top:164px;width:290px;height:249px;"><DinoSimilarity /></div>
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
Click (or drag) on a rock: every patch the model considers similar lights up in yellow – all the rocks, including the single rock in the water. The slider sets the similarity threshold. "PCA" / "Photo" switch back.
These are the concepts – rocks, vegetation, water – that the mental map then has to connect to places.
-->

---
class: course-intro
hide: true
---
# Remote Sensing Borrows from Vision
## We can embed pixel locations into Earth embeddings

<div class="pp">
  <div class="pp-line pp-arrow-right" style="left:365px;top:274px;width:127px;height:4px;--c:var(--bonn-blue)"></div>
  <img src="./figures/dino/bonn-s2.webp" alt="Sentinel-2 true-colour image of Bonn-Poppelsdorf, 19 June 2025: houses, streets, parks and the Botanic Garden" style="left:125px;top:156px;width:240px;height:240px;object-fit:cover;image-rendering:pixelated;border-radius:6px;box-shadow:0 2px 10px rgba(0,0,0,.2);" />
  <div class="pp-enc pp-enc-sm" style="left:378px;top:222px;width:106px;height:108px;background:var(--bonn-blue);"><carbon-view /><span>Vision<br />Encoder</span></div>
  <div class="pp-dino" style="left:510px;top:156px;width:240px;height:268px;"><DinoSimilarity name="bonn-s2" /></div>
</div>

<div class="intro-credit" style="left:72px;right:120px;">Image: Copernicus Sentinel-2, Bonn-Poppelsdorf, 19 June 2025 (true colour, 160 × 160 pixels of 10 m) · Image encoder: DINOv2 with registers, ViT-B/14 (Oquab et al., TMLR 2024; Darcet et al., ICLR 2024) · colours: first three principal components of the patch embeddings</div>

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
Interactive – works offline (data is in the slide, about 0.3 MB).
The same vision encoder (DINOv2), now on a Sentinel-2 satellite image of Bonn-Poppelsdorf (1.6 × 1.6 km). DINOv2 was trained on ordinary photos, not on satellite images – still, its patch embeddings separate built-up areas, streets, trees and parks.
Click (or drag) on a park or a block of houses: every patch the model considers similar lights up in yellow. The slider sets the similarity threshold. "PCA" / "Photo" switch back.
-->

---
class: course-intro
hide: true
---
# Remote Sensing Foundation Models (RSFMs)
## are multi-modal vision models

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
Turning point of the play – the parallel to the internet.

For 15 years and more, we humans collected text and images on the internet – and for a long time, most of it was just lying there, used by search engines, not "understood". Then large AI models like ChatGPT and Claude learned from all of it – without anyone labelling the data by hand. That is what made them so powerful.
Click: Our planet has the same kind of archive: more than twenty years of satellite images of every place on Earth. But we use it piece by piece, study by study, with expert labels. A model that learns from all of it – a ChatGPT for our planet – does not exist yet. Technologically, it should be possible.
Click: The question is: how could such a model learn, without an expert labelling every image? The answer comes from a game.
-->

---
class: course-intro
---

# Our Mission: Fit the Earth into a Neural Network

<div class="ms-lead">Find the <strong>location encoder architecture</strong> that stores a geospatial field <strong>implicitly in its weights</strong> – at <strong>high resolution</strong>, with <strong>as few parameters as possible</strong> – and <strong>interpolates</strong> it continuously between observations.</div>

<div class="ms-pipe">
  <div class="ms-in"><carbon-location-filled /><span><strong>Location</strong><br>(longitude, latitude)</span></div>
  <div class="ms-arrow" aria-hidden="true"></div>
  <div class="ms-enc"><carbon-map /><span>Location encoder<br><em>neural field f<sub>θ</sub></em></span></div>
  <div class="ms-arrow" aria-hidden="true"></div>
  <div class="ms-out"><carbon-earth /><span><strong>Field value</strong><br>land cover, at any point on Earth</span></div>
</div>

<div class="ms-cards">
  <div class="ms-card"><div class="ms-ct"><carbon-zoom-in /> High resolution</div><p>Reconstruct fine spatial detail, not a smoothed-out summary of the planet.</p></div>
  <div class="ms-card"><div class="ms-ct"><carbon-meter /> Parameter efficient</div><p>Store the field in <strong>as few weights</strong> as possible: quality <em>per parameter</em> counts.</p></div>
  <div class="ms-card"><div class="ms-ct"><carbon-chart-line-smooth /> Continuous</div><p>Query any coordinate and <strong>interpolate</strong> between observed locations.</p></div>
</div>

<div class="ms-not"><carbon-information /><span><strong>Not about embeddings.</strong> A high-resolution neural field can later <em>serve</em> as an embedding – but here we look for the encoder that represents the data itself.</span></div>

<div class="intro-credit ms-credit"><carbon-link /> <a href="https://neuralearthfields.github.io" target="_blank" rel="noopener noreferrer">neuralearthfields.github.io</a> · Neural Earth Fields – Benchmark &amp; Hackathon: learning continuous representations of our planet</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.ms-lead { position: absolute; left: 126px; top: 134px; width: 770px; font-size: .95rem; line-height: 1.45; color: var(--bonn-text, #333); }
.ms-lead strong { color: var(--bonn-blue, #00457c); }
.ms-pipe { position: absolute; left: 126px; top: 210px; width: 770px; display: flex; align-items: center; gap: 12px; }
.ms-pipe svg { width: 26px; height: 26px; flex: none; }
.ms-in, .ms-out { display: flex; align-items: center; gap: 8px; font-size: .72rem; line-height: 1.3; color: var(--bonn-blue, #00457c); }
.ms-in { width: 170px; }
.ms-out { width: 220px; }
.ms-out span { color: var(--bonn-text, #333); }
.ms-out strong { color: var(--bonn-blue, #00457c); }
.ms-arrow { position: relative; flex: 1; height: 3px; background: var(--bonn-blue, #00457c); }
.ms-arrow::after { content: ""; position: absolute; right: -10px; top: 50%; transform: translateY(-50%); border: 6px solid transparent; border-left: 10px solid var(--bonn-blue, #00457c); }
.ms-enc { display: flex; align-items: center; gap: 8px; padding: 10px 26px 10px 16px; background: var(--bonn-yellow, #f2c300); color: var(--bonn-blue, #00457c); clip-path: polygon(0 0, 100% 18%, 100% 82%, 0 100%); font-size: .8rem; font-weight: 700; line-height: 1.25; }
.ms-enc em { font-weight: 400; font-size: .7rem; }
.ms-cards { position: absolute; left: 126px; top: 292px; width: 770px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.ms-card { padding: 14px 18px; border-radius: 18px; background: #eef3f9; }
.ms-ct { display: flex; align-items: center; gap: 6px; font-size: .9rem; font-weight: 700; color: var(--bonn-blue, #00457c); margin-bottom: 6px; }
.ms-ct svg { width: 18px; height: 18px; }
.ms-card p { margin: 0; font-size: .7rem; line-height: 1.4; color: var(--bonn-text, #333); }
.ms-card p strong { color: var(--bonn-blue, #00457c); }
.ms-not { position: absolute; left: 126px; top: 412px; width: 770px; box-sizing: border-box; display: flex; align-items: center; gap: 10px; padding: 8px 14px; border-left: 4px solid var(--bonn-yellow, #f2c300); background: #fffbea; font-size: .72rem; line-height: 1.4; color: var(--bonn-text, #333); }
.ms-not svg { width: 18px; height: 18px; flex: none; color: var(--bonn-blue, #00457c); }
.ms-not strong { color: var(--bonn-blue, #00457c); }
.course-intro .intro-credit { position: absolute; left: 72px; right: 100px; bottom: 42px; font-size: .54rem; line-height: 1.3; color: #666; }
.ms-credit { left: 126px !important; display: flex; align-items: center; gap: 4px; }
.ms-credit a { color: var(--bonn-blue, #00457c); }
</style>

<!--
So what is this hackathon about? Our mission, in one question from neuralearthfields.github.io: can we fit the Earth into a neural network?
Concretely: we are looking for the location encoder architecture – an implicit neural representation, a neural field – that takes longitude and latitude and returns the value of a geospatial field, here land cover, for any point on Earth.
Three things matter. High resolution: the model should reconstruct fine spatial detail. Parameter efficiency: store the field in as few weights as possible – quality per parameter counts. And continuity: query any coordinate and interpolate between the observed locations, as in the previous slide.
One thing this hackathon is not about: embeddings. A high-resolution neural field like this can later serve as an embedding for downstream tasks – but today we look for the encoder architecture that represents the data itself, at high resolution and efficiently.
-->

---
class: course-intro
---

# Hackathon Data: Land Cover

<div class="ld-sub">Land cover and the HEALPix grids</div>

<div class="ld-text">
  <h3>ESA WorldCover 2021</h3>
  <p>The source map has 10 m pixels and 11 land-cover classes. Class frequencies are uneven.</p>
  <h3>5 km training grid</h3>
  <p>5,504,940 labelled locations on the equal-area HEALPix grid. Use these labels to train and score reconstruction.</p>
  <h3>1 km reference grid</h3>
  <p>About 137 million locations in the finer HEALPix dataset. Use held-out 1 km locations to measure interpolation.</p>
</div>

<div class="ld-figs">
  <img src="./figures/data/worldcover-1km.webp" alt="World map of ESA WorldCover land-cover classes sampled at 1 km resolution, with a legend of 11 classes from tree cover to moss and lichen" />
  <img src="./figures/data/healpix-sampling.webp" alt="HEALPix sampling with 10,092 points, shown on a globe and in an Equal Earth projection: points are spread evenly over the sphere" />
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.ld-sub { position: absolute; left: 126px; top: 132px; font-size: .8rem; font-weight: 700; color: var(--bonn-blue, #00457c); text-transform: uppercase; letter-spacing: .04em; }
.ld-text { position: absolute; left: 126px; top: 172px; width: 375px; }
.ld-text h3 { margin: 0 0 4px; font-size: .95rem; font-weight: 700; line-height: 1.2; color: var(--bonn-blue, #00457c); }
.ld-text p { margin: 0 0 18px; font-size: .74rem; line-height: 1.45; color: var(--bonn-text, #333); }
.ld-figs { position: absolute; left: 530px; top: 136px; width: 330px; display: flex; flex-direction: column; gap: 8px; }
.ld-figs img { display: block; width: 100%; }
</style>

<!--
The data: ESA WorldCover 2021 – a global land-cover map with 10 m pixels and 11 classes. Some classes, like tree cover, are far more frequent than others.
We sample it on the equal-area HEALPix grid. The 5 km grid – about 5.5 million labelled locations – is what you train on and what reconstruction is scored on.
The finer 1 km grid has about 137 million locations; held-out 1 km locations measure how well your model interpolates.
-->

---
class: course-intro
---

# Hackathon Awards: Interpolate Efficiently and Effectively

<div class="aw">
  <div class="aw-card">
    <svg class="aw-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2 L46 24 L24 46 L2 24 Z" fill="var(--bonn-blue, #00457c)" /><path d="M24 15 L33 24 L24 33 L15 24 Z" fill="#fff" /></svg>
    <div class="aw-title">Most Efficient<br>Overfitter</div>
    <p>Lowest <strong>P + E²</strong> on the 5 km grid. P counts stored values and E counts mistakes.</p>
  </div>
  <div class="aw-card">
    <svg class="aw-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="none" stroke="var(--bonn-blue, #00457c)" stroke-width="5" /><circle cx="24" cy="24" r="7" fill="var(--bonn-blue, #00457c)" /></svg>
    <div class="aw-title">Overparameterized<br>Interpolator</div>
    <p>Fit every 5 km label. Highest accuracy on <strong>unseen 1 km points</strong> wins, with no size penalty.</p>
  </div>
  <div class="aw-card">
    <svg class="aw-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 0 C25.5 16 28 22.5 48 24 C28 25.5 25.5 32 24 48 C22.5 32 20 25.5 0 24 C20 22.5 22.5 16 24 0 Z" fill="var(--bonn-blue, #00457c)" /></svg>
    <div class="aw-title">Most Creative<br>Approach</div>
    <p>An <strong>ambitious, original idea</strong> that may not have worked out.</p>
  </div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.aw { position: absolute; left: 126px; top: 196px; width: 770px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.aw-card { height: 262px; padding: 24px 24px; border-radius: 28px; background: #eef3f9; box-sizing: border-box; }
.aw-icon { display: block; width: 40px; height: 40px; margin-bottom: 22px; }
.aw-title { font-size: 1.15rem; font-weight: 700; line-height: 1.2; color: var(--bonn-blue, #00457c); margin-bottom: 16px; }
.aw-card p { margin: 0; font-size: .8rem; line-height: 1.45; color: var(--bonn-text, #333); }
.aw-card p strong { color: var(--bonn-blue, #00457c); }
</style>

<!--
Three awards, all about interpolation – efficiently and effectively.
Most Efficient Overfitter: the lowest P + E² on the 5 km grid, where P counts the stored values and E the mistakes. Memorise the map with as few numbers as possible.
Overparameterized Interpolator: fit every 5 km label; the highest accuracy on unseen 1 km points wins, with no size penalty. This is the interpolating regime from the previous slide.
Most Creative Approach: an ambitious, original idea – even one that may not have worked out.
-->

---
class: course-intro
hide: true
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
class: course-intro
hide: true
---

# Hackathon Data: Land Cover

<div class="ld-sub">How we evaluate unseen locations</div>

<div class="ld-text">
  <h3>1 km interpolation</h3>
  <p>Predict land cover at held-out 1 km locations. Exclude any coordinates that coincide with the 5 km training points.</p>
  <h3>Random test-point design</h3>
  <p>The dataset proposal also describes equal-area random sampling and recording the distance to the nearest training point for filtering.</p>
  <h3>Nearest-neighbour baseline</h3>
  <p>Compare with the class of the nearest observed 5 km point. Distance to that point can help explain where models improve.</p>
</div>

<div class="ld-figs">
  <img src="./figures/data/random-test-points.webp" alt="Equal-area random sampling of 10,000 test points, shown on a globe and in an Equal Earth projection" />
  <img src="./figures/data/test-class-distribution.webp" alt="Bar chart of the class distribution of the test split: tree cover 884, grassland 603, bare/sparse 411, cropland 249, shrubland 195, water 123, moss/lichen 62, snow/ice 57, herbaceous wetland 46, built-up 23, mangroves 2; mean 241" />
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.ld-sub { position: absolute; left: 126px; top: 132px; font-size: .8rem; font-weight: 700; color: var(--bonn-blue, #00457c); text-transform: uppercase; letter-spacing: .04em; }
.ld-text { position: absolute; left: 126px; top: 172px; width: 375px; }
.ld-text h3 { margin: 0 0 4px; font-size: .95rem; font-weight: 700; line-height: 1.2; color: var(--bonn-blue, #00457c); }
.ld-text p { margin: 0 0 18px; font-size: .74rem; line-height: 1.45; color: var(--bonn-text, #333); }
.ld-figs { position: absolute; left: 530px; top: 136px; width: 330px; display: flex; flex-direction: column; gap: 8px; }
.ld-figs img { display: block; width: 100%; }
</style>

<!--
How we evaluate: predict land cover at held-out 1 km locations, excluding any that coincide with the 5 km training points.
Test points are drawn by equal-area random sampling; we record the distance to the nearest training point so we can filter and analyse by distance.
The test split is imbalanced – tree cover dominates, mangroves barely appear.
The reference is nearest neighbour: take the class of the closest 5 km point. Where your model beats it, and at what distance, tells us where it really interpolates.
-->

---
class: course-intro
---

# Let's Kick Off the Presentations

<div class="ko-teams">
  <div class="ko-team">
    <div class="ko-tn">Team 1</div>
    <div class="ko-pp">
      <div class="ko-p"><img src="./figures/participants/daniel-rodrigues-perazzo.jpg" alt="Daniel Rodrigues Perazzo" /><span>Daniel Rodrigues Perazzo</span></div>
      <div class="ko-p"><img src="./figures/participants/moritz-lucas.jpg" alt="Moritz Lucas" /><span>Moritz Lucas</span></div>
    </div>
  </div>
  <div class="ko-team">
    <div class="ko-tn">Team 2</div>
    <div class="ko-pp">
      <div class="ko-p"><img src="./figures/participants/andrea-federici.jpg" alt="Andrea Federici" /><span>Andrea Federici</span></div>
      <div class="ko-p"><img src="./figures/participants/ananda-krishnan.jpg" alt="Ananda Krishnan" /><span>Ananda Krishnan</span></div>
    </div>
  </div>
  <div class="ko-team">
    <div class="ko-tn">Team 3</div>
    <div class="ko-pp">
      <div class="ko-p"><img src="./figures/participants/dheeraj-parkash.jpg" alt="Dheeraj Parkash" /><span>Dheeraj Parkash</span></div>
      <div class="ko-p"><img src="./figures/participants/ana-dulcey.jpg" alt="Ana Gabriela Mantilla Dulcey" /><span>Ana Gabriela Mantilla Dulcey</span></div>
    </div>
  </div>
  <div class="ko-team">
    <div class="ko-tn">Team 4</div>
    <div class="ko-pp">
      <div class="ko-p"><img src="./figures/participants/sacha-lewin.jpg" alt="Sacha Lewin" /><span>Sacha Lewin</span></div>
      <div class="ko-p"><img src="./figures/participants/titus-top.jpg" alt="Titus Top" /><span>Titus Top</span></div>
    </div>
  </div>
  <div class="ko-team">
    <div class="ko-tn">Team 5</div>
    <div class="ko-pp">
      <div class="ko-p"><img src="./figures/participants/abhishek-singh.jpg" alt="Abhishek Singh" /><span>Abhishek Singh</span></div>
      <div class="ko-p"><img src="./figures/participants/jonathan-hecht.jpg" alt="Jonathan Hecht" /><span>Jonathan Hecht</span></div>
    </div>
  </div>
  <div class="ko-team">
    <div class="ko-tn">Team 6</div>
    <div class="ko-pp">
      <div class="ko-p"><img src="./figures/participants/frederick-schindlegger.jpg" alt="Frederick Schindlegger" /><span>Frederick Schindlegger</span></div>
      <div class="ko-p"><img src="./figures/participants/moa-sjoberg.jpg" alt="Moa Sjöberg" /><span>Moa Sjöberg</span></div>
    </div>
  </div>
</div>

<style>
.course-intro .bonn-content h1 { font-size: 1.85rem; margin-bottom: 18px; }
.ko-teams { position: absolute; left: 126px; top: 128px; width: 804px; height: 352px; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, 1fr); gap: 14px; }
.ko-team { display: flex; flex-direction: column; padding: 8px 10px 10px; border: 1.5px solid var(--bonn-blue, #00457c); border-radius: 10px; background: #f3f6f9; }
.ko-tn { font-size: .62rem; font-weight: 700; color: #ff7900; text-transform: uppercase; letter-spacing: .04em; }
.ko-pp { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; align-items: center; }
.ko-p { display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; }
.ko-p img { width: 76px; height: 92px; border-radius: 8px; object-position: center 25%; object-fit: cover; border: 2px solid #fff; box-shadow: 0 1px 5px rgba(0,0,0,.2); }
.ko-p span { font-size: .62rem; font-weight: 700; line-height: 1.2; color: var(--bonn-blue, #00457c); min-height: 2.4em; }
</style>

<!--
That is the science. Now to the practical side: the six teams of two.
Team 1: Daniel Rodrigues Perazzo & Moritz Lucas. Team 2: Andrea Federici & Ananda Krishnan. Team 3: Dheeraj Parkash & Ana Gabriela Mantilla Dulcey. Team 4: Sacha Lewin & Titus Top. Team 5: Abhishek Singh & Jonathan Hecht. Team 6: Frederick Schindlegger & Moa Sjöberg.
-->
