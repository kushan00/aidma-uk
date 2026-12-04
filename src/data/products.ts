import hangTag from '../assets/images/hang-tag.jpg'
import collar from '../assets/images/label-collar.jpg'
import jacket from '../assets/images/label-jacket.jpg'
import boxes from '../assets/images/packaging-boxes.jpg'

export type Tone = 'sand' | 'oat' | 'stone' | 'taupe' | 'navy'

export type Picture = { src?: string; alt: string; tone?: Tone; position?: string }

export type Product = {
  slug: string
  name: string
  group: 'Labels' | 'Tags & tickets' | 'Packaging & trims' | 'Smart labels'
  tagline: string
  summary: string
  cover: Picture
  gallery: Picture[]
  whatIs: { title: string; body: string[] }
  materials: string[]
  finishes: string[]
  customisation: string[]
  uses: string[]
  faqs: { q: string; a: string }[]
  closing: string
  note?: string
}

export const products: Product[] = [
  {
    slug: 'woven-labels',
    name: 'Woven Labels',
    group: 'Labels',
    tagline: 'The signature woven into every garment',
    summary:
      'Damask, satin and taffeta labels woven in fine detail, finished to sit softly against the skin and last as long as the garment.',
    cover: { src: jacket, alt: 'Ivory woven AIDMA label stitched into a wool jacket', position: '50% 40%' },
    gallery: [
      { src: jacket, alt: 'Woven label on a wool jacket' },
      { alt: 'Damask main label, close up', tone: 'navy' },
      { src: collar, alt: 'Satin label inside a shirt collar' },
      { alt: 'Folded woven labels on a roll', tone: 'stone' },
      { alt: 'Woven size tabs', tone: 'taupe' },
    ],
    whatIs: {
      title: 'What is a woven label?',
      body: [
        'A woven label is made on a jacquard loom: your logo and text are built from the threads themselves rather than printed on top. The result is crisp, durable and unmistakably premium.',
        'We help you choose the right weave for the job, from high-definition damask for fine lettering to soft satin for next-to-skin comfort, then finish and fold each label to suit how it will be sewn.',
      ],
    },
    materials: ['High-definition damask', 'Satin', 'Taffeta', 'Cotton', 'Recycled polyester yarn', 'Metallic and lurex yarns'],
    finishes: ['Heat-cut or ultrasonic edges', 'Centre fold, end fold, loop fold, mitre fold', 'Iron-on or adhesive backing', 'Soft-wash finishing', 'Laser cut shapes'],
    customisation: ['Up to 12 thread colours', 'Any size and shape', 'Pantone thread matching', 'Woven RFID option', 'Brand, size and composition labels as a set'],
    uses: ['Main brand labels', 'Neck and side-seam labels', 'Size tabs', 'Flag labels and loops'],
    faqs: [
      { q: 'What is the difference between damask and satin?', a: 'Damask uses a dense, fine thread for sharp detail and a durable label. Satin uses a smoother thread with a natural sheen, softer against the skin but slightly less detailed.' },
      { q: 'What is your minimum order quantity?', a: '[Minimum order quantity to be confirmed]. We can advise on economical runs when you are trialling a new range.' },
      { q: 'How long does sampling take?', a: 'Typically [5 to 7] working days from artwork approval, depending on weave and finish. We will confirm the timing with your quote.' },
      { q: 'Can you match our brand colours?', a: 'Yes. We match thread colours to your Pantone references and send physical samples for approval before production.' },
    ],
    closing: 'Small in size. Powerful in identity.',
  },
  {
    slug: 'printed-labels',
    name: 'Printed Labels',
    group: 'Labels',
    tagline: 'Bold colour, lasting print',
    summary:
      'Screen, rotary and digitally printed labels on satin, cotton and nylon tapes, for detailed artwork, gradients and clean, wash-fast colour.',
    cover: { alt: 'Printed satin labels in a range of colours', tone: 'stone' },
    gallery: [
      { alt: 'Screen printed cotton tape labels', tone: 'stone' },
      { alt: 'Rotary printed satin care labels', tone: 'oat' },
      { alt: 'Digitally printed label with gradient artwork', tone: 'navy' },
      { alt: 'Heat transfer printed neck label', tone: 'taupe' },
    ],
    whatIs: {
      title: 'Why choose a printed label?',
      body: [
        'Printing lets you reproduce fine artwork, gradients and photographic detail that weaving cannot, on tapes that stay soft and flexible.',
        'From tagless heat-transfer neck prints to screen-printed cotton tapes, we match the method to your fabric, artwork and wash requirements.',
      ],
    },
    materials: ['Satin tapes', 'Cotton tapes', 'Nylon taffeta', 'Polyester', 'Recycled polyester tapes', 'Heat-transfer film'],
    finishes: ['Rotary and flexo print', 'Screen print', 'Digital print', 'Heat transfer (tagless)', 'Wash-resistant inks'],
    customisation: ['Pantone colour matching', 'Single or double-sided', 'Cut and fold to suit', 'Variable data and numbering', 'Water-based and eco inks'],
    uses: ['Brand and neck labels', 'Tagless prints', 'Sportswear and lingerie', 'Promotional labels'],
    faqs: [
      { q: 'Will printed labels survive washing?', a: 'Yes. We select ink systems and tapes for the wash and care conditions of your garment, and test samples before bulk production.' },
      { q: 'What is a tagless label?', a: 'A heat-transfer print applied directly to the fabric, so there is no label to scratch. It is common on T-shirts, sportswear and baby wear.' },
    ],
    closing: 'Every colour, exactly as you imagined it.',
  },
  {
    slug: 'care-and-size-labels',
    name: 'Care & Size Labels',
    group: 'Labels',
    tagline: 'Clear information. Built to last.',
    summary:
      'Compliant care, composition and size labels in every language your markets need, printed to stay legible wash after wash.',
    cover: { alt: 'Care labels with washing symbols and composition text', tone: 'oat' },
    gallery: [
      { alt: 'Multi-language care label booklet', tone: 'oat' },
      { alt: 'Satin care label with washing symbols', tone: 'sand' },
      { alt: 'Woven size tabs', tone: 'stone' },
      { alt: 'Printed composition labels on a roll', tone: 'taupe' },
    ],
    whatIs: {
      title: 'Compliance, handled for you',
      body: [
        'Care labels carry legal information: fibre composition, care symbols, origin and the details your buyers require. Getting them right protects your brand.',
        'We work from your buyer manuals and market rules to set up correct symbols, translations and layouts, then print on tapes chosen for comfort and durability.',
      ],
    },
    materials: ['Satin', 'Nylon taffeta', 'Cotton', 'Tyvek and non-woven tapes', 'Recycled polyester'],
    finishes: ['Thermal transfer print', 'Rotary print', 'Multi-page booklets', 'Ultrasonic cut', 'Soft-touch coating'],
    customisation: ['Multi-language layouts', 'ISO 3758 care symbols', 'Barcodes and variable data', 'Size and style coding', 'Buyer-specific templates'],
    uses: ['Care and composition labels', 'Size labels', 'Country of origin labels', 'Traceability and batch labels'],
    faqs: [
      { q: 'Can you check our care label content?', a: 'We review layouts against your buyer requirements and the destination market, and flag anything that needs your attention before printing.' },
      { q: 'Can you print variable data such as style numbers?', a: 'Yes. We print sizes, style codes, batch numbers and barcodes from your order data.' },
    ],
    closing: 'The information your customers rely on, made to last.',
  },
  {
    slug: 'hang-tags',
    name: 'Hang Tags',
    group: 'Tags & tickets',
    tagline: 'A signature detail that speaks first',
    summary:
      'Embossed, foiled and textured hang tags on premium boards, with strings, seals and pins chosen to feel as considered as the garment.',
    cover: { src: hangTag, alt: 'AIDMA hang tag with gold foil logo on a rust jumper', position: '50% 55%' },
    gallery: [
      { src: hangTag, alt: 'Gold foil hang tag on a rust jumper' },
      { alt: 'Blind embossed hang tag on textured board', tone: 'oat' },
      { alt: 'Navy duplex board tag with champagne foil', tone: 'navy' },
      { alt: 'Recycled kraft hang tags with cotton strings', tone: 'taupe' },
      { alt: 'Die-cut tag shapes', tone: 'stone' },
    ],
    whatIs: {
      title: 'The first thing a customer touches',
      body: [
        'A hang tag introduces your brand before the garment is even tried on. Board weight, texture and finish all say something about quality.',
        'We develop tags with you from first idea to approved sample: shape, board, print, finishing, string and seal, all matched to your brand guidelines.',
      ],
    },
    materials: ['FSC-certified boards', 'Recycled and kraft boards', 'Cotton paper', 'Textured and laid papers', 'Duplex and triplex boards'],
    finishes: ['Hot foil stamping', 'Blind emboss and deboss', 'Spot UV and soft-touch lamination', 'Painted and gilded edges', 'Die-cut shapes'],
    customisation: ['Strings, ribbons and safety pins', 'Seals and toggles', 'Eyelets and reinforced holes', 'QR codes and barcodes', 'NFC or RFID inlays'],
    uses: ['Brand tags', 'Collection and story tags', 'Swing tickets', 'Gift and accessory tags'],
    faqs: [
      { q: 'Can you make tags from recycled board?', a: 'Yes. We offer FSC-certified, recycled and alternative fibre boards, and can advise on finishes that keep tags recyclable.' },
      { q: 'Do you supply the strings and fasteners?', a: 'Yes. We supply tags with strings, pins, seals or loops attached, ready for your factory to apply.' },
    ],
    closing: 'A first impression worth holding on to.',
  },
  {
    slug: 'price-tickets',
    name: 'Price Tickets',
    group: 'Tags & tickets',
    tagline: 'Accurate data, every ticket',
    summary:
      'Variable data price tickets, stickers and barcode labels, printed from your order files and checked for accuracy before they ship.',
    cover: { alt: 'Price tickets with barcodes and size data', tone: 'sand' },
    gallery: [
      { alt: 'Variable data price tickets', tone: 'sand' },
      { alt: 'Barcode stickers on a roll', tone: 'stone' },
      { alt: 'Multi-currency price ticket', tone: 'oat' },
      { alt: 'Retailer ticket templates', tone: 'taupe' },
    ],
    whatIs: {
      title: 'Variable data, without the errors',
      body: [
        'Price tickets carry the details your stores and systems depend on: prices, sizes, colours, barcodes and article numbers.',
        'We print directly from your order data or retailer portals, run barcode verification, and pack tickets by order so they are easy to apply.',
      ],
    },
    materials: ['Coated and uncoated boards', 'Self-adhesive papers and films', 'Synthetic papers', 'Recycled boards'],
    finishes: ['Thermal and digital print', 'Perforations', 'Kiss-cut stickers', 'Overprinting on pre-printed stock'],
    customisation: ['EAN and UPC barcodes', 'Multi-currency pricing', 'Retailer-approved templates', 'RFID price tickets', 'Packing by size and order'],
    uses: ['Price tickets', 'Size and barcode stickers', 'Carton labels', 'Promotional stickers'],
    faqs: [
      { q: 'Can you work with retailer ticket systems?', a: 'Yes. We print to approved retailer templates and can receive data from your order files or retailer platforms. Tell us which retailers you supply.' },
      { q: 'How do you make sure barcodes scan?', a: 'Barcodes are verified during production, and we check data against your order before tickets are packed.' },
    ],
    closing: 'Every detail correct, every time.',
  },
  {
    slug: 'packaging',
    name: 'Packaging',
    group: 'Packaging & trims',
    tagline: 'Boxes, bags & bespoke packaging',
    summary:
      'Mailer boxes, rigid boxes, carrier bags, dust bags and polybags, designed for presentation, protection and a smaller footprint.',
    cover: { src: boxes, alt: 'Stack of AIDMA branded mailer boxes', position: '30% 40%' },
    gallery: [
      { src: boxes, alt: 'Branded mailer boxes' },
      { alt: 'Rigid gift box with foil logo', tone: 'navy' },
      { alt: 'Paper carrier bags with rope handles', tone: 'oat' },
      { alt: 'Cotton dust bags', tone: 'sand' },
      { alt: 'Recycled polybags', tone: 'stone' },
    ],
    whatIs: {
      title: 'Packaging that carries your brand home',
      body: [
        'Packaging is where a purchase becomes an experience. It needs to look right, protect the product and meet your sustainability goals.',
        'We design and produce e-commerce mailers, retail carrier bags, rigid boxes and protective packaging, sampling structure and print before bulk.',
      ],
    },
    materials: ['FSC-certified paper and board', 'Recycled corrugated board', 'Kraft papers', 'Organic and recycled cotton', 'Recycled and compostable films'],
    finishes: ['Hot foil and emboss', 'Matt and soft-touch lamination', 'Spot UV', 'Water-based inks', 'Ribbon, rope and die-cut handles'],
    customisation: ['Custom sizes and structures', 'Inside and outside print', 'Tissue paper and stickers', 'Inserts and trays', 'Plastic-free options'],
    uses: ['E-commerce mailers', 'Carrier bags', 'Gift and rigid boxes', 'Dust bags and polybags'],
    faqs: [
      { q: 'Can you produce plastic-free packaging?', a: 'Yes. We offer paper mailers, recycled and compostable films and cotton dust bags. We will recommend options that suit your products and shipping.' },
      { q: 'Do you make structural samples?', a: 'Yes. We make blank and printed samples so you can check fit, strength and presentation before bulk production.' },
    ],
    closing: 'Packaging that arrives as beautifully as it leaves.',
  },
  {
    slug: 'trims-and-accessories',
    name: 'Trims & Accessories',
    group: 'Packaging & trims',
    tagline: 'The finishing details',
    summary:
      'Patches, badges, drawcords, tapes, buttons and branded hardware that complete a garment and repeat your brand in the details.',
    cover: { alt: 'Leather patch, drawcord tips and branded trims', tone: 'taupe' },
    gallery: [
      { alt: 'Debossed leather and PU patches', tone: 'taupe' },
      { alt: 'Silicone and rubber badges', tone: 'navy' },
      { alt: 'Printed drawcords and tips', tone: 'stone' },
      { alt: 'Woven and jacquard tapes', tone: 'oat' },
    ],
    whatIs: {
      title: 'Consistent details, one supplier',
      body: [
        'Trims carry your brand onto the outside of the garment. Sourcing them with your labels and tags keeps colours, finishes and timing aligned.',
        'We develop patches, badges, tapes and hardware to your artwork, and coordinate production with the rest of your labelling programme.',
      ],
    },
    materials: ['Leather, Jacron and PU', 'Silicone and rubber', 'Cotton and polyester tapes', 'Metal and recycled hardware', 'Embroidery threads'],
    finishes: ['Deboss and emboss', 'Laser engraving', 'Embroidery', 'Screen and digital print', 'Antique and matt metal finishes'],
    customisation: ['Custom shapes and moulds', 'Colour matching', 'Sew-on, heat-seal or adhesive backs', 'Recycled material options'],
    uses: ['Jeans and outerwear patches', 'Drawcords and toggles', 'Jacquard tapes', 'Buttons, rivets and zip pullers'],
    faqs: [
      { q: 'Can you match trims to our labels?', a: 'Yes. Developing trims with your labels and tags lets us keep colours and finishes consistent across the garment.' },
    ],
    closing: 'The finishing touch, finished properly.',
  },
  {
    slug: 'rfid-smart-labels',
    name: 'RFID & Smart Labels',
    group: 'Smart labels',
    tagline: 'Labels that connect products',
    summary:
      'RFID, NFC and QR-enabled labels and tags for stock accuracy, traceability and Digital Product Passport readiness.',
    note: 'Offered where applicable: availability depends on programme and retailer requirements.',
    cover: { alt: 'RFID inlay inside a care label', tone: 'navy' },
    gallery: [
      { alt: 'RFID inlay on a hang tag', tone: 'navy' },
      { alt: 'Woven label with RFID', tone: 'stone' },
      { alt: 'NFC tag being scanned by a phone', tone: 'oat' },
      { alt: 'QR code care label', tone: 'sand' },
    ],
    whatIs: {
      title: 'Information that travels with the product',
      body: [
        'Smart labels add a digital layer to physical products. RFID speeds up stock counts and dispatch, while NFC and QR codes let customers see materials, origin and care with a single scan.',
        'We supply encoded RFID tickets, care labels and hang tags to retailer standards, and can help you prepare for Digital Product Passport requirements.',
      ],
    },
    materials: ['UHF RAIN RFID inlays', 'NFC inlays', 'Printed QR codes', 'Woven and printed label carriers', 'Paper and synthetic tag carriers'],
    finishes: ['Encoding and verification', 'Inlay embedding in labels and tags', 'Variable data printing', 'Tamper-evident options'],
    customisation: ['Retailer-approved inlays', 'Encoding to your data', 'Combined RFID price tickets', 'Digital Product Passport links'],
    uses: ['Retail inventory', 'Source tagging', 'Traceability', 'Customer information and authenticity'],
    faqs: [
      { q: 'Which retailers require RFID?', a: 'Many large retailers now require RFID source tagging. Tell us who you supply and we will confirm the approved inlays and encoding rules.' },
      { q: 'What is a Digital Product Passport?', a: 'A digital record of a product’s materials, origin and care, linked by QR code, NFC or RFID. Upcoming EU rules will require it for textiles.' },
    ],
    closing: 'Ready for the next generation of labelling.',
  },
]

export const productGroups = ['Labels', 'Tags & tickets', 'Packaging & trims', 'Smart labels'] as const

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug)
