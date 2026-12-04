import { Droplets, Factory, Leaf, Recycle, Sun, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import boxes from '../assets/images/packaging-boxes.jpg'
import hangTag from '../assets/images/hang-tag.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CertSeal } from '../components/ui/CertSeal'
import { CtaBand } from '../components/ui/CtaBand'
import { Ledger } from '../components/ui/Ledger'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { certificates } from '../data/certificates'
import { useTitle } from '../lib/useTitle'

const materials = [
  { name: 'Recycled polyester (rPET)', text: 'Yarns and tapes made from post-consumer plastic bottles, for woven and printed labels.', tag: 'GRS / RCS' },
  { name: 'Organic cotton', text: 'Soft, natural labels and dust bags, grown without synthetic pesticides.', tag: 'GOTS on request' },
  { name: 'FSC-certified board', text: 'Paper and board from responsibly managed forests, for tags and packaging.', tag: 'FSC®' },
  { name: 'Recycled board & kraft', text: 'High recycled content boards for tags, tickets and mailers.', tag: 'Recycled' },
  { name: 'Alternative fibres', text: 'Stone, cotton, bamboo and sugarcane papers for distinctive, lower-impact tags.', tag: 'Alternative' },
  { name: 'Compostable films', text: 'Plant-based and compostable polybags as an alternative to virgin plastic.', tag: 'Plastic-free' },
]

const options = {
  Labels: [
    'Recycled polyester woven labels',
    'Organic cotton printed labels',
    'Low-impact, water-based inks',
    'Smaller labels, less material',
    'Digital care information via QR or NFC',
  ],
  'Tags & tickets': [
    'FSC-certified and recycled boards',
    'Cotton and paper strings instead of plastic',
    'Mono-material tags that are easy to recycle',
    'Vegetable-based inks',
    'Foil-free finishes such as blind emboss',
  ],
  Packaging: [
    'Recycled corrugated mailers',
    'Paper carrier bags with paper handles',
    'Recycled and compostable polybags',
    'Organic cotton dust bags',
    'Right-sized boxes that reduce void fill',
  ],
} as const
type OptionTab = keyof typeof options

export default function Sustainability() {
  useTitle('Sustainability')
  const [tab, setTab] = useState<OptionTab>('Labels')
  const certs = certificates.filter((c) => ['grs', 'rcs', 'fsc', 'oeko', 'sedex', 'bsci'].includes(c.id))

  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title={
          <>
            Responsible <em>by design.</em>
          </>
        }
        intro="Recycled, organic and certified materials as standard options, responsible sourcing and a lower-waste approach to how we produce."
        trail={[{ label: 'Sustainability' }]}
        picture={{ src: boxes, alt: 'Recycled board AIDMA mailer boxes', position: '30% 40%' }}
      />

      {/* Commitment statement */}
      <section className="wrap section">
        <p className="eyebrow mb-8" data-reveal>
          Our approach
        </p>
        <p className="max-w-[1080px] font-serif text-[clamp(32px,4.2vw,56px)] font-light leading-[1.12] text-navy" data-reveal>
          The most sustainable label is the one that does its job well, lasts as long as the garment and is made from <em>better materials, in better ways.</em>
        </p>
      </section>

      {/* Materials */}
      <section className="bg-sand">
        <div className="wrap section">
          <SectionHead
            eyebrow="Recycled & sustainable materials"
            title={
              <>
                Better materials, <em>as standard options.</em>
              </>
            }
            className="mb-14"
          />
          <ul className="grid gap-px border border-gold-soft bg-gold-soft md:grid-cols-2 lg:grid-cols-3" data-reveal-group>
            {materials.map((m) => (
              <li key={m.name} className="group flex flex-col gap-4 bg-cream p-8 transition-colors duration-500 hover:bg-sand">
                <span className="self-start border border-gold-soft px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-muted">{m.tag}</span>
                <h3 className="font-serif text-[28px] leading-tight text-navy">{m.name}</h3>
                <p className="text-body">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Options by product */}
      <section className="wrap section grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-wipe className="aspect-[4/5] overflow-hidden">
          <Media picture={{ src: hangTag, alt: 'Hang tag on certified board with a cotton string', position: '50% 55%' }} className="h-full w-full" />
        </div>
        <div className="flex flex-col gap-8">
          <SectionHead
            eyebrow="Sustainable label & packaging options"
            title={
              <>
                Lower impact, <em>same quality.</em>
              </>
            }
          />
          <div role="tablist" aria-label="Product types" className="flex flex-wrap gap-2" data-reveal>
            {(Object.keys(options) as OptionTab[]).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`border px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                  tab === t ? 'border-navy bg-navy text-cream' : 'border-gold-soft text-muted hover:border-navy hover:text-navy'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <ul key={tab} role="tabpanel" aria-label={tab} className="border-t border-gold-soft">
            {options[tab].map((o, i) => (
              <li key={o} className="flex items-center gap-5 border-b border-gold-soft py-4" style={{ animation: `rise 0.6s var(--ease-silk) ${i * 0.05}s both` }}>
                <Leaf size={18} strokeWidth={1.25} className="shrink-0 text-gold" aria-hidden="true" />
                <span className="text-[17px] text-body">{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Responsible sourcing */}
      <section className="bg-navy text-cream">
        <div className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <SectionHead
            light
            eyebrow="Responsible sourcing"
            title={
              <>
                We know who makes <em>what we sell.</em>
              </>
            }
          />
          <div className="flex flex-col gap-6">
            <p className="lead !text-mist" data-reveal>
              Every partner factory is assessed before we place work with it, and monitored afterwards. We source materials from certified suppliers wherever possible, and keep the documents that prove it.
            </p>
            <ul className="grid gap-px border border-navy-line bg-navy-line sm:grid-cols-2" data-reveal-group>
              {['Factory assessment before onboarding', 'Certified material suppliers', 'Chain-of-custody documentation', 'Ongoing monitoring and audits'].map((t) => (
                <li key={t} className="bg-navy p-6 font-serif text-[22px] leading-snug">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Environmental initiatives */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Environmental initiatives"
          title={
            <>
              Small changes, <em>made everywhere.</em>
            </>
          }
          className="mb-14"
        />
        <Ledger
          items={[
            { icon: Recycle, title: 'Less waste', text: 'Production planned to reduce offcuts, overruns and obsolete stock.' },
            { icon: Droplets, title: 'Cleaner inks', text: 'Water-based and vegetable-based inks offered across print methods.' },
            { icon: Sun, title: 'Cleaner energy', text: '[Partner sites using solar or renewable energy, to be confirmed].' },
            { icon: Trash2, title: 'Plastic reduction', text: 'Paper and compostable alternatives to virgin plastic packaging.' },
            { icon: Factory, title: 'Efficient logistics', text: 'Consolidated shipments and production close to your garment factories.' },
            { icon: Leaf, title: 'Digital information', text: 'QR and NFC care information that reduces printed booklets.' },
          ]}
        />
      </section>

      {/* Supplier standards */}
      <section className="bg-sand">
        <div className="wrap section grid gap-14 lg:grid-cols-2">
          <SectionHead
            eyebrow="Supplier sustainability standards"
            title={
              <>
                What we ask of <em>every partner.</em>
              </>
            }
            intro="Our supplier standards are shared with each factory and checked through audits and certifications."
          />
          <ol className="border-t border-gold-soft">
            {[
              'Compliance with local law and international labour standards',
              'Safe, fair and healthy working conditions',
              'No forced or child labour, in line with the UK Modern Slavery Act',
              'Responsible chemical management and restricted substances lists',
              'Environmental permits, waste and water management',
              'Transparency: access for audits and certificate verification',
            ].map((t, i) => (
              <li key={t} className="flex gap-6 border-b border-gold-soft py-5" data-reveal>
                <span className="font-serif text-[18px] italic text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[17px] text-body">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Certifications */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Sustainability certifications"
          title={
            <>
              Verified, <em>where applicable.</em>
            </>
          }
          action={
            <ButtonLink to="/certificates" variant="line" arrow>
              All certificates
            </ButtonLink>
          }
          className="mb-14"
        />
        <ul className="grid grid-cols-2 gap-px border border-gold-soft bg-gold-soft md:grid-cols-3 lg:grid-cols-6" data-reveal-group>
          {certs.map((c) => (
            <li key={c.id} className="bg-cream">
              <Link to={`/certificates#${c.id}`} className="group flex h-full flex-col items-center gap-4 p-7 text-center">
                <span className="transition-transform duration-700 ease-silk group-hover:rotate-[10deg]">
                  <CertSeal short={c.short} name={c.name} size="sm" />
                </span>
                <span className="font-serif text-[19px] leading-tight text-navy">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title={
          <>
            Labels for a <em>better tomorrow.</em>
          </>
        }
        text="Ask us about recycled, certified and plastic-free options for your next order."
      />
    </>
  )
}
