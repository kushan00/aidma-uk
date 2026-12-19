import { Check } from 'lucide-react'
import { Navigate, useParams } from 'react-router'
import { ButtonLink } from '../components/ui/Button'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { ProductCard } from '../components/ui/ProductCard'
import { Rail } from '../components/ui/Rail'
import { SectionHead } from '../components/ui/SectionHead'
import { productPages, type ProductPage } from '../data/productPages'
import { getProduct, productRedirects, products, type Product } from '../data/products'
import { useTitle } from '../lib/useTitle'

/** Products the label designer can preview, and where it should start. */
const designerFor: Record<string, string> = {
  'woven-labels': 'woven',
  'printed-labels': 'care',
  'care-labels': 'care',
  'rotary-printed-labels': 'care',
  'screen-printed-labels': 'care',
  'hangtags-and-swing-tickets': 'swing',
  'leather-and-rubber-labels': 'leather',
  'silicone-patches': 'rubber',
  'trims-and-accessories': 'metal',
}

const defaultWhy = ['Development with your team, from brief to sample', 'Consistent quality across production', 'Manufacturing across our global network', 'Attention to every detail']

/** The page copy: from changes.docx where the client wrote it, otherwise built from the product data. */
function pageFor(p: Product): ProductPage {
  return (
    productPages[p.slug] ?? {
      question: p.whatIs?.title ?? p.name,
      intro: p.whatIs?.body.join(' ') ?? p.summary,
      glanceTitle: `${p.name} at a glance`,
      glance: (p.customisation ?? p.materials ?? []).slice(0, 4),
      why: defaultWhy,
      madeFor: (p.uses ?? []).join(', '),
      cta: p.closing ?? 'Your brand, our expertise',
    }
  )
}

/** "Fashion apparel, denim and premium collections" → ["Fashion apparel", "Denim", "Premium collections"]. */
const chips = (text: string) =>
  text
    .split(/,\s*|\s+and\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  useTitle(product?.name ?? 'Products')
  if (!product) {
    // Earlier product addresses: send visitors to where the product lives now.
    if (slug === 'rfid-smart-labels') return <Navigate to="/innovation-technology/rfid-labels" replace />
    if (slug && productRedirects[slug]) return <Navigate to={`/products/${productRedirects[slug]}`} replace />
    return <Navigate to="/products" replace />
  }

  const page = pageFor(product)
  const enquiry = `/contact?type=product&product=${product.slug}#enquiry`
  const designFor = designerFor[product.slug]
  const related = products.filter((p) => p.slug !== product.slug)
  const family = (product.family ?? []).map((s) => getProduct(s)).filter((p): p is Product => !!p)
  // Simple images: the gallery without the hero photo.
  const imgs = (product.gallery ?? []).filter((g) => !g.src || g.src !== product.cover.src)
  const whatImg = imgs[0] ?? product.cover
  const strip = imgs.slice(1, 4)
  const whyImg = imgs[4]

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
          </>
        }
      />

      {/* What is it? */}
      <section className="wrap section grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-6">
          <SectionHead eyebrow="Overview" title={page.question} />
          <p className="lead" data-reveal>
            {page.intro}
          </p>
          {product.note && <p className="max-w-[420px] border-l-2 border-gold pl-4 text-[14px] text-muted">{product.note}</p>}
        </div>
        <div data-wipe>
          <Media picture={whatImg} className="aspect-[4/3]" />
        </div>
      </section>

      {/* At a glance */}
      <section className="bg-sand">
        <div className="wrap section flex flex-col gap-12">
          <SectionHead eyebrow="At a glance" title={page.glanceTitle} />
          <ul className={`grid gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2 ${page.glance.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`} data-reveal-group>
            {page.glance.map((g, i) => (
              <li key={g} className="flex flex-col gap-4 bg-cream p-7">
                <span className="font-serif text-[22px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-serif text-[24px] leading-tight text-navy">{g}</span>
              </li>
            ))}
          </ul>
          {strip.length >= 2 && (
            <ul className={`grid gap-5 ${strip.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`} data-reveal-group>
              {strip.map((g, i) => (
                <li key={i}>
                  <Media picture={g} compact className={strip.every((x) => x.fit === 'contain') ? 'aspect-[4/5]' : 'aspect-[4/3]'} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Why choose AIDMA? */}
      <section className={`wrap section grid items-center gap-12 ${whyImg ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20' : ''}`}>
        <div className="flex flex-col gap-10">
          <SectionHead eyebrow="Why AIDMA" title="Why choose AIDMA?" />
          <ul className="grid gap-x-10 gap-y-1 sm:grid-cols-2" data-reveal-group>
            {page.why.map((w) => (
              <li key={w} className="flex gap-4 border-t border-gold-soft py-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold text-crimson">
                  <Check size={15} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="pt-1 text-[17px] text-ink">{w}</span>
              </li>
            ))}
          </ul>
        </div>
        {whyImg && (
          <div data-wipe>
            <Media picture={whyImg} className="aspect-[4/3]" />
          </div>
        )}
      </section>

      {/* Made for */}
      {page.madeFor && (
        <section className="principles relative isolate overflow-hidden">
          <div className="wrap section flex flex-col items-center gap-8 text-center">
            <p className="eyebrow" data-reveal>
              Made for
            </p>
            <ul className="flex max-w-[980px] flex-wrap justify-center gap-3" data-reveal-group>
              {chips(page.madeFor).map((c) => (
                <li key={c} className="border border-gold-soft bg-white/60 px-5 py-2.5 font-serif text-[clamp(19px,1.6vw,23px)] text-navy">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Types that belong to this product */}
      {family.length > 0 && (
        <section className="wrap section">
          <SectionHead eyebrow="The range" title={`More ${product.name.toLowerCase()}`} className="mb-12" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
            {family.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Brand-focused contact */}
      <section className="wrap section-sm">
        <div className="relative isolate grid overflow-hidden border border-gold bg-cream lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]" data-reveal>
          <div className="flex flex-col gap-6 p-8 md:p-12">
            <p className="eyebrow">Your brand, our expertise</p>
            <h2 className="title">{page.cta}</h2>
            <p className="lead max-w-[560px]">
              Tell us about your brand and your {product.name.toLowerCase()}: the garment, quantities and artwork. Our team will come back with options, samples and a quote.
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonLink to={enquiry} arrow>
                Send an enquiry
              </ButtonLink>
              <ButtonLink to="/contact?type=samples#enquiry" variant="line">
                Request samples
              </ButtonLink>
              {designFor && (
                <ButtonLink to={`/design-your-label?product=${designFor}`} variant="line">
                  Design your label
                </ButtonLink>
              )}
            </div>
          </div>
          <div className="flex flex-col justify-center gap-4 border-t border-gold-soft bg-sand p-8 md:p-12 lg:border-t-0 lg:border-l">
            <p className="text-[12px] uppercase tracking-[0.18em] text-muted">Helpful to send us</p>
            <ul className="flex flex-col gap-3">
              {['Your logo or artwork (PDF, AI, EPS or PNG)', 'Quantities and sizes', 'Materials, colours and finishes, if known', 'When you need delivery'].map((x) => (
                <li key={x} className="flex gap-3 text-[15px] text-body">
                  <Check size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="bg-sand py-[clamp(80px,10vw,128px)]">
        <Rail label="More products" speed={30} itemClass="w-[70vw] sm:w-[300px]" head={<SectionHead eyebrow="Products" title="Explore more products" />}>
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </Rail>
      </section>
    </>
  )
}
