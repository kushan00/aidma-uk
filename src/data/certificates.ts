import bsci from '../assets/images/certificates/bsci.webp'
import disney from '../assets/images/certificates/disney-fama.png'
import fsc from '../assets/images/certificates/fsc.webp'
import gots from '../assets/images/certificates/gots.webp'
import grs from '../assets/images/certificates/grs.webp'
import iso from '../assets/images/certificates/iso.webp'
import oeko from '../assets/images/certificates/oeko-tex.webp'
import rain from '../assets/images/certificates/rain-alliance.webp'
import rcs from '../assets/images/certificates/rcs.webp'
import sedex from '../assets/images/certificates/sedex.webp'

/**
 * Certifications, memberships and audits, grouped as on jfzlp.com/sustainability/certificates
 * (the client asked for that list plus SMETA and Disney FAMA).
 * DRAFT: the owner is confirming which of these AIDMA holds. Remove any it does not before launch.
 * Shown "where applicable": no certificate numbers or dates are published.
 */
export type CertCategory = 'Quality & technology' | 'Responsible materials' | 'Social responsibility'

export type Certificate = {
  id: string
  short: string // shown inside the seal when there is no logo
  name: string
  category: CertCategory
  summary: string
  logo?: string
  /** Logo width inside the round seal, as a share of the seal (wide logos need less). */
  fit?: number
}

export const certCategories: CertCategory[] = ['Quality & technology', 'Responsible materials', 'Social responsibility']

export const certificates: Certificate[] = [
  { id: 'iso', short: 'ISO', name: 'ISO 9001:2015', category: 'Quality & technology', summary: 'Quality management system.', logo: iso, fit: 0.62 },
  { id: 'rain', short: 'RAIN', name: 'RAIN Alliance member', category: 'Quality & technology', summary: 'The global community for RAIN (UHF) RFID.', logo: rain, fit: 0.74 },
  { id: 'fsc', short: 'FSC', name: 'FSC™ Chain of Custody', category: 'Responsible materials', summary: 'Paper and board from responsibly managed and recycled sources.', logo: fsc, fit: 0.5 },
  { id: 'oeko', short: 'OEKO', name: 'OEKO-TEX® Standard 100', category: 'Responsible materials', summary: 'Textile products tested for harmful substances.', logo: oeko, fit: 0.74 },
  { id: 'grs', short: 'GRS', name: 'Global Recycled Standard (GRS)', category: 'Responsible materials', summary: 'Recycled content traced through the supply chain.', logo: grs, fit: 0.72 },
  { id: 'rcs', short: 'RCS', name: 'Recycled Claim Standard (RCS)', category: 'Responsible materials', summary: 'Verification of recycled material claims.', logo: rcs, fit: 0.66 },
  { id: 'gots', short: 'GOTS', name: 'GOTS', category: 'Responsible materials', summary: 'Global Organic Textile Standard for organic fibre textiles.', logo: gots, fit: 0.64 },
  { id: 'bsci', short: 'BSCI', name: 'amfori BSCI', category: 'Social responsibility', summary: 'Social compliance in the supply chain.', logo: bsci, fit: 0.76 },
  { id: 'sedex', short: 'Sedex', name: 'Sedex', category: 'Social responsibility', summary: 'Responsible and ethical business data sharing.', logo: sedex, fit: 0.7 },
  { id: 'smeta', short: 'SMETA', name: 'SMETA', category: 'Social responsibility', summary: 'Ethical trade audit covering labour standards, health and safety, environment and business ethics.' },
  { id: 'disney', short: 'FAMA', name: 'Disney FAMA', category: 'Social responsibility', summary: 'Disney Facility and Merchandise Authorisation for licensed product.', logo: disney, fit: 0.72 },
  { id: 'higg', short: 'Higg', name: 'Higg Index', category: 'Social responsibility', summary: 'A shared tool for measuring environmental and social performance in apparel supply chains.' },
]
