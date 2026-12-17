import type { ItemSpec } from './Items'

/*
 * "See it being made": each process sets up the machine (feed, stations, stages) and the products
 * that come off it onto the line. Product names link to the matching page.
 */

export type StationKind = 'roller' | 'loom' | 'cutter' | 'press' | 'foil' | 'punch' | 'dryer' | 'encoder' | 'scanner' | 'folder'
export type Station = { kind: StationKind; ink?: string }

export type Process = {
  id: string
  name: string
  /** Shown on the machine's "Now making" board. */
  making: string
  stages: string[]
  feed: { kind: 'sheets' | 'cones' | 'roll'; colours: string[] }
  stations: Station[]
  /** Colour of the blanks travelling along the belt. */
  blank: string
  items: ItemSpec[]
  link: { label: string; to: string }
}

const navy = '#0b1660'
const crimson = '#b90c10'
const gold = '#c9973a'
const ink = '#1f1c19'
const ivory = '#f4f0e9'

export const processes: Process[] = [
  {
    id: 'weaving',
    name: 'Label weaving',
    making: 'Woven labels',
    stages: ['Weave', 'Cut', 'Fold'],
    feed: { kind: 'cones', colours: [navy, gold, ivory, crimson] },
    stations: [{ kind: 'loom', ink: navy }, { kind: 'loom', ink: gold }, { kind: 'loom', ink: crimson }, { kind: 'cutter' }],
    blank: '#0d2257',
    items: [
      { label: 'Damask', t: 'woven', tone: 'navy', finish: 'damask', fold: 'flat', logo: 'light' },
      { label: 'Satin', t: 'woven', tone: 'ivory', finish: 'satin', fold: 'end', logo: 'colour' },
      { label: 'Centre fold', t: 'woven', tone: 'oat', finish: 'damask', fold: 'centre', logo: 'navy' },
      { label: 'Taffeta', t: 'woven', tone: 'black', finish: 'taffeta', fold: 'flat', logo: 'foil' },
      { label: 'Size tab', t: 'woven', tone: 'ivory', finish: 'damask', fold: 'size', logo: 'navy' },
      { label: 'Loop', t: 'woven', tone: 'crimson', finish: 'damask', fold: 'loop', logo: 'ivory' },
    ],
    link: { label: 'Woven labels', to: '/products/woven-labels' },
  },
  {
    id: 'printing',
    name: 'Offset and digital printing',
    making: 'Hang tags',
    stages: ['Plate', 'Print', 'Stack'],
    feed: { kind: 'sheets', colours: ['#ffffff', '#f1ebe0'] },
    stations: [
      { kind: 'roller', ink: navy },
      { kind: 'roller', ink: crimson },
      { kind: 'roller', ink: gold },
      { kind: 'roller', ink: ink },
    ],
    blank: '#f7f2e8',
    items: [
      { label: 'Classic', t: 'tag', shape: 'rect', tone: 'ivory', logo: 'colour', extra: 'lines' },
      { label: 'Navy', t: 'tag', shape: 'rect', tone: 'navy', logo: 'light', extra: 'lines' },
      { label: 'Round', t: 'tag', shape: 'round', tone: 'ivory', logo: 'crimson' },
      { label: 'Clipped', t: 'tag', shape: 'clipped', tone: 'kraft', logo: 'ink', extra: 'size' },
      { label: 'Arch', t: 'tag', shape: 'arch', tone: 'oat', logo: 'navy', extra: 'lines' },
      { label: 'Tear-off', t: 'tag', shape: 'tearoff', tone: 'white', logo: 'colour', extra: 'price' },
    ],
    link: { label: 'Hangtags & swing tickets', to: '/products/hangtags-and-swing-tickets' },
  },
  {
    id: 'fabric-printing',
    name: 'Fabric label printing',
    making: 'Care labels',
    stages: ['Print', 'Cure', 'Cut'],
    feed: { kind: 'roll', colours: ['#fbfaf5'] },
    stations: [{ kind: 'roller', ink: ink }, { kind: 'roller', ink: navy }, { kind: 'dryer' }, { kind: 'cutter' }],
    blank: '#fbfaf5',
    items: [
      { label: 'Care', t: 'care', variant: 'care' },
      { label: 'Brand', t: 'care', variant: 'brand' },
      { label: 'Composition', t: 'care', variant: 'composition' },
      { label: 'Size', t: 'care', variant: 'size' },
      { label: 'Multi-page', t: 'care', variant: 'multi' },
    ],
    link: { label: 'Printed labels', to: '/products/printed-labels' },
  },
  {
    id: 'foil',
    name: 'Foil stamping and hole punching',
    making: 'Foil tags',
    stages: ['Foil', 'Emboss', 'Punch'],
    feed: { kind: 'sheets', colours: ['#1f1c19', '#0b1f52', '#f7f2e8'] },
    stations: [{ kind: 'foil' }, { kind: 'press' }, { kind: 'press' }, { kind: 'punch' }],
    blank: gold,
    items: [
      { label: 'Gold foil', t: 'tag', shape: 'rect', tone: 'black', logo: 'foil', eyelet: true },
      { label: 'Blind emboss', t: 'tag', shape: 'arch', tone: 'ivory', logo: 'emboss' },
      { label: 'Navy foil', t: 'tag', shape: 'clipped', tone: 'navy', logo: 'foil', eyelet: true },
      { label: 'Kraft foil', t: 'tag', shape: 'round', tone: 'kraft', logo: 'foil' },
      { label: 'Crimson foil', t: 'tag', shape: 'slim', tone: 'crimson', logo: 'foil', eyelet: true },
    ],
    link: { label: 'Hangtags & swing tickets', to: '/products/hangtags-and-swing-tickets' },
  },
  {
    id: 'transfers',
    name: 'Heat transfer printing',
    making: 'Transfers',
    stages: ['Print', 'Powder', 'Cure'],
    feed: { kind: 'roll', colours: ['#ffffff'] },
    stations: [{ kind: 'roller', ink: navy }, { kind: 'roller', ink: crimson }, { kind: 'dryer' }, { kind: 'press' }],
    blank: '#ffffff',
    items: [
      { label: 'Logo transfer', t: 'transfer', kind: 'sheet' },
      { label: 'Tagless neck', t: 'transfer', kind: 'neck' },
      { label: 'Size transfer', t: 'transfer', kind: 'size' },
    ],
    link: { label: 'Heat transfers', to: '/products/heat-transfers' },
  },
  {
    id: 'patches',
    name: 'Patch making',
    making: 'Patches',
    stages: ['Cut', 'Press', 'Finish'],
    feed: { kind: 'sheets', colours: ['#8a5a35', '#cdb48b', '#ece5d8'] },
    stations: [{ kind: 'cutter' }, { kind: 'press' }, { kind: 'press' }, { kind: 'dryer' }],
    blank: '#8a5a35',
    items: [
      { label: 'Leather', t: 'patch', material: 'leather' },
      { label: 'Jacron', t: 'patch', material: 'jacron' },
      { label: 'Rubber', t: 'patch', material: 'rubber' },
      { label: 'PU', t: 'patch', material: 'pu' },
      { label: 'Silicone', t: 'patch', material: 'silicone' },
      { label: 'Woven', t: 'patch', material: 'woven' },
    ],
    link: { label: 'Leather & rubber labels', to: '/products/leather-and-rubber-labels' },
  },
  {
    id: 'rfid',
    name: 'Variable data and RFID',
    making: 'Smart tags',
    stages: ['Print', 'Encode', 'Verify'],
    feed: { kind: 'roll', colours: ['#ffffff'] },
    stations: [{ kind: 'roller', ink: ink }, { kind: 'encoder' }, { kind: 'encoder' }, { kind: 'scanner' }],
    blank: '#ffffff',
    items: [
      { label: 'Barcode', t: 'tag', shape: 'rect', tone: 'white', logo: 'colour', extra: 'barcode' },
      { label: 'QR code', t: 'tag', shape: 'rect', tone: 'ivory', logo: 'navy', extra: 'qr' },
      { label: 'RFID', t: 'tag', shape: 'rect', tone: 'white', logo: 'navy', extra: 'rfid' },
      { label: 'Stickers', t: 'stickers' },
      { label: 'Price ticket', t: 'tag', shape: 'tearoff', tone: 'navy', logo: 'light', extra: 'price' },
    ],
    link: { label: 'Innovation & technology', to: '/innovation-technology' },
  },
  {
    id: 'packaging',
    name: 'Packaging and die cutting',
    making: 'Packaging',
    stages: ['Print', 'Die-cut', 'Fold'],
    feed: { kind: 'sheets', colours: ['#c39e6d', '#f3ede2', '#0b1f52'] },
    stations: [{ kind: 'roller', ink: navy }, { kind: 'cutter' }, { kind: 'folder' }, { kind: 'folder' }],
    blank: '#c39e6d',
    items: [
      { label: 'Shopping bag', t: 'pack', kind: 'bag', tone: 'navy' },
      { label: 'Mailer box', t: 'pack', kind: 'box', tone: 'kraft' },
      { label: 'Gift box', t: 'pack', kind: 'gift', tone: 'navy' },
      { label: 'Kraft bag', t: 'pack', kind: 'bag', tone: 'kraft' },
      { label: 'Polybag', t: 'pack', kind: 'polybag', tone: 'navy' },
      { label: 'Ivory box', t: 'pack', kind: 'box', tone: 'ivory' },
    ],
    link: { label: 'Paper & cardboard packaging', to: '/products/paper-and-cardboard-packaging' },
  },
]
