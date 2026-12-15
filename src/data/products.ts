import hangTag from '../assets/images/hang-tag.jpg'
import boxes from '../assets/images/packaging-boxes.jpg'
import embossedTag from '../assets/images/embossed-a-hang-tag.jpg'
import packagingCompliance from '../assets/images/packaging-compliance.jpg'
import trimsBranded from '../assets/images/trims-branded.jpg'
import { photo } from './pages'

/*
 * Product categories, following "Products & Solutions" in the approved website copy
 * (Aidma_Website_Content_With_Inspiration.docx). Each one has its own page at /products/<slug>.
 * The one-line descriptions (`summary`) are the approved copy; the detail lists are drafts to confirm with AIDMA.
 */

export type Tone = 'sand' | 'oat' | 'stone' | 'taupe' | 'navy'

export type Picture = { src?: string; alt: string; tone?: Tone; position?: string }

export const productGroups = ['Garment Labelling', 'Hangtags & Packaging', 'Trims & Accessories'] as const
export type ProductGroup = (typeof productGroups)[number]

/**
 * A product category. The page copy (What is, At a glance, Why choose AIDMA, Made for) is in productPages.ts;
 * products not listed there build those sections from the detail fields below.
 */
export type Product = {
  slug: string
  name: string
  group: ProductGroup
  tagline: string
  summary: string
  cover: Picture
  gallery?: Picture[]
  whatIs?: { title: string; body: string[] }
  materials?: string[]
  finishes?: string[]
  customisation?: string[]
  uses?: string[]
  faqs?: { q: string; a: string }[]
  closing?: string
  note?: string
  /** Narrower product pages that belong to this one (e.g. the printed label types). */
  family?: string[]
}

const moq = { q: 'What is your minimum order quantity?', a: '[Minimum order quantity to be confirmed]. Tell us about your programme and we will advise on economical quantities.' }
const sampling = { q: 'Can we see samples before bulk production?', a: 'Yes. We develop samples for approval before bulk production, so you can check materials, colours and finishes.' }

export const products: Product[] = [
  /* ---------------- Garment Labelling ---------------- */
  {
    slug: 'woven-labels',
    name: 'Woven Labels',
    group: 'Garment Labelling',
    tagline: 'Brand, size and decorative labels',
    summary: 'Brand, size and decorative labels in a range of yarns, textures, colours and finishes.',
    cover: { src: photo('woven-labels-set'), alt: 'AIDMA woven labels in white, navy and black' },
    gallery: [
      { src: photo('woven-labels-set'), alt: 'AIDMA woven labels in white, navy and black' },
      { src: photo('woven-label-white'), alt: 'White woven AIDMA UK LTD label' },
      { src: photo('woven-label-brown-collection'), alt: 'Brown woven collection label with a size tab' },
      { src: photo('woven-label-black-premium'), alt: 'Black woven premium collection label' },
      { src: photo('woven-label-teal'), alt: 'Teal woven label patch' },
      { src: photo('woven-label-navy-border'), alt: 'Woven labels with a navy border' },
    ],
    whatIs: {
      title: 'Your identity, woven into the garment',
      body: [
        'A woven label is made on a loom: your logo and text are built from the threads themselves rather than printed on top, giving a crisp, durable and premium result.',
        'We help you choose the yarn, texture and fold for each application, from fine-detail brand labels to soft labels for next-to-skin wear.',
      ],
    },
    materials: ['Damask', 'Satin', 'Taffeta', 'Cotton', 'Recycled polyester yarns', 'Metallic yarns'],
    finishes: ['Heat-cut or ultrasonic edges', 'Centre, end, loop and mitre folds', 'Iron-on or adhesive backing', 'Soft finishing', 'Laser-cut shapes'],
    customisation: ['Thread colours matched to your references', 'Any size and shape', 'Brand, size and decorative labels as a set', 'Textures and weave structures'],
    uses: ['Main brand labels', 'Size labels', 'Decorative labels', 'Loops and flag labels'],
    faqs: [
      { q: 'What is the difference between damask and satin?', a: 'Damask uses a fine, dense thread for sharp detail and durability. Satin has a smoother feel and a natural sheen, with slightly less fine detail.' },
      { q: 'Can you match our brand colours?', a: 'Yes. Thread colours are matched to your references and confirmed on samples before production.' },
      moq,
    ],
    closing: 'Small in size. Powerful in identity.',
  },
  {
    slug: 'printed-labels',
    name: 'Printed Labels',
    group: 'Garment Labelling',
    tagline: 'Branding, care, composition and size',
    summary: 'Custom printed branding, care, composition and size labels, tailored to customer specifications.',
    cover: { src: photo('care-labels-set'), alt: 'A set of printed AIDMA care and size labels' },
    gallery: [
      { src: photo('care-labels-set'), alt: 'A set of printed AIDMA care and size labels' },
      { src: photo('rotary-satin-roll'), alt: 'Printed care labels on satin tape' },
      { src: photo('rotary-pink-satin'), alt: 'Printed labels on pink satin' },
      { src: photo('care-label-long'), alt: 'Long printed care label with barcode' },
    ],
    whatIs: {
      title: 'Clear information, printed to your specification',
      body: [
        'Printed labels carry your branding and the information your garments need: care instructions, fibre composition, size and origin.',
        'We set up layouts, symbols and languages from your specifications and buyer requirements, then print on tapes chosen for comfort and durability.',
      ],
    },
    materials: ['Satin tapes', 'Nylon taffeta', 'Cotton tapes', 'Polyester', 'Recycled polyester tapes', 'Non-woven tapes'],
    finishes: ['Rotary print', 'Screen print', 'Thermal transfer print', 'Multi-page care labels', 'Ultrasonic cut'],
    customisation: ['Multi-language care content', 'Care symbols and composition', 'Sizes, style codes and variable data', 'Single or double-sided', 'Cut and fold to suit'],
    uses: ['Brand labels', 'Care and composition labels', 'Size labels', 'Country of origin labels'],
    faqs: [
      { q: 'Can you print variable data such as sizes and style codes?', a: 'Yes. Sizes, style codes, batch numbers and barcodes can be printed from your order data.' },
      { q: 'Will printed labels last through washing?', a: 'We select tapes and inks for the care conditions of the garment and confirm them on samples before bulk.' },
      moq,
    ],
    closing: 'The information your customers rely on, made to last.',
    family: ['care-labels', 'rotary-printed-labels', 'screen-printed-labels', 'thermal-transfer-labels'],
  },
  {
    slug: 'care-labels',
    name: 'Care Labels',
    group: 'Garment Labelling',
    tagline: 'Clear information. Built to last.',
    summary: 'Care, composition, origin, size and product identification, printed to stay clear through the life of the garment.',
    cover: { src: photo('care-labels-denim'), alt: 'Printed AIDMA care labels on denim' },
    gallery: [
      { src: photo('care-labels-denim'), alt: 'Printed AIDMA care labels on denim' },
      { src: photo('care-label-black'), alt: 'Black printed care label' },
      { src: photo('care-labels-cotton'), alt: 'Care labels with composition and symbols' },
      { src: photo('care-labels-made-in-europe'), alt: 'Care labels made in Europe' },
      { src: photo('care-label-on-fabric'), alt: 'Care label with barcode on fabric' },
    ],
  },
  {
    slug: 'rotary-printed-labels',
    name: 'Rotary Printed Labels',
    group: 'Garment Labelling',
    tagline: 'Clear care information, at volume',
    summary: 'Fast, sharp rotary printing on satin, nylon and polyester tapes for large runs.',
    cover: { src: photo('rotary-satin-roll'), alt: 'Rotary printed labels on a satin roll' },
    gallery: [
      { src: photo('rotary-satin-roll'), alt: 'Rotary printed labels on a satin roll' },
      { src: photo('rotary-pink-satin'), alt: 'Rotary printed labels on pink satin' },
      { src: photo('rotary-canvas-care-label'), alt: 'Printed canvas care label' },
      { src: photo('rotary-black-labels'), alt: 'Black printed labels on grey fabric' },
      { src: photo('rotary-care-label-roll'), alt: 'Printed care labels on a roll' },
    ],
  },
  {
    slug: 'screen-printed-labels',
    name: 'Screen Printed Labels',
    group: 'Garment Labelling',
    tagline: 'Bold colour, lasting finish',
    summary: 'Rich, opaque colour on cotton, canvas and synthetic tapes, consistent across materials.',
    cover: { src: photo('screen-printing-press'), alt: 'AIDMA labels on a screen printing press' },
    gallery: [
      { src: photo('screen-printing-press'), alt: 'AIDMA labels on a screen printing press' },
      { src: photo('screen-printed-satin-labels'), alt: 'Screen printed labels on cream satin' },
      { src: photo('screen-printed-black-labels'), alt: 'Screen printed black labels' },
      { src: photo('screen-printed-canvas-labels'), alt: 'Screen printed canvas labels' },
      { src: photo('screen-printed-brown-label'), alt: 'Screen printed brown label' },
    ],
  },
  {
    slug: 'thermal-transfer-labels',
    name: 'Thermal Transfer Labels',
    group: 'Garment Labelling',
    tagline: 'Barcodes and variable data that last',
    summary: 'Sizes, barcodes and batch data printed on demand, accurate from the factory to the shelf.',
    cover: { src: photo('thermal-transfer-printer'), alt: 'Care label coming off a thermal transfer printer' },
    gallery: [
      { src: photo('thermal-transfer-printer'), alt: 'Care label coming off a thermal transfer printer' },
      { src: photo('thermal-transfer-tags'), alt: 'Thermal transfer printed tags with sizes and prices' },
      { src: photo('thermal-transfer-tags-beige'), alt: 'Thermal transfer printed tags on beige fabric' },
    ],
  },
  {
    slug: 'heat-transfers',
    name: 'Heat Transfer Labels',
    group: 'Garment Labelling',
    tagline: 'Low-profile garment branding',
    summary: 'Functional, low-profile garment branding for activewear, childrenswear, underwear and other apparel categories.',
    cover: { src: photo('heat-transfer-tagless'), alt: 'Tagless heat transfer label being applied' },
    gallery: [
      { src: photo('heat-transfer-tagless'), alt: 'Tagless heat transfer label being applied' },
      { src: photo('heat-transfer-collection'), alt: 'Heat transfer label collection' },
      { src: photo('heat-transfer-premium-wear'), alt: 'Heat transfer premium wear labels' },
      { src: photo('screen-printed-neck-label'), alt: 'Printed neck label inside a T-shirt' },
    ],
    whatIs: {
      title: 'Branding without a label to feel',
      body: [
        'A heat transfer is applied directly to the fabric with heat and pressure, so there is no sewn label against the skin.',
        'It suits garments where comfort matters most, such as activewear, childrenswear and underwear, and can carry logos, sizes and care details.',
      ],
    },
    materials: ['Transfer films', 'Stretch transfers for performance fabrics', 'Matt and gloss finishes'],
    finishes: ['Single and multi-colour transfers', 'Tagless neck labels', 'Logos and decorative details'],
    customisation: ['Size and placement to suit the garment', 'Colours matched to your references', 'Care and size information', 'Developed for the fabric and application'],
    uses: ['Activewear', 'Childrenswear', 'Underwear', 'Other apparel categories'],
    faqs: [
      { q: 'Which fabrics are heat transfers suitable for?', a: 'Transfers are developed to suit the fabric and the garment. Share the fabric details and we will recommend the right option and test it on samples.' },
      sampling,
    ],
    closing: 'Comfortable branding, carefully applied.',
  },
  {
    slug: 'leather-and-rubber-labels',
    name: 'Leather, Jacron & PU Patches',
    group: 'Garment Labelling',
    tagline: 'Distinctive patches and branding',
    summary: 'Distinctive patches and decorative branding in a variety of textures, shapes and finishes.',
    cover: { src: trimsBranded, alt: 'Debossed leather, woven and embossed AIDMA patches', position: '10% 50%' },
    family: ['silicone-patches'],
    gallery: [
      { src: trimsBranded, alt: 'AIDMA logo debossed, printed, embossed and moulded on patches', position: '30% 50%' },
      { src: photo('rubber-patch-performance'), alt: 'AIDMA patch on performance wear' },
    ],
    whatIs: {
      title: 'Branding with texture and depth',
      body: [
        'Leather and rubber labels add a tactile, three-dimensional detail to denim, outerwear, bags and accessories.',
        'We develop each patch around your artwork and the garment, choosing material, shape and finish for the look you want.',
      ],
    },
    materials: ['Leather', 'Jacron', 'PU', 'Rubber', 'Silicone'],
    finishes: ['Deboss and emboss', 'Printed details', 'Laser engraving', 'Custom shapes'],
    customisation: ['Shapes and sizes to your design', 'Colours matched to your references', 'Sew-on or heat-applied options'],
    uses: ['Denim and trousers', 'Outerwear', 'Bags and accessories', 'Decorative branding'],
    faqs: [sampling, moq],
    closing: 'A detail you can feel.',
  },
  {
    slug: 'silicone-patches',
    name: 'Silicone Patches',
    group: 'Garment Labelling',
    tagline: 'Flexible, soft-touch, three-dimensional',
    summary: 'Soft, raised silicone badges in colours matched to your brand, made for performance and sportswear.',
    cover: { src: photo('silicone-patches-colours'), alt: 'Raised AIDMA silicone patches in colours' },
    gallery: [
      { src: photo('silicone-patches-colours'), alt: 'Raised AIDMA silicone patches in colours' },
      { src: photo('rubber-patch-performance'), alt: 'AIDMA patch on performance wear' },
    ],
  },
  {
    slug: 'sublimation-and-dtf-printing',
    name: 'Sublimation & DTF Printing',
    group: 'Garment Labelling',
    tagline: 'Custom decorative printing',
    summary: 'Custom decorative printing and transfers developed to suit the garment and application.',
    cover: { alt: 'Full-colour printed transfer on fabric', tone: 'navy' },
    gallery: [
      { alt: 'Sublimation printed fabric detail', tone: 'navy' },
      { alt: 'DTF transfer with full-colour artwork', tone: 'stone' },
      { alt: 'Decorative print on sportswear', tone: 'oat' },
    ],
    whatIs: {
      title: 'Full-colour artwork, developed for the garment',
      body: [
        'Sublimation and DTF (direct-to-film) printing reproduce detailed, full-colour artwork for decorative branding and transfers.',
        'We develop the method and materials around your garment, fabric and application, and confirm results on samples.',
      ],
    },
    materials: ['Polyester fabrics (sublimation)', 'Transfer films (DTF)', 'Labels and tapes'],
    finishes: ['Full-colour and photographic artwork', 'Gradients and fine detail', 'Decorative transfers'],
    customisation: ['Artwork, size and placement', 'Developed for the fabric and use', 'Short and bulk runs on request'],
    uses: ['Decorative branding', 'Sportswear', 'Printed labels and tapes', 'Promotional garments'],
    faqs: [
      { q: 'Should we choose sublimation or DTF?', a: 'It depends on the fabric, artwork and how the garment will be used. Share your brief and we will recommend the right method.' },
      sampling,
    ],
    closing: 'Every colour, exactly as you imagined it.',
  },

  /* ---------------- Hangtags & Packaging ---------------- */
  {
    slug: 'hangtags-and-swing-tickets',
    name: 'Hang Tags',
    family: ['price-tickets'],
    group: 'Hangtags & Packaging',
    tagline: 'Paperboards, printing and finishes',
    summary:
      'Custom paperboards, printing and finishes, including embossing, foil stamping and die-cutting. Barcode, QR and variable data options are available according to requirements.',
    cover: { src: photo('hang-tag-black'), alt: 'Black AIDMA hang tag with gold logo' },
    gallery: [
      { src: photo('hang-tag-black'), alt: 'Black AIDMA hang tag with gold logo' },
      { src: photo('hang-tag-scalloped'), alt: 'Scalloped ivory AIDMA UK hang tag' },
      { src: photo('hang-tag-kraft'), alt: 'Kraft AIDMA premium hang tag' },
      { src: photo('hang-tag-burgundy'), alt: 'Burgundy AIDMA hang tag with ribbon' },
      { src: photo('hang-tags-collection'), alt: 'A collection of AIDMA hang tags and labels' },
      { src: hangTag, alt: 'Gold foil AIDMA hang tag on a rust jumper', position: '50% 55%' },
      { src: embossedTag, alt: 'Ivory hang tag with a blind embossed A' },
    ],
    whatIs: {
      title: 'The first thing a customer touches',
      body: [
        'A hangtag introduces your brand before the garment is tried on. Board, texture and finish all say something about quality.',
        'We develop tags and swing tickets with you, from board and print to finishing, strings and fasteners, with barcode, QR and variable data where required.',
      ],
    },
    materials: ['Custom paperboards', 'Recycled and kraft boards', 'Textured papers', 'Duplex and triplex boards'],
    finishes: ['Embossing and debossing', 'Foil stamping', 'Die-cutting', 'Spot UV and lamination'],
    customisation: ['Barcodes and QR codes', 'Variable data', 'Strings, seals and fasteners', 'Shapes and sizes to your design'],
    uses: ['Brand hangtags', 'Swing tickets', 'Price tickets', 'Story and collection tags'],
    faqs: [
      { q: 'Can you print barcodes and variable data on swing tickets?', a: 'Yes. Barcode, QR and variable data options are available according to your requirements.' },
      { q: 'Do you supply strings and fasteners?', a: 'Yes. Tags can be supplied with strings, seals or fasteners to suit your garments.' },
      moq,
    ],
    closing: 'A first impression worth holding on to.',
  },
  {
    slug: 'price-tickets',
    name: 'Price Tickets',
    group: 'Hangtags & Packaging',
    tagline: 'Accurate data, every ticket',
    summary: 'Variable data price tickets printed to retailer templates: prices, sizes, barcodes and SKUs.',
    cover: { src: photo('price-tickets-beige'), alt: 'AIDMA price tickets with barcodes' },
    gallery: [
      { src: photo('price-tickets-beige'), alt: 'AIDMA price tickets with barcodes' },
      { src: photo('price-ticket-black'), alt: 'Black AIDMA price ticket' },
    ],
  },
  {
    slug: 'paper-and-cardboard-packaging',
    name: 'Packaging & Shopping Bags',
    group: 'Hangtags & Packaging',
    tagline: 'Boxes, sleeves, bags and cartons',
    summary: 'Retail boxes, gift boxes, sleeves, inserts, hosiery and underwear packaging, paper bags and garment cartons.',
    cover: { src: boxes, alt: 'Stack of AIDMA branded boxes', position: '30% 40%' },
    gallery: [
      { src: boxes, alt: 'Branded boxes' },
      { src: packagingCompliance, alt: 'Navy gift bag with ribbon, recyclable box and specification sheet' },
      { alt: 'Paper carrier bags', tone: 'oat' },
      { alt: 'Hosiery packaging with insert', tone: 'sand' },
      { alt: 'Garment cartons', tone: 'stone' },
    ],
    whatIs: {
      title: 'Packaging that carries your brand',
      body: [
        'Packaging needs to present the product well, protect it and suit how it is handled and sold.',
        'We develop retail and gift boxes, sleeves, inserts, hosiery and underwear packaging, paper bags and garment cartons, sampled before bulk.',
      ],
    },
    materials: ['Paper and board', 'Recycled board', 'Kraft papers', 'Corrugated board'],
    finishes: ['Foil and emboss', 'Matt and soft-touch lamination', 'Spot UV', 'Die-cut windows and handles'],
    customisation: ['Custom sizes and structures', 'Inside and outside print', 'Inserts and sleeves', 'Recyclable options where suitable'],
    uses: ['Retail boxes', 'Gift boxes', 'Hosiery and underwear packaging', 'Paper bags and garment cartons'],
    faqs: [
      { q: 'Do you make structural samples?', a: 'Yes. We make samples so you can check fit, strength and presentation before bulk production.' },
      moq,
    ],
    closing: 'Packaging that arrives as beautifully as it leaves.',
  },
  {
    slug: 'polybags-and-protective-packaging',
    name: 'Polybags & Protective Packaging',
    group: 'Hangtags & Packaging',
    tagline: 'Garment protection',
    summary: 'Garment protection solutions developed around handling, distribution and customer-specific performance requirements.',
    cover: { alt: 'Folded garment in a protective polybag', tone: 'stone' },
    gallery: [
      { alt: 'Garment polybags with printed warnings', tone: 'stone' },
      { alt: 'Resealable polybags', tone: 'sand' },
      { alt: 'Protective garment covers', tone: 'oat' },
    ],
    whatIs: {
      title: 'Protection that fits the journey',
      body: [
        'Protective packaging keeps garments clean and undamaged from the factory to the customer.',
        'We develop polybags and protective packaging around how your products are handled and distributed, and around your customers’ performance requirements.',
      ],
    },
    materials: ['Polyethylene films', 'Recycled-content films', 'Alternative materials where suitable'],
    finishes: ['Printed warnings and branding', 'Self-seal and resealable closures', 'Vent holes and hang holes'],
    customisation: ['Sizes to suit each product', 'Film thickness to suit handling', 'Retailer-specific requirements'],
    uses: ['Garment polybags', 'E-commerce packaging', 'Protective covers', 'Distribution packaging'],
    faqs: [
      { q: 'Can you meet retailer packaging requirements?', a: 'Share your retailer’s packaging requirements and we will develop options to meet them.' },
      moq,
    ],
    closing: 'Delivered in the condition it was made.',
  },
  {
    slug: 'self-adhesive-labels',
    name: 'Self-Adhesive Labels',
    group: 'Hangtags & Packaging',
    tagline: 'Retail identification',
    summary: 'Barcode labels, size strips, price and hygiene stickers and other retail identification products.',
    cover: { src: photo('adhesive-labels-denim'), alt: 'Self-adhesive size labels on folded jeans' },
    gallery: [
      { src: photo('adhesive-labels-denim'), alt: 'Self-adhesive size labels on folded jeans' },
      { src: photo('adhesive-size-labels'), alt: 'Self-adhesive size labels on polo shirts' },
    ],
    whatIs: {
      title: 'The details retail depends on',
      body: [
        'Self-adhesive labels carry the information stores and systems rely on: barcodes, sizes, prices and hygiene notices.',
        'We print to your data and retailer templates, ready to apply on the production line.',
      ],
    },
    materials: ['Self-adhesive papers', 'Self-adhesive films', 'Removable and permanent adhesives'],
    finishes: ['Variable data printing', 'Kiss-cut stickers', 'Supplied on rolls or sheets'],
    customisation: ['Barcodes', 'Size strips', 'Price stickers', 'Hygiene stickers'],
    uses: ['Barcode labels', 'Size strips', 'Price and hygiene stickers', 'Carton and retail identification'],
    faqs: [
      { q: 'Can you print from our order data?', a: 'Yes. Variable data such as barcodes, sizes and prices can be printed from your order files.' },
      moq,
    ],
    closing: 'Every detail correct, every time.',
  },

  /* ---------------- Trims & Accessories ---------------- */
  {
    slug: 'trims-and-accessories',
    name: 'Complete Your Product',
    group: 'Trims & Accessories',
    tagline: 'Details that complete the garment',
    summary:
      'Metal plates and badges, cords, ribbons, buttons, tag fasteners, seals, woven tapes, webbing and decorative patches designed to complement the garment and brand identity.',
    cover: { src: photo('labels-tags-flat-lay'), alt: 'AIDMA labels and tags laid out together' },
    gallery: [
      { src: photo('labels-tags-flat-lay'), alt: 'AIDMA labels and tags laid out together' },
      { src: photo('hang-tags-collection'), alt: 'Hang tags, labels and size tabs' },
      { src: photo('woven-labels-flat-lay'), alt: 'Woven labels and size tabs' },
    ],
    whatIs: {
      title: 'Consistent details, one partner',
      body: [
        'Trims carry your brand onto the outside of the garment. Developing them with your labels and tags keeps colours, finishes and timing aligned.',
        'We develop trims and accessories to your artwork and coordinate them with the rest of your labelling and packaging.',
      ],
    },
    materials: ['Metal', 'Cords and ribbons', 'Woven tapes and webbing', 'Buttons', 'Decorative patches'],
    finishes: ['Engraving and embossing', 'Plated and coloured metal finishes', 'Printed and woven details'],
    customisation: ['Shapes and sizes to your design', 'Colours matched to your references', 'Seals and tag fasteners'],
    uses: ['Metal plates and badges', 'Cords and ribbons', 'Buttons and fasteners', 'Tapes, webbing and patches'],
    faqs: [{ q: 'Can you match trims to our labels?', a: 'Yes. Developing trims alongside your labels and tags helps keep colours and finishes consistent across the garment.' }, moq],
    closing: 'The finishing touch, finished properly.',
  },
]

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug)

/** The main products, without the ones that sit under another (care labels under printed labels…), for short lists. */
export const mainProducts = products.filter((p) => !products.some((o) => o.family?.includes(p.slug)))

/** Old product addresses and where they now live (used for redirects). */
export const productRedirects: Record<string, string> = {
  'care-and-size-labels': 'care-labels',
  'hang-tags': 'hangtags-and-swing-tickets',
  adhesives: 'self-adhesive-labels',
  patches: 'leather-and-rubber-labels',
  'complete-your-product': 'trims-and-accessories',
  packaging: 'paper-and-cardboard-packaging',
}
