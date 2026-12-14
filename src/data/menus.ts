import hangTag from '../assets/images/hang-tag.jpg'
import collar from '../assets/images/label-collar.jpg'
import jacket from '../assets/images/label-jacket.jpg'
import boxes from '../assets/images/packaging-boxes.jpg'
import printedJacket from '../assets/images/printed-label-jacket.jpg'
import printedCollar from '../assets/images/printed-label-shirt-collar.jpg'
import sustainableTrims from '../assets/images/sustainable-trims.jpg'
import trimsBranded from '../assets/images/trims-branded.jpg'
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
    picture: { src: boxes, alt: 'Stack of AIDMA branded mailer boxes', position: '30% 40%' },
  },
  columns: [
    {
      title: 'Labels',
      links: [
        {
          label: 'Woven Labels',
          to: '/products/woven-labels',
          text: 'Damask, satin and taffeta labels woven in fine detail.',
          picture: { src: jacket, alt: 'Ivory woven AIDMA label in a wool jacket', position: '50% 40%' },
        },
        {
          label: 'Care Labels',
          to: '/products/care-labels',
          text: 'Care, content and size details that stay readable wash after wash.',
          picture: { src: printedCollar, alt: 'Printed satin AIDMA label inside a shirt collar' },
        },
        {
          label: 'Rotary Printed',
          to: '/products/rotary-printed-labels',
          text: 'Fast, sharp printing on satin and nylon tapes for large runs.',
          picture: { src: printedJacket, alt: 'Printed AIDMA label inside a wool jacket', position: '50% 40%' },
        },
        {
          label: 'Screen Printed',
          to: '/products/screen-printed-labels',
          text: 'Rich, opaque colour on cotton and canvas tapes.',
          picture: { src: photo('jfz-photo-cover-screen.webp'), alt: 'Screen printed labels', tone: 'sand' },
        },
        {
          label: 'Thermal Transfer',
          to: '/products/thermal-transfer-labels',
          text: 'Sizes, codes and batch numbers printed on demand.',
          picture: { src: photo('jfz-cat-thermal-01.webp'), alt: 'Thermal transfer printed labels', tone: 'oat' },
        },
        {
          label: 'Heat Transfer',
          to: '/products/heat-transfers',
          text: 'Tagless labels pressed straight onto the fabric.',
          picture: { src: photo('jfz-cat-heat-07.webp'), alt: 'Heat transfer neck label', tone: 'taupe' },
        },
        {
          label: 'Self-Adhesive',
          to: '/products/self-adhesive-labels',
          text: 'Barcode, size and price stickers supplied on the roll.',
          picture: { src: photo('jfz-cat-cover-adhesive.webp'), alt: 'Self-adhesive labels', tone: 'stone' },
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
          picture: { src: hangTag, alt: 'AIDMA hang tag with gold foil logo', position: '50% 55%' },
        },
        {
          label: 'Price Tickets',
          to: '/products/price-tickets',
          text: 'Accurate variable data, printed to retailer templates.',
          picture: { src: photo('jfz-cat-price-ticket-04.webp'), alt: 'Variable data price tickets' },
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
          picture: { src: trimsBranded, alt: 'Debossed leather and printed AIDMA patches', position: '12% 50%' },
        },
        {
          label: 'Silicone Patches',
          to: '/products/silicone-patches',
          text: 'Soft, raised badges in colours matched to your brand.',
          picture: { src: photo('jfz-silicone-patches.webp'), alt: 'Silicone patches' },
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
          picture: { src: boxes, alt: 'AIDMA branded mailer boxes', position: '30% 40%' },
        },
        {
          label: 'Complete Your Product',
          to: '/products/trims-and-accessories',
          text: 'Drawcords, tapes, seals and the finishing trims.',
          picture: { src: sustainableTrims, alt: 'Tags, cotton cord and woven tape trims', position: '40% 50%' },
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
    picture: { src: collar, alt: 'AIDMA satin label in a shirt collar' },
  },
  columns: [
    {
      title: 'Digital Product Passport',
      links: [
        {
          label: 'Passport Overview',
          to: '/innovation-technology/digital-product-passport',
          text: 'What a Digital Product Passport is and how to prepare for it.',
          picture: { src: photo('solutions-dpp-2.webp'), alt: 'Digital Product Passport labels' },
        },
        {
          label: 'Labels & Specifications',
          to: '/innovation-technology/digital-product-passport#choose-your-passport-label',
          text: 'QR, NFC and RFID carriers that link each item to its passport.',
          picture: { src: photo('jfz-photo-passport-set-1024x828.webp'), alt: 'The passport label range' },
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
          picture: { src: photo('rfid-banner.webp'), alt: 'RFID 360°', tone: 'navy' },
        },
        {
          label: 'RFID Labels & Tags',
          to: '/innovation-technology/rfid-labels',
          text: 'Encoded tickets, care labels and hang tags to retailer standards.',
          picture: { src: photo('solutions-rfid-label-1.webp') ?? photo('jfz-photo-care-06.webp'), alt: 'RFID labels and tags', tone: 'stone' },
        },
        {
          label: 'RFID Hardware',
          to: '/innovation-technology/rfid-hardware',
          text: 'Printers, encoders and readers for your warehouse and stores.',
          picture: { src: photo('trims.webp'), alt: 'RFID hardware', tone: 'taupe' },
        },
        {
          label: 'RFID Software',
          to: '/innovation-technology/rfid-software',
          text: 'Encoding, verification and stock visibility tools.',
          picture: { src: photo('solutions-dpp-1.webp'), alt: 'RFID software', tone: 'navy' },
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
          picture: { src: photo('jfz-photo-patch-07-1024x1024.webp'), alt: 'NFC patches', tone: 'oat' },
        },
        {
          label: 'Guides',
          to: '/innovation-technology/guides',
          text: 'Answers on RFID, NFC and passport requirements.',
          picture: { src: photo('jfz-photo-care-08.webp'), alt: 'Guides', tone: 'sand' },
        },
      ],
    },
  ],
}

export const menus = { products: productsMenu, solutions: solutionsMenu }
