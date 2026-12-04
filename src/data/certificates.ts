/**
 * Certificates shown on the Certificates page and previewed on Home and Sustainability.
 * Every issuer, number and date below is a placeholder: replace with the details printed on each certificate.
 * Set `file` to a PDF in /public/certificates/ to enable the download button (only where AIDMA is authorised to share it).
 */
export type CertCategory = 'Materials' | 'Social' | 'Factory' | 'Quality'

export type Certificate = {
  id: string
  short: string // shown inside the seal
  name: string
  category: CertCategory
  summary: string
  issuer: string
  holder: string
  number: string
  validUntil: string
  file?: string
}

export const certificates: Certificate[] = [
  {
    id: 'grs',
    short: 'GRS',
    name: 'Global Recycled Standard',
    category: 'Materials',
    summary: 'Verifies recycled content and responsible production through each stage of the supply chain.',
    issuer: '[Certification body]',
    holder: '[Certified site / partner]',
    number: '[Licence no.]',
    validUntil: '[DD/MM/YYYY]',
  },
  {
    id: 'rcs',
    short: 'RCS',
    name: 'Recycled Claim Standard',
    category: 'Materials',
    summary: 'Tracks recycled raw materials from source to final product.',
    issuer: '[Certification body]',
    holder: '[Certified site / partner]',
    number: '[Licence no.]',
    validUntil: '[DD/MM/YYYY]',
  },
  {
    id: 'fsc',
    short: 'FSC',
    name: 'FSC® Chain of Custody',
    category: 'Materials',
    summary: 'Paper and board from responsibly managed forests, for tags and packaging.',
    issuer: '[Certification body]',
    holder: '[Certified site / partner]',
    number: '[FSC-C000000]',
    validUntil: '[DD/MM/YYYY]',
  },
  {
    id: 'oeko',
    short: 'OEKO',
    name: 'OEKO-TEX® Standard 100',
    category: 'Materials',
    summary: 'Labels and trims tested for harmful substances.',
    issuer: '[Testing institute]',
    holder: '[Certified site / partner]',
    number: '[Certificate no.]',
    validUntil: '[DD/MM/YYYY]',
  },
  {
    id: 'sedex',
    short: 'Sedex',
    name: 'Sedex / SMETA',
    category: 'Social',
    summary: 'Ethical trade audit covering labour standards, health and safety, environment and business ethics.',
    issuer: '[Audit company]',
    holder: '[Audited site]',
    number: '[ZC / ZS reference]',
    validUntil: '[Audit date]',
  },
  {
    id: 'bsci',
    short: 'BSCI',
    name: 'amfori BSCI',
    category: 'Social',
    summary: 'Social compliance audit based on the amfori Code of Conduct.',
    issuer: '[Audit company]',
    holder: '[Audited site]',
    number: '[Audit reference]',
    validUntil: '[DD/MM/YYYY]',
  },
  {
    id: 'iso9001',
    short: 'ISO',
    name: 'ISO 9001:2015',
    category: 'Quality',
    summary: 'Quality management system covering development, production and inspection.',
    issuer: '[Certification body]',
    holder: '[Certified site / partner]',
    number: '[Certificate no.]',
    validUntil: '[DD/MM/YYYY]',
  },
  {
    id: 'factory',
    short: 'Site',
    name: 'Factory certificates',
    category: 'Factory',
    summary: 'Fire safety, building safety and environmental permits held by partner factories.',
    issuer: '[Issuing authority]',
    holder: '[Partner factories]',
    number: '[Reference]',
    validUntil: '[DD/MM/YYYY]',
  },
]

export const certCategories: CertCategory[] = ['Materials', 'Social', 'Quality', 'Factory']
