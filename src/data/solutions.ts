import { getDoc, photo } from './pages'

/** The Innovation & Technology pages, in menu order, with short names for cards and menus. */
const order: [slug: string, name: string][] = [
  ['digital-product-passport', 'Digital Product Passport'],
  ['nfc', 'NFC passport labels'],
  ['rfid-360', 'RFID 360°'],
  ['rfid-labels', 'RFID labels & tags'],
  ['rfid-hardware', 'RFID hardware'],
  ['rfid-software', 'RFID software'],
  ['guides', 'Guides'],
]

export type Solution = { slug: string; name: string; line: string; image?: string }

/** AIDMA photos for solutions that have one; the rest show an "Image to come" placeholder. */
const images: Record<string, string> = {
  'digital-product-passport': 'dpp-passport-overview',
  nfc: 'nfc-tag-phone',
  'rfid-360': 'rfid-tags-roll',
  'rfid-labels': 'rfid-care-label',
  'rfid-hardware': 'rfid-hardware-set',
  'rfid-software': 'rfid-software-laptop',
  guides: 'guides-tablet',
}

export const solutions: Solution[] = order.map(([slug, name]) => {
  const doc = getDoc('solution', slug)
  return { slug, name, line: doc?.tagline ?? '', image: photo(images[slug]) }
})
