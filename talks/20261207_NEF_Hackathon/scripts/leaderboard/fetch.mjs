// Pull the public leaderboard of the Neural Earth Fields competition (Hugging Face Space)
// and store a trimmed snapshot for the LeaderboardRace slide component.
//   node scripts/leaderboard/fetch.mjs        (run from talks/20261207_NEF_Hackathon)
// Source: https://huggingface.co/spaces/taylor-geospatial/neural-earth-fields-competition
// The Space serves only public scores of successful, non-hidden submissions.
import { writeFileSync } from 'node:fs'

const SOURCE = 'https://taylor-geospatial-neural-earth-fields-competition.hf.space/nef/leaderboards.json'
const res = await fetch(SOURCE)
if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
const data = await res.json()
const points = data.points
  .map(p => ({
    team: p.team,
    name: p.name,
    submitted: p.submitted, // UTC, as stored by HF Competitions
    size_mb: p.size_mb,     // P
    errors: p.errors,       // E on the 5 km grid
    efficiency: p.efficiency, // S = P + E^2 (lower is better)
    interpolator: p.interpolator, // accuracy on held-out points (higher is better)
  }))
  .sort((a, b) => a.submitted.localeCompare(b.submitted))
const out = { source: SOURCE, fetched: new Date().toISOString(), updated: data.updated, points }
writeFileSync(new URL('../../figures/leaderboard/leaderboard.json', import.meta.url), JSON.stringify(out, null, 1))
console.log(`${points.length} submissions, ${points[0]?.submitted} – ${points.at(-1)?.submitted} (UTC)`)
