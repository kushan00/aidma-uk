import { Clock, Gem, Handshake, Leaf, Mail, MapPin, Phone, ScanEye, Sparkles } from 'lucide-react'
import collar from '../assets/images/label-collar.jpg'
import jacket from '../assets/images/label-jacket.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Ledger } from '../components/ui/Ledger'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { Wave } from '../components/ui/Wave'
import { company } from '../data/site'
import { useTitle } from '../lib/useTitle'

const chapters = [
  { label: 'Chapter 01', year: '[Year]', title: 'Where it began', text: 'AIDMA was founded to give fashion brands a labelling partner that understood both the craft of the product and the pressure of the supply chain.' },
  { label: 'Chapter 02', year: '[Year]', title: 'Building the network', text: 'We grew a network of specialist factories, each chosen for what it makes best: weaving, printing, board and packaging.' },
  { label: 'Chapter 03', year: '[Year]', title: 'A home in the UK', text: 'AIDMA UK opened to bring development, sampling and quality control closer to the brands and retailers we serve.' },
  { label: 'Chapter 04', year: 'Today', title: 'Labelling and packaging your success', text: 'Today we support brands across labels, trims and packaging, with sustainable materials and connected labels as standard options.' },
]

const expertise = [
  { title: 'Garment labels', text: 'Woven, printed, care and size labels: the identity and information every garment carries.', wide: true },
  { title: 'Trims', text: 'Patches, badges, tapes and hardware that repeat your brand in the details.' },
  { title: 'Hang tags & tickets', text: 'Embossed and foiled tags, price tickets and variable data, accurate every time.' },
  { title: 'Packaging', text: 'Mailers, boxes, carrier bags and dust bags, designed for presentation and a smaller footprint.' },
  { title: 'Compliance know-how', text: 'Care symbols, composition rules and buyer manuals, translated into labels that pass first time.' },
]

export default function About() {
  useTitle('About Us')
  return (
    <>
      <PageHero
        eyebrow="About AIDMA UK"
        title={
          <>
            Partners in the <em>quiet details.</em>
          </>
        }
        intro="We develop and supply garment labels, trims and packaging for fashion brands and retailers: produced across our global network, managed from the UK."
        trail={[{ label: 'About Us' }]}
        picture={{ src: collar, alt: 'AIDMA satin label inside a shirt collar' }}
      />

      {/* Company profile */}
      <section className="wrap section grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-wipe className="aspect-[4/5] overflow-hidden">
          <Media picture={{ src: jacket, alt: 'Woven AIDMA label in a wool jacket', position: '50% 40%' }} className="h-full w-full" />
        </div>
        <div className="flex flex-col gap-7">
          <p className="eyebrow" data-reveal>
            Company profile
          </p>
          <h2 className="title" data-reveal>
            One partner for everything your garment <em>carries.</em>
          </h2>
          <div className="lead flex flex-col gap-5" data-reveal>
            <p>
              AIDMA UK Ltd supplies woven and printed labels, care and size labels, hang tags, price tickets, packaging and trims to fashion brands, retailers and garment manufacturers.
            </p>
            <p>
              Our UK team looks after development, sampling, quality and communication, while our international factory network produces each item where it is made best.
            </p>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-px border border-gold-soft bg-gold-soft" data-reveal-group>
            {[
              ['Head office', 'United Kingdom'],
              ['Founded', '[Year]'],
              ['Specialism', 'Labels, trims & packaging'],
              ['Customers', 'Brands, retailers & manufacturers'],
            ].map(([k, v]) => (
              <div key={k} className="bg-cream p-5">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd className="mt-1 font-serif text-[22px] leading-tight text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* History */}
      <section className="bg-sand">
        <div className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHead
              eyebrow="Background & history"
              title={
                <>
                  A story told in <em>chapters.</em>
                </>
              }
              intro="From a single idea to a network of partners, managed from the UK."
            />
          </div>
          <ol className="relative border-l border-gold pl-8 md:pl-12">
            {chapters.map((c) => (
              <li key={c.label} className="relative pb-14 last:pb-0" data-reveal>
                <span aria-hidden="true" className="absolute -left-[38px] top-2 size-3 rounded-full border border-gold bg-cream md:-left-[54px]" />
                <p className="text-[12px] uppercase tracking-[0.2em] text-muted">
                  {c.label} <span className="mx-2 text-gold">·</span> {c.year}
                </p>
                <h3 className="mt-3 font-serif text-[clamp(28px,3vw,38px)] font-light leading-tight text-navy">{c.title}</h3>
                <p className="mt-3 max-w-[560px] text-body">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="wrap section grid gap-6 md:grid-cols-2">
        <article className="flex flex-col gap-6 bg-navy p-10 text-cream md:p-14" data-reveal>
          <p className="eyebrow eyebrow-light">Our mission</p>
          <p className="font-serif text-[clamp(28px,3vw,40px)] font-light leading-[1.15]">
            To make every label, tag and box a considered part of the product, <em>delivered right first time.</em>
          </p>
        </article>
        <article className="flex flex-col gap-6 border border-gold p-10 md:p-14" data-reveal>
          <p className="eyebrow">Our vision</p>
          <p className="font-serif text-[clamp(28px,3vw,40px)] font-light leading-[1.15] text-navy">
            To be the most trusted labelling and packaging partner for brands that care <em>how things are made.</em>
          </p>
        </article>
      </section>

      {/* Values */}
      <section className="wrap pb-[clamp(80px,10vw,128px)]">
        <SectionHead
          eyebrow="Core values"
          title={
            <>
              What drives <em>us.</em>
            </>
          }
          className="mb-14"
        />
        <Ledger
          items={[
            { icon: Gem, title: 'Craft', text: 'We care about the feel, finish and detail of every item, because your customers will.' },
            { icon: Handshake, title: 'Partnership', text: 'We work as part of your team: open, responsive and honest about timings.' },
            { icon: ScanEye, title: 'Precision', text: 'Correct data, correct colours, correct quantities. Checked before it ships.' },
            { icon: Leaf, title: 'Responsibility', text: 'Better materials and fair, audited production as the default, not the exception.' },
            { icon: Sparkles, title: 'Curiosity', text: 'New materials, finishes and smart labels, tested so you can use them with confidence.' },
            { icon: Clock, title: 'Reliability', text: 'Clear lead times and proactive updates from sample to delivery.' },
          ]}
        />
      </section>

      <Wave flip />

      {/* Expertise: bento */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Our expertise"
          title={
            <>
              Garment labels, trims <em>and packaging.</em>
            </>
          }
          action={
            <ButtonLink to="/products" variant="line" arrow>
              View products
            </ButtonLink>
          }
          className="mb-14"
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-reveal-group>
          {expertise.map((e, i) => (
            <li
              key={e.title}
              className={`group flex min-h-[240px] flex-col justify-between p-8 transition-colors duration-500 ${
                e.wide ? 'bg-navy text-cream md:col-span-2 lg:row-span-2' : 'border border-gold-soft hover:border-gold hover:bg-sand'
              }`}
            >
              <span className={`font-serif text-[20px] italic ${e.wide ? 'text-gold-soft' : 'text-gold'}`}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className={`font-serif font-light leading-tight ${e.wide ? 'text-[clamp(40px,4.5vw,64px)]' : 'text-[30px] text-navy'}`}>{e.title}</h3>
                <p className={`mt-3 max-w-[440px] ${e.wide ? 'lead !text-mist' : 'text-body'}`}>{e.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* UK office */}
      <section className="bg-sand">
        <div className="wrap section grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <SectionHead
              eyebrow="AIDMA UK office"
              title={
                <>
                  Your team <em>in the UK.</em>
                </>
              }
              intro="Our UK office is your point of contact for new projects, sampling, approvals and order updates."
            />
            <div data-reveal>
              <ButtonLink to="/contact" arrow>
                Contact the UK team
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

      <CtaBand
        title={
          <>
            Our story continues with <em>every label.</em>
          </>
        }
      />
    </>
  )
}
