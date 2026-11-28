// Fetch cloud-free Sentinel-2 L2A true-colour chips around Poppelsdorfer Schloss from Earth Search (AWS)
// for the Sentinel2TimeSlider component. Not part of the build; needs: npm i geotiff@2.1.3 pngjs@7.0.0 proj4
// usage: node fetch-sentinel2-poppelsdorf.mjs figures/act1/sentinel2-poppelsdorf [start] [end]
// After running, check the images visually and drop hazy or partly cloudy dates from index.json.
import { fromUrl } from 'geotiff'
import { PNG } from 'pngjs'
import proj4 from 'proj4'
import fs from 'node:fs'
import path from 'node:path'

const OUT = process.argv[2]
const START = process.argv[3] ?? '2023-01-01'
const END = process.argv[4] ?? new Date().toISOString().slice(0, 10)
const LAT = 50.7251, LON = 7.0926          // Poppelsdorfer Schloss (OpenStreetMap)
const SIZE = 160                            // chip size in 10 m pixels (1.6 km)
const TILE = '32ULB'
const MAX_BAD = 0.005                       // max fraction of cloud / shadow / cirrus / nodata pixels in the chip

proj4.defs('EPSG:32632', '+proj=utm +zone=32 +datum=WGS84 +units=m +no_defs')
const [E, N] = proj4('EPSG:4326', 'EPSG:32632', [LON, LAT])

async function search() {
  const items = []
  let body = {
    collections: ['sentinel-2-l2a'],
    intersects: { type: 'Point', coordinates: [LON, LAT] },
    datetime: `${START}T00:00:00Z/${END}T23:59:59Z`,
    query: { 'eo:cloud_cover': { lt: 80 }, 'grid:code': { eq: 'MGRS-' + TILE } },
    limit: 100,
  }
  let url = 'https://earth-search.aws.element84.com/v1/search'
  while (url) {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const d = await r.json()
    items.push(...d.features)
    const next = d.links?.find(l => l.rel === 'next')
    url = next?.href; body = next?.body ?? body
  }
  return items
}

async function readWindow(href, res, bands) {
  const tiff = await fromUrl(href)
  const img = await tiff.getImage()
  const [ox, oy] = img.getOrigin()
  const n = Math.round(SIZE * 10 / res)
  const cx = Math.floor((E - ox) / res), cy = Math.floor((oy - N) / res)
  const x0 = cx - n / 2, y0 = cy - n / 2
  const data = await img.readRasters({ window: [x0, y0, x0 + n, y0 + n], samples: bands, interleave: true })
  return { data, n }
}

const items = (await search()).sort((a, b) => a.properties.datetime.localeCompare(b.properties.datetime))
console.log(`${items.length} scenes on tile ${TILE}; UTM centre ${E.toFixed(1)} ${N.toFixed(1)}`)
fs.mkdirSync(OUT, { recursive: true })
const index = []
const seenDays = new Set()
for (const it of items) {
  const day = it.properties.datetime.slice(0, 10)
  if (seenDays.has(day)) continue
  try {
    const scl = await readWindow(it.assets.scl.href, 20, [0])
    let bad = 0
    for (const v of scl.data) if ([0, 1, 3, 8, 9, 10].includes(v)) bad++
    const frac = bad / scl.data.length
    if (frac > MAX_BAD) { console.log(day, 'skip', (frac * 100).toFixed(1) + '% cloud/shadow/nodata'); continue }
    const vis = await readWindow(it.assets.visual.href, 10, [0, 1, 2])
    const png = new PNG({ width: vis.n, height: vis.n })
    for (let i = 0; i < vis.n * vis.n; i++) {
      png.data[i * 4] = vis.data[i * 3]; png.data[i * 4 + 1] = vis.data[i * 3 + 1]; png.data[i * 4 + 2] = vis.data[i * 3 + 2]; png.data[i * 4 + 3] = 255
    }
    const file = `${day}.png`
    fs.writeFileSync(path.join(OUT, file), PNG.sync.write(png))
    seenDays.add(day)
    const snow = [...scl.data].filter(v => v === 11).length / scl.data.length
    index.push({ date: day, file, scene: it.id, sceneCloudCover: Math.round(it.properties['eo:cloud_cover'] * 10) / 10, snow: Math.round(snow * 1000) / 1000 })
    console.log(day, 'ok')
  } catch (e) { console.log(day, 'error', e.message) }
}
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify({
  source: 'Copernicus Sentinel-2 L2A (ESA), true-colour visual product, via Element84 Earth Search on AWS',
  centre: { lat: LAT, lon: LON, utmEpsg: 32632, easting: Math.round(E), northing: Math.round(N) },
  sizePixels: SIZE, pixelSizeMeters: 10, tile: TILE, maxCloudFraction: MAX_BAD,
  images: index,
}, null, 1))
console.log(`kept ${index.length} cloud-free images`)
