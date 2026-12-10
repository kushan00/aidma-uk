import { BadgeCheck, Factory, Headset, Lightbulb, Scale, Zap } from 'lucide-react'
import weaving from '../assets/images/responsible-weaving-workshop.jpg'
import safetyBriefing from '../assets/images/safety-training-briefing.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Ledger } from '../components/ui/Ledger'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { MapLegend, networkStats, WorldMap } from '../components/ui/WorldMap'
import locationsData from '../data/locations.json'
import { useTitle } from '../lib/useTitle'

export default function GlobalManufacturing() {
  useTitle('Global Manufacturing')
  const offices = locationsData.locations.filter((l) => l.role === 'office')
  const manufacturing = locationsData.locations.filter((l) => l.role === 'manufacturing')

  return (
    <>
      <PageHero
        eyebrow="Global manufacturing"
        title={
          <>
            Global reach. <em>Local expertise.</em>
          </>
        }
        intro="Through our own manufacturing facilities and strategic manufacturing partners, AIDMA supports international brands, retailers and garment manufacturers across key apparel sourcing destinations."
        trail={[{ label: 'Global Manufacturing' }]}
        picture={{ src: safetyBriefing, alt: 'Production team briefing on a clean, modern factory floor', position: '45% 50%' }}
        actions={
          <ButtonLink to="/contact" arrow>
            Contact us
          </ButtonLink>
        }
      />

      {/* Introduction and figures */}
      <section className="wrap section grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-7">
          <SectionHead
            eyebrow="Our global presence"
            title={
              <>
                Flexible manufacturing, <em>consistent standards.</em>
              </>
            }
          />
          <p className="lead" data-reveal>
            Our global presence combines manufacturing expertise, innovative product development, consistent quality standards and dedicated customer support. Our international network
            enables flexible manufacturing, competitive pricing and responsive service without compromising quality.
          </p>
          <dl className="grid grid-cols-3 gap-6 border-t border-gold-soft pt-7" data-reveal-group>
            {[
              ['1', 'UK headquarters'],
              [String(networkStats.offices), 'International offices'],
              [String(networkStats.manufacturing), 'Manufacturing countries'],
            ].map(([value, label]) => (
              <div key={label}>
                <dd className="font-serif text-[56px] font-light leading-none text-navy" data-count>
                  {value}
                </dd>
                <dt className="mt-2 text-[13px] uppercase tracking-[0.14em] text-muted">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div data-wipe className="aspect-[5/4] overflow-hidden">
          <Media picture={{ src: weaving, alt: 'Label weaving floor with looms and yarn cones', position: '40% 50%' }} className="h-full w-full" />
        </div>
      </section>

      {/* Map and locations */}
      <section className="bg-navy text-cream">
        <div className="wrap section">
          <SectionHead
            light
            eyebrow="Global headquarters, offices & manufacturing"
            title={
              <>
                One global network. <em>One commitment to excellence.</em>
              </>
            }
            intro="Hover or tap a location on the map."
            className="mb-12"
          />
          <div data-reveal>
            <WorldMap filters />
          </div>
          <div className="mt-6" data-reveal>
            <MapLegend />
          </div>

          <div className="mt-14 grid gap-px border border-navy-line bg-navy-line lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" data-reveal-group>
            <div className="bg-navy p-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-gold-soft">Global headquarters & offices</p>
              <p className="mt-4 font-serif text-[28px] leading-tight">Headquarters: United Kingdom</p>
              <p className="mt-5 text-[13px] uppercase tracking-[0.14em] text-dusk">International offices</p>
              <ul className="mt-2 grid gap-1 font-serif text-[24px] leading-snug">
                {offices.map((o) => (
                  <li key={o.id}>{o.name}</li>
                ))}
              </ul>
            </div>
            <div className="bg-navy p-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-gold-soft">Manufacturing locations</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 font-serif text-[24px] leading-snug sm:grid-cols-3">
                {manufacturing.map((m) => (
                  <li key={m.id} className="flex items-center gap-3">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-gold" />
                    {m.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What the network brings */}
      <section className="wrap section">
        <SectionHead
          eyebrow="What our network offers"
          title={
            <>
              Global capability, <em>one partner.</em>
            </>
          }
          className="mb-14"
        />
        <Ledger
          items={[
            { icon: Factory, title: 'Manufacturing expertise', text: 'Our own facilities and strategic partners across key apparel sourcing destinations.' },
            { icon: Lightbulb, title: 'Product development', text: 'Innovative development from concept to bulk production.' },
            { icon: BadgeCheck, title: 'Consistent quality', text: 'The same quality standards across our manufacturing network.' },
            { icon: Headset, title: 'Dedicated support', text: 'Customer support from our UK headquarters and international offices.' },
            { icon: Zap, title: 'Flexible & responsive', text: 'Flexible manufacturing and responsive service.' },
            { icon: Scale, title: 'Competitive pricing', text: 'Commercially competitive solutions without compromising quality.' },
          ]}
        />
      </section>

      <CtaBand
        primary={{ label: 'Contact us', to: '/contact' }}
        secondary={{ label: 'Explore our solutions', to: '/products' }}
      />
    </>
  )
}
