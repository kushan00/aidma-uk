/*
 * Product page copy from the client's `changes.docx` (15 December 2026), in UK spelling.
 * Every product page has: What is [Product]?, [Product] at a glance, Why choose AIDMA?, Made for, and a
 * brand-focused contact section with the closing line (`cta`).
 * Products not listed here (Printed Labels, Sublimation & DTF, Polybags) build the same sections from products.ts.
 */

export type ProductPage = {
  /** "What is a woven label?" */
  question: string
  intro: string
  /** Title of the "at a glance" block, e.g. "Woven labels at a glance". */
  glanceTitle: string
  glance: string[]
  why: string[]
  madeFor: string
  cta: string
}

export const productPages: Record<string, ProductPage> = {
  'woven-labels': {
    question: 'What is a woven label?',
    intro:
      'Woven labels bring your brand identity to life through carefully interlaced threads. Designed for durability, clarity and a premium finish, they add a distinctive touch to every garment.',
    glanceTitle: 'Woven labels at a glance',
    glance: ['High-definition logo and text reproduction', 'Durable woven construction', 'Custom colours and designs', 'Multiple fold and cutting options'],
    why: ['Precision in every weave', 'Consistent quality', 'Customised branding solutions', 'Attention to every detail'],
    madeFor: 'Fashion apparel, denim, knitwear, outerwear and premium clothing collections',
    cta: 'Every detail tells your brand story',
  },
  'care-labels': {
    question: 'What is a care label?',
    intro:
      'Care labels provide essential garment information, including washing instructions, fabric composition and product care guidance. Designed for clarity and durability, they help maintain garment quality while supporting brand communication.',
    glanceTitle: 'Care labels at a glance',
    glance: ['Clear washing and care instructions', 'Fabric composition information', 'Multiple printing and material options', 'Durable, legible text and symbols'],
    why: ['Clear and accurate information presentation', 'Reliable printing quality', 'Customisable label formats', 'Designed for garment-care requirements'],
    madeFor: 'Everyday apparel, fashion collections, sportswear, denim and children’s clothing',
    cta: 'Care instructions, crafted with clarity',
  },
  'rotary-printed-labels': {
    question: 'What are rotary printed labels?',
    intro:
      'Rotary printed labels offer an efficient solution for producing detailed garment information and branding at volume. With consistent print quality, they combine functionality with professional presentation.',
    glanceTitle: 'Rotary printed labels at a glance',
    glance: ['High-volume printing capability', 'Consistent repeat patterns', 'Clear text and fine details', 'Flexible material and colour options'],
    why: ['Production consistency', 'Efficient manufacturing processes', 'Custom design flexibility', 'Reliable quality control'],
    madeFor: 'Large-scale garment production, care labels, composition labels and fashion branding',
    cta: 'Consistency in every print',
  },
  'screen-printed-labels': {
    question: 'What are screen printed labels?',
    intro:
      'Screen printed labels use specialised printing techniques to create bold, defined graphics and text on textile materials. They offer a distinctive visual identity for garments and accessories.',
    glanceTitle: 'Screen printed labels at a glance',
    glance: ['Bold and vibrant colours', 'Defined graphic details', 'Custom artwork and branding', 'Flexible textile applications'],
    why: ['Strong visual impact', 'Tailored design solutions', 'Consistent print quality', 'Attention to colour and detail'],
    madeFor: 'Streetwear, sportswear, casual apparel and distinctive fashion collections',
    cta: 'Make your brand stand out',
  },
  'thermal-transfer-labels': {
    question: 'What are thermal transfer labels?',
    intro:
      'Thermal transfer labels are created by transferring printed information onto label materials using heat. They provide a practical solution for clear, precise and functional garment identification.',
    glanceTitle: 'Thermal transfer labels at a glance',
    glance: ['Sharp and readable text', 'Precise information printing', 'Suitable for variable data', 'Flexible label material options'],
    why: ['Accurate information reproduction', 'Reliable print performance', 'Customised label formats', 'Consistent presentation'],
    madeFor: 'Garment identification, care information, product codes and retail applications',
    cta: 'Precision in every detail',
  },
  'heat-transfers': {
    question: 'What are heat transfer labels?',
    intro:
      'Heat transfer labels create a smooth, integrated branding finish by applying designs directly onto garments. They offer an alternative to traditional sewn-in labels while maintaining a clean and modern appearance.',
    glanceTitle: 'Heat transfer labels at a glance',
    glance: ['Smooth, lightweight finish', 'Direct garment application', 'Custom logos and graphics', 'Flexible shapes and designs'],
    why: ['Modern branding solutions', 'Clean garment presentation', 'Custom design capabilities', 'Attention to application quality'],
    madeFor: 'T-shirts, activewear, sportswear, children’s apparel and lightweight garments',
    cta: 'Seamless branding. Lasting identity',
  },
  'self-adhesive-labels': {
    question: 'What are self-adhesive labels?',
    intro:
      'Self-adhesive labels provide a versatile solution for product identification, branding and retail communication. Designed for convenient application, they bring clarity and organisation to product packaging.',
    glanceTitle: 'Self-adhesive labels at a glance',
    glance: ['Easy application', 'Custom shapes and sizes', 'Barcode and product information', 'Various adhesive and finish options'],
    why: ['Customised labelling solutions', 'Clear and precise printing', 'Flexible design options', 'Consistent product presentation'],
    madeFor: 'Retail products, garment packaging, product identification and distribution',
    cta: 'The right label for every product',
  },
  'hangtags-and-swing-tickets': {
    question: 'What are hang tags?',
    intro:
      'Hang tags are an important part of a garment’s first impression. They communicate brand identity, product details and style through carefully designed materials, finishes and visual elements.',
    glanceTitle: 'Hang tags at a glance',
    glance: ['Custom shapes and dimensions', 'Premium paper and material options', 'Embossing, debossing and foil finishes', 'Customised strings and attachments'],
    why: ['Distinctive brand presentation', 'Premium finishing possibilities', 'Tailored design solutions', 'Attention to visual detail'],
    madeFor: 'Fashion brands, premium apparel, denim, accessories and retail collections',
    cta: 'Make a lasting first impression',
  },
  'price-tickets': {
    question: 'What are price tickets?',
    intro:
      'Price tickets provide essential retail information in a clear and organised format. Designed to support product identification and pricing, they combine practical functionality with brand presentation.',
    glanceTitle: 'Price tickets at a glance',
    glance: ['Clear pricing information', 'Barcode and product code options', 'Custom layouts and dimensions', 'Brand-specific designs'],
    why: ['Accurate information presentation', 'Flexible retail formats', 'Consistent printing quality', 'Customised brand requirements'],
    madeFor: 'Retail apparel, fashion stores, product displays and merchandise identification',
    cta: 'Retail information, clearly presented',
  },
  'leather-and-rubber-labels': {
    question: 'What are leather, Jacron and PU patches?',
    intro:
      'Patches add character and distinctive branding to garments. Available in different materials and textures, they bring depth, individuality and a refined finish to fashion products.',
    glanceTitle: 'Patches at a glance',
    glance: ['Leather, Jacron and PU materials', 'Custom logos and embossing', 'Various shapes and sizes', 'Textured and dimensional finishes'],
    why: ['Distinctive material choices', 'Customised branding', 'Detailed finishing options', 'Consistent product quality'],
    madeFor: 'Denim, jeans, jackets, casualwear and premium fashion collections',
    cta: 'Give your garments a distinctive edge',
  },
  'silicone-patches': {
    question: 'What are silicone patches?',
    intro:
      'Silicone patches create a modern branding effect through raised textures, defined shapes and flexible designs. They offer a distinctive visual and tactile element for garments and accessories.',
    glanceTitle: 'Silicone patches at a glance',
    glance: ['Three-dimensional branding', 'Flexible material construction', 'Custom colours and shapes', 'Raised and textured finishes'],
    why: ['Modern branding possibilities', 'Unique tactile finishes', 'Customised design solutions', 'Attention to detail'],
    madeFor: 'Sportswear, outerwear, activewear, bags and contemporary fashion',
    cta: 'Add dimension to your brand',
  },
  'paper-and-cardboard-packaging': {
    question: 'What is fashion packaging?',
    intro:
      'Packaging extends your brand experience beyond the garment itself. From shopping bags to product packaging, thoughtfully designed solutions create a consistent and memorable presentation.',
    glanceTitle: 'Packaging at a glance',
    glance: ['Custom branded shopping bags', 'Different paper and material options', 'Custom dimensions and structures', 'Premium printing and finishing'],
    why: ['Coordinated brand presentation', 'Customised packaging solutions', 'Attention to design and quality', 'Consistent visual identity'],
    madeFor: 'Fashion retail, apparel brands, boutiques, e-commerce and premium product collections',
    cta: 'Packaging that speaks your brand',
  },
  'trims-and-accessories': {
    question: 'What is a complete branding solution?',
    intro:
      'Every garment is made up of details that work together. A coordinated range of labels, tags, patches and packaging creates a unified brand experience from production to presentation.',
    glanceTitle: 'Complete branding at a glance',
    glance: ['Coordinated garment accessories', 'Consistent brand identity', 'Complementary materials and finishes', 'Customised product combinations'],
    why: ['Multiple accessory solutions under one roof', 'Coordinated branding options', 'Simplified product development', 'Attention to the complete brand experience'],
    madeFor: 'Fashion brands, apparel manufacturers, retail collections and complete garment development projects',
    cta: 'Bring every brand detail together',
  },
}
