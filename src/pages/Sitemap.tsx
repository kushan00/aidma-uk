import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { PageHero } from '../components/ui/PageHero'
import { products } from '../data/products'
import { footerPages, mainNav } from '../data/site'
import { useTitle } from '../lib/useTitle'

export default function Sitemap() {
  useTitle('Sitemap')
  const groups = [
    { title: 'Main pages', links: mainNav.map((n) => ({ label: n.label, to: n.to })) },
    { title: 'Products & Solutions', links: [{ label: 'All products', to: '/products' }, ...products.map((p) => ({ label: p.name, to: `/products/${p.slug}` }))] },
    {
      title: 'Useful links',
      links: [
        { label: 'Product enquiry', to: '/contact?type=product#enquiry' },
        { label: 'Request samples', to: '/contact?type=samples#enquiry' },
        { label: 'Design your label', to: '/design-your-label' },
        { label: 'Digital Product Passport', to: '/innovation-technology#dpp' },
        { label: 'Certifications', to: '/quality-compliance#certifications' },
        ...footerPages,
      ],
    },
  ]
  return (
    <>
      <PageHero compact eyebrow="Sitemap" title="Every page, in one place." trail={[{ label: 'Sitemap' }]} />
      <section className="wrap section grid gap-14 md:grid-cols-3">
        {groups.map((g) => (
          <div key={g.title} data-reveal>
            <h2 className="border-b border-gold pb-4 font-serif text-[30px] text-navy">{g.title}</h2>
            <ul>
              {g.links.map((l) => (
                <li key={l.to} className="border-b border-gold-soft">
                  <Link to={l.to} className="group flex items-center justify-between py-3.5 text-body transition-colors hover:text-navy">
                    <span className="transition-transform duration-500 ease-silk group-hover:translate-x-2">{l.label}</span>
                    <ArrowUpRight size={16} strokeWidth={1.25} className="text-gold opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  )
}
