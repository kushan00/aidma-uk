import { photo } from './pages'
import type { Picture } from './products'

/**
 * Dropdown menus: "Products" (on Products & Solutions) and "Solutions" (on Innovation & Technology).
 * Each link has its own preview: the picture, title and line shown on the right while it is hovered.
 *
 * Every link opens its own page: products under /products, solutions under /innovation-technology.
 */
export type MenuLink = { label: string; to: string; text: string; picture: Picture }
export type MenuColumn = { title: string; links: MenuLink[] }
export type Menu = {
  key: 'products' | 'solutions'
  eyebrow: string
  intro: string
  viewAll: string
  /** Shown before anything is hovered. */
  feature: { title: string; text: string; to: string; picture: Picture }
  columns: MenuColumn[]
}

export const productsMenu: Menu = {
  key: 'products',
  eyebrow: 'Products',
  intro: 'Labels, tags, patches and packaging, developed with you and produced across our global network.',
  viewAll: '/products',
  feature: {
    title: 'Products',
    text: 'Everything your garment carries, from the label in the collar to the box it arrives in.',
    to: '/products',
    picture: { src: photo('cover-hero-coat-shirt'), alt: 'Coat and shirt with AIDMA labels and hang tags beside branded boxes', position: '50% 55%' },
  },
  columns: [
    {
      title: 'Labels',
      links: [
        {
          label: 'Woven Labels',
          to: '/products/woven-labels',
          text: 'Damask, satin and taffeta labels woven in fine detail.',
          picture: { src: photo('woven-labels-trio'), alt: 'Cream, sand and navy AIDMA woven labels' },
        },
        {
          label: 'Care Labels',
          to: '/products/care-labels',
          text: 'Care, content and size details that stay readable wash after wash.',
          picture: { src: photo('care-labels-denim'), alt: 'Printed AIDMA care labels on denim' },
        },
        {
          label: 'Rotary Printed',
          to: '/products/rotary-printed-labels',
          text: 'Fast, sharp printing on satin and nylon tapes for large runs.',
          picture: { src: photo('rotary-satin-roll'), alt: 'Rotary printed AIDMA care labels on satin tape' },
        },
        {
          label: 'Screen Printed',
          to: '/products/screen-printed-labels',
          text: 'Rich, opaque colour on cotton and canvas tapes.',
          picture: { src: photo('screen-printing-press'), alt: 'Screen printed labels', tone: 'sand' },
        },
        {
          label: 'Thermal Transfer',
          to: '/products/thermal-transfer-labels',
          text: 'Sizes, codes and batch numbers printed on demand.',
          picture: { src: photo('thermal-transfer-printer'), alt: 'Thermal transfer printed labels', tone: 'oat' },
        },
        {
          label: 'Heat Transfer',
          to: '/products/heat-transfers',
          text: 'Tagless labels pressed straight onto the fabric.',
          picture: { src: photo('heat-transfer-tagless'), alt: 'Heat transfer neck label', tone: 'taupe' },
        },
        {
          label: 'Self-Adhesive',
          to: '/products/self-adhesive-labels',
          text: 'Barcode, size and price stickers supplied on the roll.',
          picture: { src: photo('adhesive-labels-denim'), alt: 'Self-adhesive labels', tone: 'stone' },
        },
      ],
    },
    {
      title: 'Tags & tickets',
      links: [
        {
          label: 'Hang Tags',
          to: '/products/hangtags-and-swing-tickets',
          text: 'Embossed, foiled and textured tags on premium boards.',
          picture: { src: photo('hang-tags-cream-pair'), alt: 'Two AIDMA hang tags with cotton strings', position: '50% 55%' },
        },
        {
          label: 'Price Tickets',
          to: '/products/price-tickets',
          text: 'Accurate variable data, printed to retailer templates.',
          picture: { src: photo('price-tickets-beige'), alt: 'Variable data price tickets' },
        },
      ],
    },
    {
      title: 'Patches',
      links: [
        {
          label: 'Leather, Jacron & PU',
          to: '/products/leather-and-rubber-labels',
          text: 'Debossed and printed patches for denim and outerwear.',
          picture: { src: photo('leather-patch-denim-tags'), alt: 'Debossed leather AIDMA patch on denim jeans' },
        },
        {
          label: 'Silicone Patches',
          to: '/products/silicone-patches',
          text: 'Soft, raised badges in colours matched to your brand.',
          picture: { src: photo('silicone-patch-cream'), alt: 'Cream AIDMA silicone patch' },
        },
      ],
    },
    {
      title: 'Packaging & more',
      links: [
        {
          label: 'Packaging & Shopping Bags',
          to: '/products/paper-and-cardboard-packaging',
          text: 'Boxes, mailers, carrier bags and dust bags.',
          picture: { src: photo('packaging-taupe-gift-set'), alt: 'AIDMA shopping bag and gift box', position: '50% 60%' },
        },
        {
          label: 'Polybags & Protective Packaging',
          to: '/products/polybags-and-protective-packaging',
          text: 'Polybags and protective covers that keep garments clean from factory to customer.',
          picture: { src: photo('polybags-coloured'), alt: 'Navy, sand and brown AIDMA mailer polybags' },
        },
        {
          label: 'Complete Your Product',
          to: '/products/trims-and-accessories',
          text: 'Drawcords, tapes, seals and the finishing trims.',
          picture: { src: photo('cover-option-sewing-boxes'), alt: 'An AIDMA label sewn in beside a hang tag and boxes' },
        },
      ],
    },
  ],
}

export const solutionsMenu: Menu = {
  key: 'solutions',
  eyebrow: 'Solutions',
  intro: 'Digital Product Passports, RFID and NFC: labels that link every product to its information.',
  viewAll: '/innovation-technology',
  feature: {
    title: 'Solutions',
    text: 'RFID, variable data and Digital Product Passport support that connect physical products with digital information.',
    to: '/innovation-technology',
    picture: { src: photo('hero-connected-label'), alt: 'AIDMA label in a navy garment with a connected signal' },
  },
  columns: [
    {
      title: 'Digital Product Passport',
      links: [
        {
          label: 'Passport Overview',
          to: '/innovation-technology/digital-product-passport',
          text: 'What a Digital Product Passport is and how to prepare for it.',
          picture: { src: photo('dpp-passport-overview'), alt: 'Digital Product Passport labels and app' },
        },
        {
          label: 'Labels & Specifications',
          to: '/innovation-technology/digital-product-passport#choose-your-passport-label',
          text: 'QR, NFC and RFID carriers that link each item to its passport.',
          picture: { src: photo('dpp-labels-trio'), alt: 'The AIDMA passport label range' },
        },
      ],
    },
    {
      title: 'RFID',
      links: [
        {
          label: 'RFID Overview',
          to: '/innovation-technology/rfid-360',
          text: 'Labels, hardware and software from one partner.',
          picture: { src: photo('rfid-tags-roll'), alt: 'RFID 360°', tone: 'stone' },
        },
        {
          label: 'RFID Labels & Tags',
          to: '/innovation-technology/rfid-labels',
          text: 'Encoded tickets, care labels and hang tags to retailer standards.',
          picture: { src: photo('rfid-care-label'), alt: 'RFID labels and tags', tone: 'stone' },
        },
        {
          label: 'RFID Hardware',
          to: '/innovation-technology/rfid-hardware',
          text: 'Printers, encoders and readers for your warehouse and stores.',
          picture: { src: photo('rfid-hardware-set'), alt: 'RFID reader, scanner, printer and label rolls', tone: 'taupe' },
        },
        {
          label: 'RFID Software',
          to: '/innovation-technology/rfid-software',
          text: 'Encoding, verification and stock visibility tools.',
          picture: { src: photo('rfid-software-laptop'), alt: 'RFID software on a laptop with a scanner', tone: 'stone' },
        },
      ],
    },
    {
      title: 'NFC & Guides',
      links: [
        {
          label: 'NFC Labels & Patches',
          to: '/innovation-technology/nfc',
          text: 'Tap-to-read labels for authenticity and product stories.',
          picture: { src: photo('nfc-patch-cream-navy'), alt: 'AIDMA NFC patch on knitwear', tone: 'oat' },
        },
        {
          label: 'Guides',
          to: '/innovation-technology/guides',
          text: 'Answers on RFID, NFC and passport requirements.',
          picture: { src: photo('guides-tablet'), alt: 'AIDMA guides on a tablet', tone: 'sand' },
        },
      ],
    },
  ],
}

export const menus = { products: productsMenu, solutions: solutionsMenu }
