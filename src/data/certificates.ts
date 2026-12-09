/**
 * Certifications and social compliance schemes named in the approved copy (Quality & Compliance).
 * Shown "where applicable": status depends on the product, manufacturing facility and scope,
 * so no certificate numbers or dates are published. Confirm the list with AIDMA before launch.
 */
export type CertCategory = 'Materials' | 'Social compliance' | 'Management systems'

export type Certificate = {
  id: string
  short: string // shown inside the seal
  name: string
  category: CertCategory
  summary: string
}

export const certificates: Certificate[] = [
  { id: 'fsc', short: 'FSC', name: 'FSC®', category: 'Materials', summary: 'Paper and board from responsibly managed forests, for tags and packaging.' },
  { id: 'oeko', short: 'OEKO', name: 'OEKO-TEX®', category: 'Materials', summary: 'Textile materials tested for harmful substances.' },
  { id: 'grs', short: 'GRS', name: 'Global Recycled Standard', category: 'Materials', summary: 'Verifies recycled content and responsible production through the supply chain.' },
  { id: 'iso', short: 'ISO', name: 'ISO', category: 'Management systems', summary: 'Recognised management system standards, such as quality management.' },
  { id: 'smeta', short: 'SMETA', name: 'SMETA', category: 'Social compliance', summary: 'Ethical trade audit covering labour standards, health and safety, environment and business ethics.' },
  { id: 'bsci', short: 'BSCI', name: 'amfori BSCI', category: 'Social compliance', summary: 'Social compliance audit based on the amfori Code of Conduct.' },
]
