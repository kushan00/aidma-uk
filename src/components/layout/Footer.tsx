import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router'
import logoLight from '../../assets/images/logo-light.png'
import { products } from '../../data/products'
import { company, footerPages, mainNav } from '../../data/site'

const companyLinks = [...mainNav.filter((n) => !['/', '/products', '/contact'].includes(n.to)), { label: 'Design your label', to: '/design-your-label' }]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-haze">
      <div aria-hidden="true" className="h-[3px] bg-gold" />
      <div className="wrap grid gap-12 pb-14 pt-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
        <div className="flex flex-col gap-6" data-reveal>
          <Link to="/" aria-label="AIDMA UK home" className="self-start">
            <img src={logoLight} alt="AIDMA UK Ltd" className="h-14 w-auto" />
          </Link>
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-soft">{company.strapline}</p>
          <p className="max-w-[340px] text-[15px] leading-relaxed text-dusk">
            A UK-based global manufacturer of garment labelling, packaging, trims and intelligent product identification solutions for the fashion and apparel industry.
          </p>
          <ul className="flex gap-3">
            {company.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-navy-line px-3.5 py-2 text-[12px] uppercase tracking-[0.14em] transition-colors hover:border-gold hover:text-cream"
                >
                  {s.label} <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal>
          <h2 className="mb-5 text-[12px] font-normal uppercase tracking-[0.2em] text-gold-soft">Products & Solutions</h2>
          <ul className="space-y-2.5 text-[15px]">
            {products.map((p) => (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`} className="transition-colors hover:text-cream hover:underline hover:underline-offset-4">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal>
          <h2 className="mb-5 text-[12px] font-normal uppercase tracking-[0.2em] text-gold-soft">Company</h2>
          <ul className="space-y-2.5 text-[15px]">
            {companyLinks.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-cream hover:underline hover:underline-offset-4">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal>
          <h2 className="mb-5 text-[12px] font-normal uppercase tracking-[0.2em] text-gold-soft">Contact us</h2>
          <ul className="space-y-4 text-[15px]">
            <li className="flex gap-3">
              <MapPin size={17} strokeWidth={1.25} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <span>{company.addressLines.join(', ')}</span>
            </li>
            <li>
              <a href={company.emailHref} className="flex gap-3 transition-colors hover:text-cream">
                <Mail size={17} strokeWidth={1.25} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.phoneHref} className="flex gap-3 transition-colors hover:text-cream">
                <Phone size={17} strokeWidth={1.25} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                {company.phone}
              </a>
            </li>
          </ul>
          <Link to="/contact" className="btn btn-ghost-light btn-sm mt-7">
            Get in touch
          </Link>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="wrap select-none overflow-hidden">
        <p className="translate-y-[18%] whitespace-nowrap text-center font-serif text-[clamp(52px,15vw,280px)] font-light leading-none tracking-[-0.02em] text-navy-soft">
          AIDMA <em>UK</em>
        </p>
      </div>

      <div className="relative border-t border-navy-line bg-navy-deep">
        <div className="wrap flex flex-col gap-4 py-6 text-[13px] text-dusk md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. {company.companyNumber}. Registered in England and Wales.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerPages.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="transition-colors hover:text-cream">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
