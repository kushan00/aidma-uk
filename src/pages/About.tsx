import { Clock, Lightbulb, Mail, MapPin, Phone, ShieldCheck, Sprout } from 'lucide-react'
import { useEffect, useState } from 'react'
import jacket from '../assets/images/label-jacket.jpg'
import { FactoryMap } from '../components/about/FactoryMap'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Ledger } from '../components/ui/Ledger'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { networkStats } from '../components/ui/WorldMap'
import { photo } from '../data/pages'
import { aidma, company } from '../data/site'
import { useTitle } from '../lib/useTitle'

const expertise = [
  { title: 'Garment labelling', text: 'Woven, printed, heat transfer, leather and rubber labels.' },
  { title: 'Hangtags & packaging', text: 'Hangtags, swing tickets, paper and cardboard packaging, polybags and self-adhesive labels.' },
  { title: 'Trims & accessories', text: 'Metal badges, cords, ribbons, buttons, seals, tapes, webbing and patches.' },
  { title: 'Product development', text: 'Material selection, sampling, technical specifications and cost optimisation.' },
  { title: 'Innovation & technology', text: 'RFID, variable data printing and Digital Product Passport support.' },
]

/**
 * "Five principles, one name": five panels that open one at a time (by themselves, or when pointed at).
 * On phones they are a simple open list.
 */
function AidmaPrinciples() {
  const [open, setOpen] = useState(0)
  const [rest, setRest] = useState(false)
  useEffect(() => {
    if (rest || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setOpen((n) => (n + 1) % aidma.length), 3600)
    return () => window.clearInterval(t)
  }, [rest])

  return (
    <section className="principles relative overflow-hidden">
      <div className="wrap section">
        <SectionHead
          eyebrow="The philosophy behind our name"
          title={
            <>
              Five principles, <em>one name.</em>
            </>
          }
          intro="Our name, AIDMA, is inspired by five fundamental marketing principles: the journey from a first glance to a purchase."
          className="mb-14"
        />
        <ol className="flex flex-col gap-3 lg:h-[400px] lg:flex-row" onMouseLeave={() => setRest(false)} data-reveal>
          {aidma.map((a, i) => {
            const on = open === i
            return (
              <li
                key={a.word}
                tabIndex={0}
                onMouseEnter={() => {
                  setRest(true)
                  setOpen(i)
                }}
                onFocus={() => {
                  setRest(true)
                  setOpen(i)
                }}
                className={`relative flex min-w-0 cursor-default flex-col justify-between overflow-hidden border p-7 outline-none transition-[flex-grow,background-color,border-color] duration-700 ease-silk md:p-9 lg:basis-0 ${
                  on ? 'border-gold bg-white/80 lg:grow-[3.4]' : 'border-gold-soft bg-white/35 lg:grow'
                }`}
              >
                <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-crimson transition-transform duration-700 ease-silk ${on ? 'scale-x-100' : 'scale-x-0'}`} />
                <span className={`font-serif text-[clamp(84px,9vw,148px)] font-light leading-[0.8] transition-colors duration-500 ${on ? 'text-crimson' : 'text-navy'}`}>{a.letter}</span>
                <span className="mt-6 flex flex-col gap-3">
                  <span className="flex items-center gap-3 whitespace-nowrap">
                    <span className="font-serif text-[15px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-[13px] uppercase tracking-[0.2em] text-navy">{a.word}</span>
                  </span>
                  <span className={`max-w-[340px] font-serif text-[22px] leading-snug text-body transition-all duration-700 ease-silk lg:h-[96px] lg:min-w-[300px] ${on ? 'opacity-100 lg:translate-y-0' : 'lg:translate-y-3 lg:opacity-0'}`}>
                    {a.meaning}
                  </span>
                </span>
                {/* How long until the next principle opens */}
                {on && !rest && <span key={open} aria-hidden="true" className="principle-timer absolute bottom-0 left-0 h-[2px] bg-gold" />}
              </li>
            )
          })}
        </ol>
        <p className="mt-14 max-w-[920px] font-serif text-[clamp(24px,2.6vw,34px)] font-light leading-[1.3] text-navy" data-reveal>
          We believe labelling and packaging are more than functional components. They are powerful expressions of brand identity, creating lasting impressions and meaningful
          connections between brands and consumers. <em className="text-crimson">Through manufacturing excellence, creativity and innovation, we bring this philosophy to life.</em>
        </p>
      </div>
    </section>
  )
}

export default function About() {
  useTitle('About Us')
  return (
    <>
      <PageHero
        eyebrow="About AIDMA UK"
        title={
          <>
            One global partner. <em>Endless possibilities.</em>
          </>
        }
        intro={
          <div className="flex flex-col gap-4">
            <p>AIDMA is a UK-based global manufacturer specialising in garment labelling, packaging, trims and intelligent product identification solutions for the global fashion and apparel industry.</p>
            <p>With over 25 years of industry experience, we combine manufacturing expertise, innovation and a global production network to deliver quality solutions that bring brands to life.</p>
          </div>
        }
        trail={[{ label: 'About Us' }]}
        picture={{ src: photo('cover-hero-coat-shirt'), alt: 'Coat and shirt with AIDMA labels and hang tags beside branded boxes', position: '50% 55%' }}
      />

      {/* Company profile */}
      <section className="wrap section grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-wipe className="aspect-[4/5] overflow-hidden">
          <Media picture={{ src: jacket, alt: 'Woven AIDMA label in a wool jacket', position: '50% 40%' }} className="h-full w-full" />
        </div>
        <div className="flex flex-col gap-7">
          <p className="eyebrow" data-reveal>
            Who we are
          </p>
          <h2 className="title" data-reveal>
            Over 25 years of <em>industry experience</em>
          </h2>
          <div className="lead flex flex-col gap-5" data-reveal>
            <p>
              With over 25 years of expertise in the garment labelling and packaging industry, AIDMA combines its own manufacturing capabilities with a network of strategic manufacturing
              partners to deliver innovative, commercially competitive solutions without compromising on quality.
            </p>
            <p>
              From concept development and product innovation to bulk manufacturing and global delivery, we work closely with brands to create solutions that reflect their identity and
              meet evolving industry demands.
            </p>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-px border border-gold-soft bg-gold-soft" data-reveal-group>
            {[
              ['UK headquarters', 'United Kingdom'],
              ['Industry experience', '25+ years'],
              ['International presence', 'Sri Lanka, Spain & Australia'],
              ['Manufacturing network', `${networkStats.manufacturing} countries`],
            ].map(([k, v]) => (
              <div key={k} className="bg-cream p-5">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd className="mt-1 font-serif text-[22px] leading-tight text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Our global network: the map of every factory, office and the headquarters */}
      <section className="bg-sand">
        <div className="wrap section flex flex-col gap-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            <SectionHead
              eyebrow="Our global network"
              title={
                <>
                  Connecting <em>global production</em>
                </>
              }
            />
            <div className="lead flex flex-col gap-5" data-reveal>
              <p>
                AIDMA brings together global manufacturing capabilities, international expertise and strategic partnerships to deliver innovative solutions for the fashion and apparel
                industry.
              </p>
              <p>
                With our UK headquarters, manufacturing facilities in Bangladesh and Pakistan, and an extensive network of manufacturing partners across {networkStats.manufacturing}{' '}
                countries, we connect production capabilities across international markets.
              </p>
              <p>
                Through collaboration, innovation and a commitment to quality, we support leading fashion brands and retailers with garment labelling, packaging, trims and intelligent
                product identification solutions.
              </p>
            </div>
          </div>
          <div data-reveal>
            <FactoryMap />
          </div>
        </div>
      </section>

      {/* The philosophy behind the name */}
      <AidmaPrinciples />

      {/* Vision and mission */}
      <section className="wrap section grid gap-6 md:grid-cols-2">
        <article className="flex flex-col gap-6 border border-gold p-10 md:p-14" data-reveal>
          <p className="eyebrow">Our vision</p>
          <p className="font-serif text-[clamp(28px,3vw,40px)] font-light leading-[1.15] text-navy">
            To be a trusted global manufacturing partner, shaping the future of <em>innovative and responsible labelling and packaging.</em>
          </p>
        </article>
        <article className="flex flex-col gap-6 border border-gold-soft bg-sand p-10 md:p-14" data-reveal>
          <p className="eyebrow">Our mission</p>
          <p className="font-serif text-[clamp(28px,3vw,40px)] font-light leading-[1.15] text-navy">
            To deliver exceptional quality, innovative solutions and competitive manufacturing while <em>building lasting global partnerships.</em>
          </p>
        </article>
      </section>

      {/* Values */}
      <section className="wrap pb-[clamp(80px,10vw,128px)]">
        <SectionHead
          eyebrow="What drives us"
          title={
            <>
              Innovation. Quality. <em>Responsibility.</em>
            </>
          }
          className="mb-14"
        />
        <Ledger
          items={[
            { icon: Lightbulb, title: 'Innovation', text: 'New materials, methods and technologies that help brands express their identity.' },
            { icon: ShieldCheck, title: 'Quality', text: 'Consistent quality standards across our manufacturing facilities and partners.' },
            { icon: Sprout, title: 'Responsibility', text: 'Practical improvements in materials, packaging and manufacturing.' },
          ]}
        />
      </section>

      {/* Expertise: bento */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Our expertise"
          title={
            <>
              Labelling, packaging, trims <em>and identification.</em>
            </>
          }
          action={
            <ButtonLink to="/products" variant="line" arrow>
              Explore our solutions
            </ButtonLink>
          }
          className="mb-14"
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6" data-reveal-group>
          {expertise.map((e, i) => (
            <li
              key={e.title}
              className={`group flex min-h-[240px] flex-col justify-between border border-gold-soft p-8 transition-colors duration-500 hover:border-gold hover:bg-sand ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i === 4 ? 'md:col-span-2' : ''}`}
            >
              <span className="font-serif text-[20px] text-gold">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-serif text-[30px] font-light leading-tight text-navy">{e.title}</h3>
                <p className="mt-3 max-w-[440px] text-body">{e.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Headquarters */}
      <section className="bg-sand">
        <div className="wrap section grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <SectionHead
              eyebrow="Global headquarters"
              title={
                <>
                  Based in <em>the United Kingdom.</em>
                </>
              }
              intro="Our UK headquarters works with our international offices in Sri Lanka, Spain and Australia and our manufacturing network."
            />
            <div className="flex flex-wrap gap-5" data-reveal>
              <ButtonLink to="/contact" arrow>
                Contact us
              </ButtonLink>
              <ButtonLink to="/global-manufacturing" variant="line">
                Our global network
              </ButtonLink>
            </div>
          </div>
          <dl className="grid content-start gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2" data-reveal-group>
            {[
              { icon: MapPin, k: 'Address', v: company.addressLines.join(', ') },
              { icon: Clock, k: 'Opening hours', v: company.hours },
              { icon: Mail, k: 'Email', v: company.email, href: company.emailHref },
              { icon: Phone, k: 'Telephone', v: company.phone, href: company.phoneHref },
            ].map(({ icon: Icon, k, v, href }) => (
              <div key={k} className="flex flex-col gap-3 bg-cream p-7">
                <Icon size={20} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                <dt className="text-[11px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd className="font-serif text-[22px] leading-snug text-navy">{href ? <a href={href} className="hover:underline">{v}</a> : v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
