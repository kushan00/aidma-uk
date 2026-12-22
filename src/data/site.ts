/**
 * Company details and navigation, in one place.
 * Values in [square brackets] are placeholders still to be confirmed by AIDMA UK.
 */
export const company = {
  name: 'AIDMA UK Ltd',
  shortName: 'AIDMA UK',
  tagline: 'Labelling and packaging your success',
  strapline: 'One Global Partner. Endless Possibilities.',
  email: 'info@aidma.co.uk',
  emailHref: 'mailto:info@aidma.co.uk',
  phone: '+44 (0)1923 313024',
  phoneHref: 'tel:+441923313024',
  addressLines: ['CP House, Otterspool Way', 'Watford, WD25 8HR', 'United Kingdom'],
  hours: '[Monday to Friday, 9:00 to 17:30 (UK time): to be confirmed]',
  companyNumber: '[Company no. 00000000]',
  /** Used for the Google Maps embed on the Contact page. */
  mapQuery: 'CP House, Otterspool Way, Watford WD25 8HR',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],
}

/** The five marketing principles behind the name AIDMA, and what each means for a label, tag or box. */
export const aidma = [
  { letter: 'A', word: 'Attention', meaning: 'A label, tag or box that is noticed first, on the rail and on the shelf.' },
  { letter: 'I', word: 'Interest', meaning: 'Materials and finishes that invite a closer look and a touch.' },
  { letter: 'D', word: 'Desire', meaning: 'Details that make a product feel worth owning.' },
  { letter: 'M', word: 'Memory', meaning: 'A brand identity customers remember long after the purchase.' },
  { letter: 'A', word: 'Action', meaning: 'The confidence that turns a second look into a purchase.' },
]

/** `mega` names the dropdown (see data/menus.ts) that opens from this item. */
export type NavItem = { label: string; to: string; mega?: 'products' | 'solutions' }

/** Main navigation, as set out in the approved website copy. */
export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products & Solutions', to: '/products', mega: 'products' },
  { label: 'Global Manufacturing', to: '/global-manufacturing' },
  { label: 'Innovation & Technology', to: '/innovation-technology', mega: 'solutions' },
  { label: 'Inspiration', to: '/inspiration' },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'Quality & Compliance', to: '/quality-compliance' },
  { label: 'Contact Us', to: '/contact' },
]

export const footerPages = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Sitemap', to: '/sitemap' },
]
