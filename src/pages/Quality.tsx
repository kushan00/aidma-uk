import { FileSearch, FlaskConical, Package, Route, ShieldCheck } from 'lucide-react'
import packagingCompliance from '../assets/images/packaging-compliance.jpg'
import qualityCheck from '../assets/images/quality-control-trim-check.jpg'
import weaving from '../assets/images/responsible-weaving-workshop.jpg'
import safetyBriefing from '../assets/images/safety-training-briefing.jpg'
import { CertSeal } from '../components/ui/CertSeal'
import { CtaBand } from '../components/ui/CtaBand'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { certCategories, certificates } from '../data/certificates'
import { useTitle } from '../lib/useTitle'

const assurance = [
  { stage: 'Raw material verification', text: 'Materials checked before they go into production.' },
  { stage: 'Product development', text: 'Requirements captured and developed into a clear specification.' },
  { stage: 'Sample approval', text: 'Samples approved before bulk production begins.' },
  { stage: 'In-process quality control', text: 'Checks carried out while production is running.' },
  { stage: 'Product testing', text: 'Testing carried out where required.' },
  { stage: 'Final inspections', text: 'Finished products inspected before dispatch.' },
  { stage: 'Traceability', text: 'Materials and orders traceable through production.' },
  { stage: 'Continuous improvement', text: 'Lessons from every programme fed back into the process.' },
]

const compliance = [
  { icon: FlaskConical, title: 'REACH', text: 'EU regulation on chemicals, applied to materials and components where relevant.' },
  { icon: ShieldCheck, title: 'Restricted Substances Lists (RSL)', text: 'Customer and industry restricted substances requirements.' },
  { icon: Package, title: 'EU Packaging and Packaging Waste Regulation (PPWR)', text: 'Requirements for packaging placed on the EU market.' },
  { icon: Route, title: 'Material traceability', text: 'Knowing where materials come from and how they are used.' },
  { icon: FileSearch, title: 'Technical testing requirements', text: 'Testing to customer and product-specific requirements.' },
]

export default function Quality() {
  useTitle('Quality & Compliance')
  return (
    <>
      <PageHero
        eyebrow="Quality & compliance"
        title={
          <>
            Quality <em>without compromise.</em>
          </>
        }
        intro="Quality and compliance are fundamental to everything we do. Across our own manufacturing facilities and strategic manufacturing partners, we are committed to consistent quality standards, responsible manufacturing and protecting the integrity of our customers’ brands."
        trail={[{ label: 'Quality & Compliance' }]}
        picture={{ src: weaving, alt: 'Bright, well-organised label weaving floor', position: '40% 50%' }}
      />

      {/* Quality assurance: vertical timeline that fills with the scroll */}
      <section className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div className="flex flex-col gap-10 lg:sticky lg:top-32 lg:self-start">
          <SectionHead
            eyebrow="Quality assurance"
            title={
              <>
                Built in at <em>every stage.</em>
              </>
            }
            intro="Our approach covers raw material verification, product development, sample approval, in-process quality control, product testing where required, final inspections, traceability and continuous improvement."
          />
          <div data-wipe className="aspect-[4/3] max-w-[520px] overflow-hidden">
            <Media picture={{ src: qualityCheck, alt: 'A navy woven label checked against an approved trim card', position: '50% 62%' }} className="h-full w-full" />
          </div>
        </div>
        <ol className="relative pl-12 md:pl-16">
          <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-px bg-gold-soft" />
          <span aria-hidden="true" data-progress className="absolute bottom-6 left-[19px] top-6 w-px bg-navy" />
          {assurance.map((p, i) => (
            <li key={p.stage} className="relative pb-10 last:pb-0" data-reveal>
              <span className="absolute -left-12 top-0 grid size-10 place-items-center rounded-full border border-gold bg-cream font-serif text-[16px] text-navy md:-left-16">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-serif text-[clamp(26px,2.6vw,34px)] font-light leading-tight text-navy">{p.stage}</h3>
              <p className="mt-2 max-w-[560px] text-body">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Regulatory & product compliance */}
      <section className="bg-navy text-cream">
        <div className="wrap section">
          <div className="mb-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <SectionHead
              light
              eyebrow="Regulatory & product compliance"
              title={
                <>
                  Applicable requirements, <em>addressed across our network.</em>
                </>
              }
              intro="We work across our manufacturing network to address applicable regulatory and customer-specific requirements."
            />
            <div data-wipe className="aspect-[3/2] overflow-hidden">
              <Media picture={{ src: packagingCompliance, alt: 'Recyclable box, navy gift bag and specification sheet with material swatches' }} className="h-full w-full" />
            </div>
          </div>
          <ul className="grid gap-px border border-navy-line bg-navy-line sm:grid-cols-2 lg:grid-cols-5" data-reveal-group>
            {compliance.map(({ icon: Icon, title, text }) => (
              <li key={title} className="group relative overflow-hidden bg-navy p-7">
                <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-navy-soft transition-transform duration-700 ease-silk group-hover:scale-y-100" />
                <div className="relative">
                  <Icon size={22} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                  <p className="mt-6 font-serif text-[22px] leading-tight">{title}</p>
                  <p className="mt-2 text-[14px] text-mist">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Responsible manufacturing & certifications */}
      <section id="certifications" className="wrap section scroll-mt-24">
        <div className="mb-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <SectionHead
            eyebrow="Responsible manufacturing & certifications"
            title={
              <>
                Ethical practice, <em>safe workplaces, responsible sourcing.</em>
              </>
            }
            intro="We promote ethical business practices, safe working environments and responsible sourcing. These are the standards, memberships and audits behind our labels, tags and packaging. Ask us for current certificate documents for your audit or compliance file."
          />
          <div data-wipe className="aspect-[3/2] overflow-hidden">
            <Media picture={{ src: safetyBriefing, alt: 'Team health and safety briefing on a clean, well-marked factory floor', position: '50% 50%' }} className="h-full w-full" />
          </div>
        </div>
        <div className="flex flex-col gap-12">
          {certCategories.map((cat) => (
            <div key={cat}>
              <h3 className="mb-5 flex items-center gap-4 text-[12px] uppercase tracking-[0.2em] text-navy" data-reveal>
                {cat}
                <span aria-hidden="true" className="h-px flex-1 bg-gold-soft" />
              </h3>
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5" data-reveal-group>
                {certificates
                  .filter((c) => c.category === cat)
                  .map((c) => (
                    <li key={c.id} className="group flex flex-col items-center gap-4 border border-gold-soft bg-white/40 p-6 text-center transition-colors duration-500 hover:border-gold hover:bg-white/70">
                      <span className="transition-transform duration-700 ease-silk group-hover:scale-105">
                        <CertSeal cert={c} size="md" />
                      </span>
                      <span className="font-serif text-[20px] leading-tight text-navy">{c.name}</span>
                      <span className="text-[13px] leading-snug text-muted">{c.summary}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[720px] text-[14px] text-muted" data-reveal>
          Certification and audit status depends on the product, manufacturing facility and relevant scope. Please ask us about the requirements for your programme.
        </p>
      </section>

      {/* Statement */}
      <section className="bg-sand">
        <div className="wrap section-sm text-center">
          <p className="mx-auto max-w-[1000px] font-serif text-[clamp(30px,4vw,52px)] font-light leading-[1.12] text-navy" data-reveal>
            Global standards. Manufacturing excellence. <em>Responsible practices.</em>
          </p>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Quality you can <em>put your name to.</em>
          </>
        }
        text="Share your requirements and we will show you how we would set up your programme."
      />
    </>
  )
}
