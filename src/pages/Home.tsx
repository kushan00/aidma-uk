import { ClipboardCheck, Factory, Layers, PenTool, QrCode, Route } from 'lucide-react'
import { Link } from 'react-router'
import jacket from '../assets/images/label-jacket.jpg'
import boxes from '../assets/images/packaging-boxes.jpg'
import { HeroSlider } from '../components/home/HeroSlider'
import { ButtonLink } from '../components/ui/Button'
import { CertSeal } from '../components/ui/CertSeal'
import { CtaBand } from '../components/ui/CtaBand'
import { Ledger } from '../components/ui/Ledger'
import { Marquee } from '../components/ui/Marquee'
import { Media } from '../components/ui/Media'
import { ProductCard } from '../components/ui/ProductCard'
import { Rail } from '../components/ui/Rail'
import { SectionHead } from '../components/ui/SectionHead'
import { Wave } from '../components/ui/Wave'
import { networkStats, WorldMap } from '../components/ui/WorldMap'
import { certificates } from '../data/certificates'
import { products, type Picture } from '../data/products'
import { useTitle } from '../lib/useTitle'

const collections: { finish: string; name: string; picture: Picture }[] = [
  { finish: 'Blind emboss', name: '[Collection name]', picture: { alt: 'Blind embossed ivory tag collection', tone: 'oat' } },
  { finish: 'Champagne gold foil', name: '[Collection name]', picture: { alt: 'Navy tags with champagne foil', tone: 'navy' } },
  { finish: 'Spot gloss', name: '[Collection name]', picture: { alt: 'Stone tags with spot gloss', tone: 'stone' } },
  { finish: 'Recycled kraft board', name: '[Collection name]', picture: { alt: 'Recycled kraft tag collection', tone: 'taupe' } },
]

export default function Home() {
  useTitle('')
  return (
    <>
      <HeroSlider />

      {/* Product words, moving */}
      <section aria-label="What we make" className="border-y border-gold-soft py-7">
        <Marquee duration={55} itemClass="flex items-center">
          {products.map((p) => (
            <Link key={p.slug} to={`/products/${p.slug}`} className="group flex items-center" draggable={false}>
              <span className="px-8 font-serif text-[clamp(30px,3.6vw,48px)] font-light italic leading-none text-navy transition-colors duration-300 group-hover:text-gold">
                {p.name}
              </span>
              <span aria-hidden="true" className="text-[18px] text-gold">
                ✦
              </span>
            </Link>
          ))}
        </Marquee>
      </section>

      {/* Introduction */}
      <section className="wrap section grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div data-reveal>
          <p className="eyebrow">About AIDMA</p>
        </div>
        <div className="flex flex-col gap-7">
          <h2 className="title" data-reveal>
            Your partner in garment solutions, from first sketch to <em>final shipment.</em>
          </h2>
          <p className="lead max-w-[640px]" data-reveal>
            We work alongside brands and retailers to develop labelling and packaging that reflects who they are, and meets every compliance requirement along the way. Every label, tag and box is made to be noticed in the right way.
          </p>
          <div data-reveal>
            <ButtonLink to="/about" variant="line" arrow>
              More about us
            </ButtonLink>
          </div>
          <dl className="mt-8 grid grid-cols-2 border-t border-gold-soft md:grid-cols-4" data-reveal-group>
            {[
              ['8', 'Product categories'],
              [String(networkStats.partners), 'Production countries'],
              ['1', 'UK team managing every order'],
              ['24h', 'Typical reply to an enquiry'],
            ].map(([value, label], i) => (
              <div key={label} className={`flex flex-col gap-2 pt-7 pr-4 ${i ? 'md:border-l md:border-gold-soft md:pl-7' : ''} ${i % 2 ? 'border-l border-gold-soft pl-5 md:pl-7' : ''}`}>
                <dt className="order-2 text-[13px] uppercase tracking-[0.14em] text-muted">{label}</dt>
                <dd className="order-1 font-serif text-[56px] font-light leading-none text-navy" data-count>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Product categories, moving strip */}
      <section className="pb-[clamp(80px,10vw,128px)]">
        <Rail
          label="Product categories"
          speed={32}
          itemClass="w-[74vw] sm:w-[330px] lg:w-[360px]"
          head={
            <SectionHead
              eyebrow="Products"
              title={
                <>
                  What we <em>make</em>
                </>
              }
              action={
                <ButtonLink to="/products" variant="line" arrow>
                  All products
                </ButtonLink>
              }
            />
          }
        >
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </Rail>
      </section>

      {/* Capabilities and services */}
      <section className="bg-sand">
        <div className="wrap section flex flex-col gap-14">
          <SectionHead
            eyebrow="Capabilities & services"
            title={
              <>
                Everything around the label, <em>handled.</em>
              </>
            }
            intro="One partner from the first idea to delivery: design, sampling, production, quality and compliance, coordinated by our UK team."
            action={
              <ButtonLink to="/creative-solutions" variant="line" arrow>
                Creative solutions
              </ButtonLink>
            }
          />
          <Ledger
            items={[
              { icon: PenTool, title: 'Design & development', text: 'Label, tag and packaging design that brings your brand guidelines to life, with material and finish advice.' },
              { icon: Layers, title: 'Sampling & approvals', text: 'Physical samples for every new item, checked in the UK and submitted for your approval before bulk.' },
              { icon: Factory, title: 'Production', text: 'Manufacturing across our international factory network, matched to product, volume and destination.' },
              { icon: ClipboardCheck, title: 'Quality & compliance', text: 'Inspection, testing and buyer requirement management, with documentation for every order.' },
              { icon: QrCode, title: 'Digital Product Passport', text: 'Connected labels that share each garment’s materials, origin and care with a single scan.' },
              { icon: Route, title: 'Supply-chain consultancy', text: 'Guidance for brands and retailers, from sourcing and lead times to compliance and sustainability.' },
            ]}
          />
        </div>
      </section>

      {/* Global network */}
      <section className="relative overflow-hidden bg-navy text-cream">
        <div className="wrap section grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="flex flex-col gap-7">
            <p className="eyebrow eyebrow-light" data-reveal>
              Global network
            </p>
            <h2 className="title !text-cream" data-reveal>
              Made across the world. <em>Looked after from the UK.</em>
            </h2>
            <p className="lead !text-mist" data-reveal>
              Production partners in {networkStats.partners} countries, with one team in the UK managing samples, quality and delivery for you.
            </p>
            <ul className="grid gap-3 text-mist" data-reveal-group>
              {['UK office for development, sampling and approvals', 'Partner factories chosen for each product', 'One point of contact from order to delivery'].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[11px] h-px w-5 shrink-0 bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
            <div data-reveal>
              <ButtonLink to="/global-network" variant="light" arrow>
                Explore our network
              </ButtonLink>
            </div>
          </div>
          <div data-reveal>
            <WorldMap />
          </div>
        </div>
      </section>

      {/* Inspiration (from the concept) */}
      <section className="wrap section flex flex-col gap-14">
        <SectionHead
          eyebrow="Find your inspiration"
          title={
            <>
              Hang tag collections, each with its own <em>finish and feeling.</em>
            </>
          }
          action={
            <ButtonLink to="/contact?type=samples#enquiry" variant="line" arrow>
              Order the sample book
            </ButtonLink>
          }
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {collections.map((c) => (
            <li key={c.finish}>
              <Link to="/creative-solutions#inspiration" className="group block">
                <Media picture={c.picture} compact className="aspect-[3/4]" imgClassName="transition-transform duration-[900ms] ease-silk group-hover:scale-[1.05]" />
                <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-muted">{c.finish}</p>
                <h3 className="mt-1 font-serif text-[28px] font-normal text-ink transition-colors group-hover:text-navy">{c.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Wave />

      {/* Sustainability and quality */}
      <section className="wrap section grid gap-8 lg:grid-cols-2">
        {[
          {
            eyebrow: 'Sustainability',
            title: (
              <>
                Responsible <em>by design.</em>
              </>
            ),
            text: 'Recycled, organic and certified materials as standard options, and a zero-waste approach to how we produce.',
            points: ['Recycled polyester yarns and tapes', 'FSC-certified boards and papers', 'Plastic-free packaging options'],
            link: { to: '/sustainability', label: 'Our sustainability' },
            picture: { src: boxes, alt: 'Recycled board mailer boxes', position: '30% 40%' } as Picture,
          },
          {
            eyebrow: 'Quality & compliance',
            title: (
              <>
                Checked in the UK, <em>right first time.</em>
              </>
            ),
            text: 'Samples, materials and bulk production inspected against your specification and your buyers’ requirements.',
            points: ['Sample inspection before approval', 'Material and colour-fastness testing', 'Documentation with every order'],
            link: { to: '/quality-compliance', label: 'Quality & compliance' },
            picture: { src: jacket, alt: 'Detail of a woven label stitched into a jacket', position: '50% 35%' } as Picture,
          },
        ].map((panel) => (
          <article key={panel.eyebrow} className="group flex flex-col bg-sand" data-reveal>
            <div className="aspect-[16/10] overflow-hidden">
              <div data-parallax="4" className="h-[112%] -translate-y-[6%]">
                <Media picture={panel.picture} className="h-full w-full" imgClassName="transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.04]" />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-5 p-8 md:p-12">
              <p className="eyebrow">{panel.eyebrow}</p>
              <h2 className="font-serif text-[clamp(32px,3.4vw,44px)] font-light leading-[1.08] text-navy">{panel.title}</h2>
              <p className="text-body">{panel.text}</p>
              <ul className="grid gap-2.5 border-t border-gold-soft pt-5">
                {panel.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px] text-body">
                    <span aria-hidden="true" className="mt-[11px] h-px w-5 shrink-0 bg-gold" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <ButtonLink to={panel.link.to} variant="line" arrow>
                  {panel.link.label}
                </ButtonLink>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Certificates preview */}
      <section className="bg-sand py-[clamp(80px,10vw,128px)]">
        <Rail
          label="Certificates"
          speed={28}
          itemClass="w-[250px]"
          head={
            <SectionHead
              eyebrow="Certificates"
              title={
                <>
                  Certified, audited, <em>accountable.</em>
                </>
              }
              intro="Our partners hold recognised certifications for materials, social compliance and quality."
              action={
                <ButtonLink to="/certificates" variant="line" arrow>
                  View certificates
                </ButtonLink>
              }
            />
          }
        >
          {certificates.map((c) => (
            <Link key={c.id} to={`/certificates#${c.id}`} className="group flex h-full flex-col items-center gap-5 border border-gold-soft bg-cream px-6 py-9 text-center transition-colors duration-500 hover:border-gold" draggable={false}>
              <span className="transition-transform duration-700 ease-silk group-hover:rotate-[8deg]">
                <CertSeal short={c.short} name={c.name} />
              </span>
              <span className="font-serif text-[21px] leading-tight text-navy">{c.name}</span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted">{c.category}</span>
            </Link>
          ))}
        </Rail>
      </section>

      {/* Trusted by (logos to come) */}
      <section aria-label="Trusted by retailers and brands" className="border-b border-gold-soft py-10">
        <div className="wrap mb-6">
          <p className="eyebrow">Trusted by retailers and brands</p>
        </div>
        <Marquee duration={38} reverse itemClass="px-10">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="font-serif text-[24px] text-faint transition-colors hover:text-navy">
              [Retailer logo]
            </span>
          ))}
        </Marquee>
      </section>

      <CtaBand />
    </>
  )
}
