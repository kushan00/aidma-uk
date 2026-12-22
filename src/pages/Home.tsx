import { Link } from 'react-router'
import qualityCheck from '../assets/images/quality-control-trim-check.jpg'
import sustainableTrims from '../assets/images/sustainable-trims.jpg'
import { AidmaMeaning } from '../components/home/AidmaMeaning'
import { DesignTeaser } from '../components/home/DesignTeaser'
// "From thread to tag" is hidden for now; restore this import with the <FactoryLine /> below.
// import { FactoryLine } from '../components/home/FactoryLine'
import { HeroSlider } from '../components/home/HeroSlider'
import { ProductSphere } from '../components/home/ProductSphere'
import { ButtonLink } from '../components/ui/Button'
import { CertSeal } from '../components/ui/CertSeal'
import { CtaBand } from '../components/ui/CtaBand'
import { Marquee } from '../components/ui/Marquee'
import { Media } from '../components/ui/Media'
import { ProductCard } from '../components/ui/ProductCard'
import { Rail } from '../components/ui/Rail'
import { SectionHead } from '../components/ui/SectionHead'
import { networkStats, WorldMap } from '../components/ui/WorldMap'
import { brands } from '../data/brands'
import { certificates } from '../data/certificates'
import { collections as allCollections, photo } from '../data/pages'
import { products, type Picture } from '../data/products'
import { useTitle } from '../lib/useTitle'

/** Four of the creative collections on the Inspiration page. */
const collections = ['celestial', 'myth-of-stone', 'ajrakh', 'season-of-ember']
  .map((slug) => allCollections.find((c) => c.slug === slug))
  .filter((c) => !!c)

export default function Home() {
  useTitle('')
  return (
    <>
      <HeroSlider />

      {/* Brands we work with, moving */}
      <section aria-labelledby="brands-title" className="relative border-y border-gold-soft bg-white/45 pt-9 pb-10">
        <div className="wrap mb-6 flex justify-center">
          <h2 id="brands-title" className="eyebrow">
            Brands we work with
          </h2>
        </div>
        <Marquee duration={55} itemClass="flex h-[92px] items-center">
          {brands.map((b) => (
            <span key={b.name} className="flex items-center">
              <span className="group grid h-[92px] place-items-center px-10 md:px-16">
                <img
                  src={b.logo}
                  alt={b.name}
                  draggable={false}
                  loading="lazy"
                  className="block w-auto max-w-none select-none transition-transform duration-500 ease-silk group-hover:scale-110"
                  style={{ height: b.h }}
                />
              </span>
              <span aria-hidden="true" className="text-[14px] text-gold">
                ✦
              </span>
            </span>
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
            From concept to delivery, we help brands <em>bring their identity to life</em>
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

      {/* See it being made ("From thread to tag"): hidden for now at the client's request (new changes 2.docx), kept for later.
      <FactoryLine /> */}

      {/* What the name AIDMA stands for */}
      <AidmaMeaning />

      {/* Design it yourself: a short invitation to the designer page */}
      <DesignTeaser />

      {/* Global manufacturing preview */}
      <section className="bg-sand">
        <div className="wrap section flex flex-col gap-12">
          <SectionHead
            eyebrow="Global manufacturing"
            title={
              <>
                Global reach. <em>Local expertise.</em>
              </>
            }
            intro={`Headquarters in the United Kingdom, international offices in Sri Lanka, Spain and Australia, and manufacturing across ${networkStats.manufacturing} countries.`}
            action={
              <ButtonLink to="/global-manufacturing" variant="line" arrow>
                Our global network
              </ButtonLink>
            }
          />
          <div data-reveal>
            <WorldMap />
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
            <li key={c.slug}>
              <Link to={`/inspiration/${c.slug}`} className="group block">
                <Media picture={{ src: photo(c.hero ?? c.cover), alt: `${c.name} collection` }} compact className="aspect-[3/4]" imgClassName="transition-transform duration-[900ms] ease-silk group-hover:scale-[1.05]" />
                <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-muted">Creative collection</p>
                <h3 className="mt-1 font-serif text-[28px] font-normal text-ink transition-colors group-hover:text-navy">{c.name}</h3>
                <p className="mt-1 text-[15px] text-muted">{c.line}</p>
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

      {/* Certifications */}
      <section className="pb-[clamp(80px,10vw,128px)]">
        <Rail
          label="Certifications"
          speed={28}
          itemClass="w-[200px] sm:w-[220px]"
          head={
            <SectionHead
              eyebrow="Quality & compliance"
              title="Certifications."
              action={
                <ButtonLink to="/quality-compliance#certifications" variant="line" arrow>
                  All certifications
                </ButtonLink>
              }
            />
          }
        >
          {certificates.map((c) => (
            <Link
              key={c.id}
              to="/quality-compliance#certifications"
              draggable={false}
              className="group flex h-full flex-col items-center gap-4 border border-gold-soft bg-white/55 px-4 pt-7 pb-6 text-center transition-colors duration-500 hover:border-gold hover:bg-white"
            >
              <span className="transition-transform duration-700 ease-silk group-hover:scale-105">
                <CertSeal cert={c} size="md" />
              </span>
              <span className="text-[13px] font-medium leading-snug text-ink">{c.name}</span>
            </Link>
          ))}
        </Rail>
      </section>

      <CtaBand />
    </>
  )
}
