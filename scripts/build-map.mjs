// Precomputes the dotted world map used on the Home and Global Network pages.
// Run with `npm run map` after editing src/data/locations.json.
// Output: src/data/world-map.json  { width, height, dots: [[x, y], ...], pins: { id: [x, y] } }
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import DottedMap from 'dotted-map'

const root = fileURLToPath(new URL('..', import.meta.url))
const { locations } = JSON.parse(readFileSync(`${root}src/data/locations.json`, 'utf8'))

const map = new DottedMap({
  height: 70,
  grid: 'diagonal',
  projection: { name: 'robinson' },
  // Antarctica adds nothing here.
  region: { lat: { min: -56, max: 80 }, lng: { min: -180, max: 180 } },
})

const round = (n) => Math.round(n * 100) / 100
const dots = map.getPoints().map((p) => [round(p.x), round(p.y)])

const pins = {}
for (const loc of locations) {
  const pin = map.getPin({ lat: loc.lat, lng: loc.lng })
  if (pin) pins[loc.id] = [round(pin.x), round(pin.y)]
  else console.warn(`No pin for ${loc.id}: outside the map region`)
}

const { width, height } = map.image
writeFileSync(`${root}src/data/world-map.json`, JSON.stringify({ width: round(width), height: round(height), dots, pins }))
console.log(`world-map.json: ${dots.length} dots, ${Object.keys(pins).length} pins, ${round(width)}x${round(height)}`)

// About page: a finer map where each AIDMA country is coloured by its role, with a pin for every site.
// Output: src/data/world-map-sites.json  { width, height, paths: { base, hq, office, manufacturing }, sites: { id: [x, y] } }
const detailOpts = { height: 104, grid: 'diagonal', projection: { name: 'robinson' }, region: { lat: { min: -56, max: 80 }, lng: { min: -180, max: 180 } } }
const detail = new DottedMap(detailOpts)
const key = (p) => `${round(p.x)},${round(p.y)}`
const roleOf = new Map()
for (const loc of locations) {
  if (!loc.iso) continue
  for (const p of new DottedMap({ ...detailOpts, countries: [loc.iso] }).getPoints()) roleOf.set(key(p), loc.role)
}
// Each group of dots becomes one path of zero-length strokes ("M x y h0"), drawn with round caps.
const paths = { base: '', hq: '', office: '', manufacturing: '' }
for (const p of detail.getPoints()) paths[roleOf.get(key(p)) ?? 'base'] += `M${round(p.x)} ${round(p.y)}h0`

// Pins, nudged apart where sites in one city would sit on top of each other.
const sitePins = []
for (const loc of locations) {
  for (const s of loc.sites ?? []) {
    const pin = detail.getPin({ lat: s.lat, lng: s.lng })
    // `nudge` (map units) spreads out pins that share one spot, keeping their real directions from each other.
    if (pin) sitePins.push({ id: s.id, x: pin.x + (s.nudge?.[0] ?? 0), y: pin.y + (s.nudge?.[1] ?? 0) })
    else console.warn(`No pin for site ${s.id}`)
  }
}
const MIN = 4.6
for (let pass = 0; pass < 40; pass++) {
  for (const a of sitePins) {
    for (const b of sitePins) {
      if (a === b) continue
      const dx = b.x - a.x || 0.01
      const dy = b.y - a.y
      const d = Math.hypot(dx, dy)
      if (d >= MIN) continue
      const push = (MIN - d) / 2 / d
      a.x -= dx * push
      a.y -= dy * push
      b.x += dx * push
      b.y += dy * push
    }
  }
}
const sites = Object.fromEntries(sitePins.map((s) => [s.id, [round(s.x), round(s.y)]]))
const { width: dw, height: dh } = detail.image
writeFileSync(`${root}src/data/world-map-sites.json`, JSON.stringify({ width: round(dw), height: round(dh), paths, sites }))
console.log(`world-map-sites.json: ${roleOf.size} country dots, ${sitePins.length} sites, ${round(dw)}x${round(dh)}`)
