import { Boxes, CalendarClock, FileCheck2, Headset, MessagesSquare, PackageCheck, Ship, Users } from 'lucide-react'
import jacket from '../assets/images/label-jacket.jpg'
import boxes from '../assets/images/packaging-boxes.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Ledger } from '../components/ui/Ledger'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { Steps } from '../components/ui/Steps'
import { networkStats, WorldMap } from '../components/ui/WorldMap'
import locationsData from '../data/locations.json'
import { useTitle } from '../lib/useTitle'

const flow = [
  { who: 'Your brand', what: 'Brief, artwork, quantities and delivery dates' },
  { who: 'AIDMA UK', what: 'Development, quoting, sampling and one point of contact' },
  { who: 'Partner factories', what: 'Production to the approved sample and specification' },
  { who: 'AIDMA UK', what: 'Quality checks, documents and shipment tracking' },
  { who: 'Your factories', what: 'Delivery on time, packed by order and size' },
]

export default function GlobalNetwork() {
  useTitle('Global Network')
  const production = locationsData.locations.filter((l) => l.role === 'production')

  return (
    <>
      <PageHero
        eyebrow="Global network"
        title={
          <>
            Made across the world. <em>Managed from the UK.</em>
          </>
        }
        intro="A network of specialist factories, coordinated by one UK team that manages development, samples, quality and delivery for you."
        trail={[{ label: 'Global Network' }]}
        picture={{ src: boxes, alt: 'AIDMA mailer boxes ready to ship', position: '30% 40%' }}
      />

      {/* UK office and operations */}
      <section className="wrap section grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-7">
          <SectionHead
            eyebrow="UK office & operations"
            title={
              <>
                Your point of contact, <em>close to home.</em>
              </>
            }
          />
          <p className="lead" data-reveal>
            Our UK office runs your programme from end to end: it develops and quotes your items, manages samples and approvals, checks quality and keeps you informed until delivery.
          </p>
          <dl className="grid grid-cols-2 gap-6 border-t border-gold-soft pt-7" data-reveal-group>
            <div>
              <dd className="font-serif text-[56px] font-light leading-none text-navy" data-count>
                {networkStats.partners}
              </dd>
              <dt className="mt-2 text-[13px] uppercase tracking-[0.14em] text-muted">Production countries</dt>
            </div>
            <div>
              <dd className="font-serif text-[56px] font-light leading-none text-navy" data-count>
                1
              </dd>
              <dt className="mt-2 text-[13px] uppercase tracking-[0.14em] text-muted">UK team, one contact</dt>
            </div>
          </dl>
        </div>
        <div data-wipe className="aspect-[5/4] overflow-hidden">
          <Media picture={{ src: jacket, alt: 'AIDMA woven label checked in the UK', position: '50% 40%' }} className="h-full w-full" />
        </div>
      </section>

      {/* Factory network map */}
      <section className="bg-navy text-cream">
        <div className="wrap section">
          <SectionHead
            light
            eyebrow="International factory network"
            title={
              <>
                Each product made <em>where it’s made best.</em>
              </>
            }
            intro="Hover or tap a location to see what is made there."
            className="mb-12"
          />
          <div data-reveal>
            <WorldMap filters />
          </div>
          <ul className="mt-14 grid gap-px border border-navy-line bg-navy-line sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
            {production.map((l) => (
              <li key={l.id} className="bg-navy p-6">
                <p className="font-serif text-[24px] text-cream">{l.name}</p>
                <p className="mt-1 text-[14px] text-dusk">{l.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13px] text-dusk">[Partner locations shown are placeholders, to be confirmed.]</p>
        </div>
      </section>

      {/* Production coordination */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Production coordination"
          title={
            <>
              Many factories. <em>One programme.</em>
            </>
          }
          intro="We plan, place and follow every order so that labels, tags and packaging arrive together and on time."
          className="mb-14"
        />
        <Ledger
          items={[
            { icon: CalendarClock, title: 'Planning', text: 'Lead times agreed up front and production booked against your delivery dates.' },
            { icon: Boxes, title: 'Allocation', text: 'Each item placed with the partner best suited to its material, method and volume.' },
            { icon: PackageCheck, title: 'Follow-up', text: 'Progress tracked through production, with early warning if anything changes.' },
          ]}
        />
      </section>

      {/* Sample development */}
      <section className="bg-sand">
        <div className="wrap section">
          <SectionHead
            eyebrow="Sample development & submission"
            title={
              <>
                Samples you can <em>sign off with confidence.</em>
              </>
            }
            className="mb-16"
          />
          <Steps
            steps={[
              { title: 'Develop', text: 'Artwork, materials and finishes confirmed with you and briefed to the factory.' },
              { title: 'Check', text: 'Samples checked in the UK against your specification before they reach you.' },
              { title: 'Submit', text: 'Samples sent to you or your buyer with a clear specification sheet.' },
              { title: 'Record', text: 'Approved samples and specs kept on file, so repeat orders match exactly.' },
            ]}
          />
        </div>
      </section>

      {/* Communication flow */}
      <section className="wrap section">
        <SectionHead
          eyebrow="UK office ↔ factories"
          title={
            <>
              Clear communication, <em>every step.</em>
            </>
          }
          intro="You talk to one team in your time zone. We talk to the factories, in their language and their working hours."
          className="mb-14"
        />
        <ol className="relative grid gap-4 lg:grid-cols-5" data-reveal-group>
          {flow.map((f, i) => (
            <li
              key={i}
              className={`relative flex flex-col gap-3 p-7 ${f.who === 'AIDMA UK' ? 'bg-navy text-cream' : 'border border-gold-soft bg-cream'}`}
            >
              <span className={`text-[11px] uppercase tracking-[0.18em] ${f.who === 'AIDMA UK' ? 'text-gold-soft' : 'text-muted'}`}>Step {i + 1}</span>
              <p className={`font-serif text-[26px] leading-tight ${f.who === 'AIDMA UK' ? 'text-cream' : 'text-navy'}`}>{f.who}</p>
              <p className={`text-[15px] ${f.who === 'AIDMA UK' ? 'text-mist' : 'text-body'}`}>{f.what}</p>
              {i < flow.length - 1 && (
                <span aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden size-8 -translate-y-1/2 place-items-center rounded-full border border-gold bg-cream text-gold lg:grid">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-12 grid gap-6 md:grid-cols-3" data-reveal-group>
          {[
            { icon: Headset, title: 'One account manager', text: 'A named contact in the UK for every programme.' },
            { icon: MessagesSquare, title: 'Regular updates', text: 'Order status shared proactively, not only when asked.' },
            { icon: Users, title: 'Local factory teams', text: 'Partners briefed in their own language and working hours.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-5 border-t border-gold pt-6">
              <Icon size={26} strokeWidth={1.25} className="shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="font-serif text-[24px] leading-tight text-navy">{title}</p>
                <p className="mt-1 text-[15px] text-body">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Supply chain support */}
      <section className="bg-sand">
        <div className="wrap section grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <SectionHead
              eyebrow="Global supply chain support"
              title={
                <>
                  Delivered to your factories, <em>wherever they are.</em>
                </>
              }
              intro="We ship labels, tags and packaging directly to the garment factories you work with, packed and documented the way they need."
            />
            <div data-reveal>
              <ButtonLink to="/quality-compliance" variant="line" arrow>
                Quality & compliance
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-px self-start border border-gold-soft bg-gold-soft sm:grid-cols-2" data-reveal-group>
            {[
              { icon: Ship, title: 'Multi-country delivery', text: 'Direct to garment factories across sourcing regions.' },
              { icon: PackageCheck, title: 'Packed by order', text: 'Sorted by style, size and purchase order.' },
              { icon: FileCheck2, title: 'Shipping documents', text: 'Invoices, packing lists and certificates of origin.' },
              { icon: CalendarClock, title: 'Stock programmes', text: 'Call-off stock for repeat items, ready when you need it.' },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-cream p-7">
                <Icon size={22} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                <p className="mt-5 font-serif text-[24px] leading-tight text-navy">{title}</p>
                <p className="mt-1 text-[15px] text-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Closer to you. <em>Connected across the world.</em>
          </>
        }
      />
    </>
  )
}
