/**
 * Company details and navigation, in one place.
 * Values in [square brackets] are placeholders still to be confirmed by AIDMA UK.
 */
export const company = {
  name: 'AIDMA UK Ltd',
  shortName: 'AIDMA UK',
  tagline: 'Labelling and packaging your success',
  email: '[info@aidma.co.uk]',
  emailHref: 'mailto:info@aidma.co.uk',
  phone: '[+44 (0)00 0000 0000]',
  phoneHref: 'tel:+440000000000',
  addressLines: ['[Street address]', '[Town / City]', '[Postcode]', 'United Kingdom'],
  hours: 'Monday to Friday, 9:00 to 17:30 (UK time)',
  companyNumber: '[Company no. 00000000]',
  /** Used for the Google Maps embed on the Contact page. Replace with the full office address. */
  mapQuery: 'United Kingdom',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],
}

/** `mega` names the dropdown (see data/menus.ts) that opens from this item. */
export type NavItem = { label: string; to: string; mega?: 'products' | 'solutions' }

/** Final main navigation, as agreed in the page brief. */
export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products', mega: 'products' },
  { label: 'Creative Solutions', to: '/creative-solutions', mega: 'solutions' },
  { label: 'Global Network', to: '/global-network' },
  { label: 'Sustainability', to: '/sustainability' },
  { label: 'Quality & Compliance', to: '/quality-compliance' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact Us', to: '/contact' },
]

export const footerPages = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Sitemap', to: '/sitemap' },
]
