import { BadgeCheck, Factory, Headset, Lightbulb, Scale, Zap } from 'lucide-react'
import weaving from '../assets/images/responsible-weaving-workshop.jpg'
import safetyBriefing from '../assets/images/safety-training-briefing.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Ledger } from '../components/ui/Ledger'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { networkStats, WorldMap } from '../components/ui/WorldMap'
import { useTitle } from '../lib/useTitle'

export default function GlobalManufacturing() {
  useTitle('Global Manufacturing')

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
          <dl className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-4 border-t sm:gap-6 border-gold-soft pt-7" data-reveal-group>
            {[
              ['1', 'UK headquarters'],
              [String(networkStats.offices), 'International offices'],
              [String(networkStats.manufacturing), 'Manufacturing countries'],
            ].map(([value, label]) => (
              <div key={label}>
                <dd className="font-serif text-[clamp(42px,11vw,56px)] font-light leading-none text-navy" data-count>
                  {value}
                </dd>
                <dt className="mt-2 text-[12px] uppercase tracking-[0.1em] text-muted sm:text-[13px] sm:tracking-[0.14em]">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div data-wipe className="aspect-[5/4] overflow-hidden">
          <Media picture={{ src: weaving, alt: 'Label weaving floor with looms and yarn cones', position: '40% 50%' }} className="h-full w-full" />
        </div>
      </section>

      {/* Map and locations */}
      <section className="bg-sand">
        <div className="wrap section">
          <SectionHead
            eyebrow="Global headquarters, offices & manufacturing"
            title={
              <>
                One global network. <em>One commitment to excellence.</em>
              </>
            }
            intro="Point at a place on the map or in the list. Our own facilities in Bangladesh and Pakistan are coming soon."
            className="mb-12"
          />
          <div data-reveal>
            <WorldMap filters />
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
