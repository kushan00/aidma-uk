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
