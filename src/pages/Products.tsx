import { useState } from 'react'
import bespoke from '../assets/images/bespoke-design.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Marquee } from '../components/ui/Marquee'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { ProductCard } from '../components/ui/ProductCard'
import { SectionHead } from '../components/ui/SectionHead'
import { photo } from '../data/pages'
import { productGroups, products } from '../data/products'
import { useTitle } from '../lib/useTitle'

const materialTabs = {
  Materials: [
    { name: 'Damask & satin yarns', note: 'Woven labels', swatch: 'bg-navy-soft ring-1 ring-inset ring-gold/40' },
    { name: 'Recycled polyester', note: 'Labels and tapes', swatch: 'bg-stone' },
    { name: 'Organic cotton', note: 'Labels, dust bags', swatch: 'bg-oat' },
    { name: 'FSC-certified board', note: 'Tags and boxes', swatch: 'bg-sand' },
    { name: 'Recycled kraft', note: 'Tags and mailers', swatch: 'bg-taupe' },
    { name: 'Leather & PU', note: 'Patches', swatch: 'bg-[#8a6a4a]' },
    { name: 'Silicone', note: 'Badges and trims', swatch: 'bg-[#cfd3dc]' },
    { name: 'Compostable films', note: 'Polybags', swatch: 'bg-[#e9efe6]' },
  ],
  Finishes: [
    { name: 'Hot foil stamping', note: 'Gold, silver, champagne', swatch: 'bg-gold' },
    { name: 'Blind emboss', note: 'Raised, ink-free', swatch: 'bg-oat' },
    { name: 'Deboss', note: 'Pressed into the board', swatch: 'bg-stone' },
    { name: 'Spot UV', note: 'Gloss on matt', swatch: 'bg-navy-soft ring-1 ring-inset ring-gold/40' },
    { name: 'Soft-touch lamination', note: 'Velvet feel', swatch: 'bg-[#3a3a46]' },
    { name: 'Painted edges', note: 'Colour on the edge', swatch: 'bg-red' },
    { name: 'Laser cut', note: 'Precise shapes', swatch: 'bg-sand' },
    { name: 'Ultrasonic cut', note: 'Soft, sealed edges', swatch: 'bg-gold-soft' },
  ],
} as const

type Tab = keyof typeof materialTabs

const customisation = [
  ['Shape & size', 'Any dimension, die-cut shape or fold, sized to how the item will be attached.'],
  ['Colour matching', 'Threads, inks and boards matched to your Pantone references.'],
  ['Language & data', 'Multi-language care content, sizes, barcodes and variable data.'],
  ['Attachments', 'Strings, pins, seals, loops, adhesive or iron-on backings.'],
  ['Smart features', 'QR codes, NFC and RFID inlays for traceability and Digital Product Passports.'],
  ['Sustainable options', 'Recycled, certified and plastic-free alternatives for every product.'],
]

const devAreas = [
  ['Material selection', 'The right yarns, boards, films and trims for the look, feel and performance you need.'],
  ['Sampling', 'Samples developed for review and approval before bulk production.'],
  ['Technical specifications', 'Clear specifications so every order is made the same way.'],
  ['Cost optimisation', 'The right balance of design, quality, functionality and cost.'],
]

const requirementsLink = '/contact?type=product#enquiry'

export default function Products() {
  useTitle('Products & Solutions')
  const [tab, setTab] = useState<Tab>('Materials')

  return (
    <>
      <PageHero
        eyebrow="Products & solutions"
        title={
          <>
            Bringing your brand <em>to life.</em>
          </>
        }
        intro="We develop and manufacture customised solutions that combine creativity, functionality, quality and commercial performance. Each product is tailored to the brand’s identity, technical requirements and intended application."
        trail={[{ label: 'Products & Solutions' }]}
        picture={{ src: photo('cover-hero-shirt-shadow'), alt: 'Shirt with an AIDMA label and hang tag in front of branded boxes and a pouch', position: '50% 60%' }}
        actions={
          <>
            <ButtonLink to={requirementsLink} arrow>
              Discuss your requirements
            </ButtonLink>
            <ButtonLink to="#categories" variant="line">
              Browse categories
            </ButtonLink>
          </>
        }
      />

      {/* Category overview, grouped */}
      <section id="categories" className="wrap section flex flex-col gap-20">
        <SectionHead
          eyebrow="Product categories"
          title={
            <>
              Labelling, packaging <em>and trims.</em>
            </>
          }
          intro="Choose a category to see materials, finishes and options, or share your brief and we will recommend the right mix."
        />
        {productGroups.map((group) => {
          const items = products.filter((p) => p.group === group)
          return (
            <div key={group} className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
              <div className="border-t border-gold pt-5" data-reveal>
                <h3 className="font-serif text-[30px] font-normal leading-tight text-navy">{group}</h3>
                <p className="mt-1 text-[13px] uppercase tracking-[0.14em] text-muted">
                  {items.length} {items.length === 1 ? 'product' : 'products'}
                </p>
              </div>
              <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3" data-reveal-group>
                {items.map((p) => (
                  <li key={p.slug}>
                    <ProductCard product={p} aspect="aspect-[4/3]" />
                    <p className="mt-3 text-[15px] leading-relaxed text-body">{p.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </section>

      {/* Product development & consultancy */}
      <section id="development" className="scroll-mt-24 bg-sand">
        <div className="wrap section grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
          <div className="flex flex-col gap-8">
            <SectionHead
              eyebrow="Product development & consultancy"
              title={
                <>
                  From concept <em>to production.</em>
                </>
              }
              intro="We work with customers from concept to production, supporting material selection, sampling, technical specifications and cost optimisation to achieve the right balance of design, quality and functionality."
            />
            <div data-reveal>
              <ButtonLink to={requirementsLink} arrow>
                Discuss your product requirements
              </ButtonLink>
            </div>
            <div data-wipe className="mt-2 aspect-[4/3] overflow-hidden">
              <Media picture={{ src: bespoke, alt: 'Designer moodboard with hang tag sketches and fabric swatches', position: '50% 40%' }} className="h-full w-full" />
            </div>
          </div>
          <ol className="grid gap-px self-start border border-gold-soft bg-gold-soft sm:grid-cols-2" data-reveal-group>
            {devAreas.map(([title, text], i) => (
              <li key={title} className="flex flex-col gap-3 bg-cream p-8">
                <span className="font-serif text-[18px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                <p className="font-serif text-[26px] leading-tight text-navy">{title}</p>
                <p className="text-[15px] text-body">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Materials and finishes */}
      <section className="bg-navy text-cream">
        <div className="wrap section">
          <SectionHead
            light
            eyebrow="Available materials & finishes"
            title={
              <>
                The materials matter. <em>So does the finish.</em>
              </>
            }
            intro="A selection of what we work with. We will send physical swatches so you can see and feel the difference."
            className="mb-12"
          />
          <div role="tablist" aria-label="Materials and finishes" className="mb-10 flex gap-2" data-reveal>
            {(Object.keys(materialTabs) as Tab[]).map((t) => (
              <button
                key={t}
                role="tab"
                type="button"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`border px-6 py-3 text-[12px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  tab === t ? 'border-gold bg-gold text-navy-deep' : 'border-navy-line text-haze hover:border-gold-soft'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <ul key={tab} role="tabpanel" aria-label={tab} className="grid grid-cols-2 gap-px border border-navy-line bg-navy-line md:grid-cols-4">
            {materialTabs[tab].map((m, i) => (
              <li key={m.name} className="group flex flex-col gap-5 bg-navy p-6 md:p-7" style={{ animation: `rise 0.7s var(--ease-silk) ${i * 0.05}s both` }}>
                <span aria-hidden="true" className={`weave block aspect-[5/3] w-full transition-transform duration-700 ease-silk group-hover:-translate-y-1 group-hover:rotate-[-2deg] ${m.swatch}`} />
                <span>
                  <span className="block font-serif text-[23px] leading-tight text-cream">{m.name}</span>
                  <span className="mt-1 block text-[13px] uppercase tracking-[0.12em] text-dusk">{m.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Customisation */}
      <section className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div className="flex flex-col gap-8 lg:sticky lg:top-32 lg:self-start">
          <SectionHead
            eyebrow="Customisation options"
            title={
              <>
                Made to your <em>specification.</em>
              </>
            }
            intro="Every product is made to order. These are the details you can make your own."
          />
          <div data-reveal>
            <ButtonLink to="/inspiration" variant="line" arrow>
              Find inspiration
            </ButtonLink>
          </div>
        </div>
        <dl className="border-t border-gold-soft">
          {customisation.map(([k, v], i) => (
            <div key={k} className="group grid gap-2 border-b border-gold-soft py-7 md:grid-cols-[60px_220px_minmax(0,1fr)] md:gap-6" data-reveal>
              <span className="font-serif text-[20px] text-gold">{String(i + 1).padStart(2, '0')}</span>
              <dt className="font-serif text-[26px] leading-tight text-navy transition-transform duration-500 ease-silk group-hover:translate-x-2">{k}</dt>
              <dd className="text-body">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Photo strip */}
      <section aria-label="Product gallery" className="pb-[clamp(56px,7vw,96px)]">
        <Marquee duration={60} itemClass="pr-5">
          {products.map((p) => (
            <Media key={p.slug} picture={p.cover} compact className="h-[clamp(220px,28vw,360px)] w-[clamp(180px,22vw,290px)]" />
          ))}
        </Marquee>
      </section>

      <CtaBand
        title={
          <>
            Not sure what you need? <em>Ask us.</em>
          </>
        }
        text="Send us your brief, artwork or an existing label and we will recommend materials, finishes and quantities."
        primary={{ label: 'Discuss your product requirements', to: requirementsLink }}
        secondary={{ label: 'Request samples', to: '/contact?type=samples#enquiry' }}
      />
    </>
  )
}
