// Physically interpolated rotating Earth from DSCOVR EPIC natural-colour images (NASA, public domain).
// Neighbouring images are rotated on the sphere to each in-between view centre and blended (orthographic, north up).
// Steps: download one day of images (https://epic.gsfc.nasa.gov/api/natural/date/YYYY-MM-DD, archive/natural/YYYY/MM/DD/jpg/<image>.jpg)
// into raw/01.jpg…, save the API answer as meta.json, convert each to 1080x1080 rgb24 in rgb/NN.rgb (ffmpeg -f rawvideo -pix_fmt rgb24), then
//   OUT=900 node render-epic-globe.mjs loop 0.4 |   (0.4 degrees per frame = 30 s per rotation at 30 fps)
//    ffmpeg -f rawvideo -pix_fmt rgb24 -s 900x900 -framerate 30 -i - -c:v libx264 -crf 20 -pix_fmt yuv420p out.mp4
//   node render-epic-globe.mjs test <k>  reconstructs image k+1 from its neighbours (quality check); fit <k> searches the image rotation
import fs from 'node:fs'

const N = 1080, CX = 539.5, CY = 539, R = 445
const OUT = +(process.env.OUT ?? 720)
// image rotation: EPIC 'natural' images are not exactly north-up; PSI rotates north-up coords into image coords
let PSI = +(process.env.PSI ?? 0) * Math.PI / 180
const OUT_PSI = process.env.OUT_PSI !== undefined ? +process.env.OUT_PSI * Math.PI / 180 : null // output orientation (default: same as images)
const meta = JSON.parse(fs.readFileSync(new URL('./meta.json', import.meta.url)))
const D = Math.PI / 180
const frames = meta.map((m, i) => ({
  lat: m.centroid_coordinates.lat * D,
  lon: m.centroid_coordinates.lon * D,
  px: fs.readFileSync(new URL(`./rgb/${String(i + 1).padStart(2, '0')}.rgb`, import.meta.url)),
}))
// unwrap longitudes (view centre moves westward ~16°/h)
for (let i = 1; i < frames.length; i++) {
  while (frames[i].lon > frames[i - 1].lon) frames[i].lon -= 2 * Math.PI
}

function sample(f, lat, lon) {
  // forward orthographic projection of (lat, lon) into frame f; returns [r,g,b,cosc] or null
  const dl = lon - f.lon
  const cosc = Math.sin(f.lat) * Math.sin(lat) + Math.cos(f.lat) * Math.cos(lat) * Math.cos(dl)
  if (cosc <= 0.02) return null
  const x = Math.cos(lat) * Math.sin(dl)
  const y = Math.cos(f.lat) * Math.sin(lat) - Math.sin(f.lat) * Math.cos(lat) * Math.cos(dl)
  const xr = x * Math.cos(PSI) - y * Math.sin(PSI), yr = x * Math.sin(PSI) + y * Math.cos(PSI)
  const sx = CX + xr * R, sy = CY - yr * R
  const x0 = Math.floor(sx), y0 = Math.floor(sy), fx = sx - x0, fy = sy - y0
  if (x0 < 0 || y0 < 0 || x0 + 1 >= N || y0 + 1 >= N) return null
  const p = f.px, out = [0, 0, 0, cosc]
  for (let c = 0; c < 3; c++) {
    const a = p[(y0 * N + x0) * 3 + c], b = p[(y0 * N + x0 + 1) * 3 + c]
    const d = p[((y0 + 1) * N + x0) * 3 + c], e = p[((y0 + 1) * N + x0 + 1) * 3 + c]
    out[c] = (a * (1 - fx) + b * fx) * (1 - fy) + (d * (1 - fx) + e * fx) * fy
  }
  return out
}

function render(lat0, lon0, A, B, t) {
  // view centre (lat0, lon0); blend frames A (weight 1-t) and B (weight t), preferring near-nadir pixels
  const buf = Buffer.alloc(OUT * OUT * 3)
  const r = R * OUT / N, cx = CX * OUT / N, cy = CY * OUT / N
  for (let y = 0; y < OUT; y++) {
    for (let x = 0; x < OUT; x++) {
      const ui = (x + 0.5 - cx) / r, vi = (cy - y - 0.5) / r
      const po = OUT_PSI ?? PSI // undo the output rotation to get north-up coords
      const u = ui * Math.cos(po) + vi * Math.sin(po), v = -ui * Math.sin(po) + vi * Math.cos(po)
      const rho = Math.hypot(u, v)
      if (rho >= 1) continue // space stays black
      const c = Math.asin(rho)
      const lat = rho === 0 ? lat0 : Math.asin(Math.cos(c) * Math.sin(lat0) + v * Math.sin(c) * Math.cos(lat0) / rho)
      const lon = lon0 + Math.atan2(u * Math.sin(c), rho * Math.cos(c) * Math.cos(lat0) - v * Math.sin(c) * Math.sin(lat0))
      const a = sample(A, lat, lon), b = sample(B, lat, lon)
      let wa = a ? (1 - t) * a[3] : 0, wb = b ? t * b[3] : 0
      if (!a && !b) continue
      if (wa + wb === 0) { wa = a ? 1 : 0; wb = b ? 1 : 0 }
      const s = wa + wb, i = (y * OUT + x) * 3
      for (let ch = 0; ch < 3; ch++) buf[i + ch] = ((a ? a[ch] * wa : 0) + (b ? b[ch] * wb : 0)) / s
    }
  }
  return buf
}

const [mode, arg] = process.argv.slice(2)
if (mode === 'fit') {
  // find PSI that best reconstructs image k from k-1 and k+1 (mean abs error inside the disk)
  const k = +arg, A = frames[k - 1], B = frames[k + 1], T = frames[k]
  const t = (T.lon - A.lon) / (B.lon - A.lon)
  const real = T.px
  let best = null
  for (let deg = -40; deg <= 40; deg += 2) {
    PSI = deg * D
    const img = render(T.lat, T.lon, A, B, t)
    let err = 0, n = 0
    for (let y = 0; y < OUT; y++) for (let x = 0; x < OUT; x++) {
      const sx = Math.round((x + 0.5) * N / OUT - 0.5), sy = Math.round((y + 0.5) * N / OUT - 0.5)
      if (Math.hypot(sx - CX, sy - CY) > R * 0.9) continue
      for (let c = 0; c < 3; c++) err += Math.abs(img[(y * OUT + x) * 3 + c] - real[(sy * N + sx) * 3 + c])
      n++
    }
    err /= n * 3
    if (!best || err < best.err) best = { deg, err }
    console.log(deg, err.toFixed(2))
  }
  console.log('best', best)
} else if (mode === 'test') {
  const k = +arg, A = frames[k - 1], B = frames[k + 1], T = frames[k]
  const t = (T.lon - A.lon) / (B.lon - A.lon)
  fs.writeFileSync(new URL(`./test_${k}.rgb`, import.meta.url), render(T.lat, T.lon, A, B, t))
  console.error('t =', t.toFixed(3))
} else {
  // seamless loop: last frame -> first frame (one rotation later)
  const step = +(arg ?? 1) * D
  const ring = [...frames, { ...frames[0], lon: frames[0].lon - 2 * Math.PI }]
  let n = 0
  for (let i = 0; i < ring.length - 1; i++) {
    const A = ring[i], B = ring[i + 1]
    const k = Math.max(1, Math.round((A.lon - B.lon) / step))
    for (let j = 0; j < k; j++) {
      const t = j / k
      process.stdout.write(render(A.lat + (B.lat - A.lat) * t, A.lon + (B.lon - A.lon) * t, A, B, t))
      n++
    }
  }
  console.error('frames', n)
}
