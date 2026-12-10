import { Link } from 'react-router'
import creativeCollections from '../assets/images/creative-collections.jpg'
import materialsPhoto from '../assets/images/materials-finishes.jpg'
import qrTag from '../assets/images/qr-hang-tag.jpg'
import qualityCheck from '../assets/images/quality-control-trim-check.jpg'
import sustainableTrims from '../assets/images/sustainable-trims.jpg'
import sampleBook from '../assets/images/trend-sample-book.jpg'
import { LabelDesigner } from '../components/designer/LabelDesigner'
import { FactoryLine } from '../components/home/FactoryLine'
import { HeroSlider } from '../components/home/HeroSlider'
import { ProductSphere } from '../components/home/ProductSphere'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Marquee } from '../components/ui/Marquee'
import { Media } from '../components/ui/Media'
import { ProductCard } from '../components/ui/ProductCard'
import { Rail } from '../components/ui/Rail'
import { SectionHead } from '../components/ui/SectionHead'
import { MapLegend, networkStats, WorldMap } from '../components/ui/WorldMap'
import { products, type Picture } from '../data/products'
import { brands } from '../data/brands'
import { useTitle } from '../lib/useTitle'

const collections: { kind: string; name: string; picture: Picture }[] = [
  { kind: 'Creative collections', name: '[Collection name]', picture: { src: creativeCollections, alt: 'Coordinated tags, label, ribbon and gift box' } },
  { kind: 'Materials & finishes', name: '[Collection name]', picture: { src: materialsPhoto, alt: 'Woven, paper, embossed, foil and leather swatches' } },
  { kind: 'Trend & sample books', name: '[Sample book name]', picture: { src: sampleBook, alt: 'Sample book of colour palette swatches' } },
  { kind: 'Connected products', name: '[Collection name]', picture: { src: qrTag, alt: 'Hang tag with a printed QR code' } },
]

export default function Home() {
  useTitle('')
  return (
    <>
      <HeroSlider />

      {/* Brands we work with, moving */}
      <section aria-labelledby="brands-title" className="border-y border-gold-soft pt-6 pb-8">
        <p id="brands-title" className="text-center text-[12px] font-normal uppercase tracking-[0.22em] text-navy">
          Brands we work with
        </p>
        <Marquee duration={45} className="mt-5" itemClass="flex h-[48px] items-center px-10 md:px-14">
          {brands.map((b) => (
            <img
              key={b.name}
              src={b.logo}
              alt={b.name}
              draggable={false}
              loading="lazy"
              className="block w-auto max-w-none select-none opacity-85 transition-opacity duration-300 hover:opacity-100"
              style={{ height: b.h }}
            />
          ))}
        </Marquee>
      </section>

      {/* Introduction */}
      <section className="wrap section grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:grid-rows-[auto_1fr]">
        <div data-reveal>
          <p className="eyebrow">About AIDMA</p>
        </div>
        <div className="max-lg:order-last lg:col-start-1 lg:row-start-2" data-reveal>
          <ProductSphere />
        </div>
        <div className="flex flex-col gap-7 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <h2 className="title" data-reveal>
            From concept to delivery, we help brands <em>bring their identity to life.</em>
          </h2>
          <p className="lead max-w-[680px]" data-reveal>
            With over 25 years of industry experience, our own manufacturing facilities and strategic manufacturing partners, we deliver innovative, commercially competitive solutions
            without compromising quality.
          </p>
          <div data-reveal>
            <ButtonLink to="/about" variant="line" arrow>
              More about us
            </ButtonLink>
          </div>
          <dl className="mt-8 grid grid-cols-2 border-t border-gold-soft md:grid-cols-4 lg:max-xl:grid-cols-2" data-reveal-group>
            {[
              ['25+', 'Years of industry experience'],
              [String(networkStats.manufacturing), 'Manufacturing countries'],
              [String(networkStats.offices), 'International offices'],
              ['1', 'UK headquarters'],
            ].map(([value, label], i) => (
              <div key={label} className={`flex flex-col gap-2 pt-7 pr-4 ${i ? 'md:border-l md:border-gold-soft md:pl-7' : ''} ${i === 2 ? 'lg:max-xl:border-l-0 lg:max-xl:pl-0' : ''} ${i % 2 ? 'border-l border-gold-soft pl-5 md:pl-7' : ''}`}>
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
      <section className="py-[clamp(80px,10vw,128px)]">
        <Rail
          label="Product categories"
          speed={32}
          itemClass="w-[74vw] sm:w-[330px] lg:w-[360px]"
          head={
            <SectionHead
              eyebrow="Products & solutions"
              title={
                <>
                  Bringing your brand <em>to life.</em>
                </>
              }
              intro="Garment labelling, hangtags and packaging, and trims and accessories, each tailored to the brand’s identity, technical requirements and intended application."
              action={
                <ButtonLink to="/products" variant="line" arrow>
                  Explore our solutions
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

      {/* See it being made: production line with products drifting off it */}
      <FactoryLine />

      {/* Label designer */}
      <section className="bg-sand">
        <div className="wrap section flex flex-col gap-12">
          <SectionHead
            eyebrow="Label designer"
            title="See your label before you order it."
            intro="Delivering innovative, sustainable and high-quality solutions trusted by major retailers across the UK and Europe. Try your brand name on a label, tag or patch, then send the design to us."
            action={
              <ButtonLink to="/design-your-label" variant="line" arrow>
                Open the full designer
              </ButtonLink>
            }
          />
          <div data-reveal>
            <LabelDesigner />
          </div>
        </div>
      </section>

      {/* Global manufacturing preview */}
      <section className="relative overflow-hidden bg-navy text-cream">
        <div className="wrap section grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="flex flex-col gap-7">
            <p className="eyebrow eyebrow-light" data-reveal>
              Global manufacturing
            </p>
            <h2 className="title !text-cream" data-reveal>
              Global reach. <em>Local expertise.</em>
            </h2>
            <p className="lead !text-mist" data-reveal>
              Our own manufacturing facilities and strategic manufacturing partners support international brands, retailers and garment manufacturers across key apparel sourcing destinations.
            </p>
            <ul className="grid gap-3 text-mist" data-reveal-group>
              {['Headquarters in the United Kingdom', 'International offices in Sri Lanka, Spain and Australia', `Manufacturing across ${networkStats.manufacturing} countries`].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[11px] h-px w-5 shrink-0 bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
            <div data-reveal>
              <ButtonLink to="/global-manufacturing" variant="light" arrow>
                Our global network
              </ButtonLink>
            </div>
          </div>
          <div className="flex flex-col gap-5" data-reveal>
            <WorldMap />
            <MapLegend />
          </div>
        </div>
      </section>

      {/* Inspiration */}
      <section className="wrap section flex flex-col gap-14">
        <SectionHead
          eyebrow="Inspiration"
          title={
            <>
              From imagination <em>to brand identity.</em>
            </>
          }
          intro="Fresh ideas for your next collection, from understated textures and refined finishes to bold graphics and intelligent product identification."
          action={
            <ButtonLink to="/inspiration" variant="line" arrow>
              Explore collections
            </ButtonLink>
          }
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {collections.map((c) => (
            <li key={c.kind}>
              <Link to="/inspiration#collections" className="group block">
                <Media picture={c.picture} compact className="aspect-[3/4]" imgClassName="transition-transform duration-[900ms] ease-silk group-hover:scale-[1.05]" />
                <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-muted">{c.kind}</p>
                <h3 className="mt-1 font-serif text-[28px] font-normal text-ink transition-colors group-hover:text-navy">{c.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Sustainability and quality */}
      <section className="wrap section grid gap-8 lg:grid-cols-2">
        {[
          {
            eyebrow: 'Sustainability',
            title: (
              <>
                Responsible today. <em>Brighter tomorrow.</em>
              </>
            ),
            text: 'Practical improvements across materials, packaging and manufacturing, without compromising quality or functionality.',
            points: ['Responsible materials', 'Responsible packaging', 'Responsible manufacturing'],
            link: { to: '/sustainability', label: 'Sustainability' },
            picture: { src: sustainableTrims, alt: 'Kraft tags, undyed cotton string and board packaging', position: '50% 50%' } as Picture,
          },
          {
            eyebrow: 'Quality & compliance',
            title: (
              <>
                Quality <em>without compromise.</em>
              </>
            ),
            text: 'Consistent quality standards, responsible manufacturing and protecting the integrity of our customers’ brands.',
            points: ['Quality assurance at every stage', 'Regulatory and product compliance', 'Certifications, where applicable'],
            link: { to: '/quality-compliance', label: 'Quality & compliance' },
            picture: { src: qualityCheck, alt: 'A navy woven label checked against an approved trim card', position: '50% 62%' } as Picture,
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

      <CtaBand />
    </>
  )
}
