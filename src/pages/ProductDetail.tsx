import { Check } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { ButtonLink } from '../components/ui/Button'
import { CertSeal } from '../components/ui/CertSeal'
import { CtaBand } from '../components/ui/CtaBand'
import { Faq } from '../components/ui/Faq'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { ProductCard } from '../components/ui/ProductCard'
import { Rail } from '../components/ui/Rail'
import { SectionHead } from '../components/ui/SectionHead'
import { certificates } from '../data/certificates'
import { getProduct, productRedirects, products } from '../data/products'
import { useTitle } from '../lib/useTitle'

/** Products the label designer can preview, and where it should start. */
const designerFor: Record<string, string> = {
  'woven-labels': 'woven',
  'printed-labels': 'care',
  'hangtags-and-swing-tickets': 'swing',
  'leather-and-rubber-labels': 'leather',
  'trims-and-accessories': 'metal',
}

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  useTitle(product?.name ?? 'Products')
  if (!product) {
    // Earlier product addresses: send visitors to where the product lives now.
    if (slug === 'rfid-smart-labels') return <Navigate to="/innovation-technology#rfid" replace />
    if (slug && productRedirects[slug]) return <Navigate to={`/products/${productRedirects[slug]}`} replace />
    return <Navigate to="/products" replace />
  }

  const related = products.filter((p) => p.slug !== product.slug)
  const enquiry = `/contact?type=product&product=${product.slug}#enquiry`
  const designFor = designerFor[product.slug]

  return (
    <>
      <PageHero
        eyebrow={product.group}
        title={product.name}
        intro={product.summary}
        trail={[{ label: 'Products & Solutions', to: '/products' }, { label: product.name }]}
        picture={product.cover}
        actions={
          <>
            <ButtonLink to={enquiry} arrow>
              Enquire about {product.name.toLowerCase()}
            </ButtonLink>
            <ButtonLink to="/contact?type=samples#enquiry" variant="line">
              Request samples
            </ButtonLink>
            {designFor && (
              <ButtonLink to={`/design-your-label?product=${designFor}`} variant="line">
                Design your label
              </ButtonLink>
            )}
          </>
        }
      />

      {/* Photo band: moves by itself */}
      <section aria-label={`${product.name} gallery`} className="pt-[clamp(56px,7vw,96px)]">
        <Rail label={`${product.name} gallery`} speed={30} controls={false} itemClass="w-[72vw] sm:w-[420px]">
          {product.gallery.map((g, i) => (
            <figure key={i}>
              <Media picture={g} className="aspect-[4/3]" />
              <figcaption className="mt-3 text-[13px] text-muted">{g.alt}</figcaption>
            </figure>
          ))}
        </Rail>
      </section>

      {/* What is it */}
      <section className="wrap section grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
        <div data-reveal>
          <p className="eyebrow">Overview</p>
          {product.note && <p className="mt-6 max-w-[320px] border-l-2 border-gold pl-4 text-[14px] text-muted">{product.note}</p>}
        </div>
        <div className="flex flex-col gap-6">
          <h2 className="title" data-reveal>
            {product.whatIs.title}
          </h2>
          {product.whatIs.body.map((p) => (
            <p key={p} className="lead" data-reveal>
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* At a glance */}
      <section className="bg-sand">
        <div className="wrap section">
          <SectionHead
            eyebrow="At a glance"
            title={
              <>
                Materials, finishes <em>and options.</em>
              </>
            }
            className="mb-14"
          />
          <div className="grid gap-px border border-gold-soft bg-gold-soft md:grid-cols-2 lg:grid-cols-4" data-reveal-group>
            {[
              ['Available materials', product.materials],
              ['Finishes', product.finishes],
              ['Customisation', product.customisation],
              ['Typical uses', product.uses],
            ].map(([title, list]) => (
              <div key={title as string} className="bg-cream p-8">
                <h3 className="font-serif text-[26px] leading-tight text-navy">{title as string}</h3>
                <ul className="mt-5 grid gap-2.5">
                  {(list as string[]).map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] text-body">
                      <Check size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry strip */}
      <section className="wrap section-sm">
        <div className="grid items-center gap-8 border border-gold p-8 md:grid-cols-[minmax(0,1fr)_auto] md:p-12" data-reveal>
          <div>
            <p className="eyebrow">Product enquiry</p>
            <p className="mt-4 font-serif text-[clamp(28px,3vw,38px)] font-light leading-tight text-navy">
              Tell us about your {product.name.toLowerCase()}: quantity, size and artwork. <em>We’ll come back with options.</em>
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <ButtonLink to={enquiry} arrow>
              Send an enquiry
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* FAQ and certifications */}
      <section className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="flex flex-col gap-8">
          <SectionHead eyebrow="Questions" title={<>Frequently asked <em>questions.</em></>} />
          <div className="flex flex-wrap gap-3" data-reveal>
            {certificates.slice(0, 4).map((c) => (
              <CertSeal key={c.id} short={c.short} name={c.name} size="sm" />
            ))}
          </div>
          <p className="text-[14px] text-muted" data-reveal>
            Certification and audit status depends on the product, facility and scope.{' '}
            <Link to="/quality-compliance#certifications" className="text-navy underline underline-offset-2">
              Quality & compliance
            </Link>
            .
          </p>
        </div>
        <Faq items={product.faqs} />
      </section>

      {/* Related products */}
      <section className="bg-sand py-[clamp(80px,10vw,128px)]">
        <Rail
          label="More products"
          speed={30}
          itemClass="w-[70vw] sm:w-[300px]"
          head={<SectionHead eyebrow="Products" title={<>Explore more <em>products.</em></>} />}
        >
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </Rail>
      </section>

      <CtaBand title={product.closing} primary={{ label: 'Start a project', to: enquiry }} />
    </>
  )
}
