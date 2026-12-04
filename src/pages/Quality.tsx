import { Check, FileText } from 'lucide-react'
import collar from '../assets/images/label-collar.jpg'
import jacket from '../assets/images/label-jacket.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Faq } from '../components/ui/Faq'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { useTitle } from '../lib/useTitle'

const process = [
  { stage: 'Specification', text: 'Your requirements, buyer manuals and artwork are captured in one specification before anything is made.' },
  { stage: 'Pre-production sample', text: 'Samples are checked in the UK against the specification: size, colour, content, finish and attachment.' },
  { stage: 'Approval', text: 'You or your buyer approve the sample. It becomes the golden sample for production.' },
  { stage: 'In-line checks', text: 'Partner factories check materials and first-off pieces against the golden sample as production runs.' },
  { stage: 'Final inspection', text: 'Finished goods inspected for quality, quantity and data accuracy before packing.' },
  { stage: 'Documentation', text: 'Test reports, certificates and packing lists shared with the shipment.' },
]

const checks = [
  {
    title: 'Sample inspection & checking',
    picture: { src: collar, alt: 'Label sample inspected in the UK' },
    items: ['Dimensions and fold accuracy', 'Colour against approved standards', 'Text, symbols and translations', 'Barcode and data verification', 'Attachment and finishing quality'],
  },
  {
    title: 'Product testing',
    picture: { alt: 'Wash and colour-fastness testing', tone: 'stone' as const },
    items: ['Wash and dry-clean durability', 'Colour fastness to washing and rubbing', 'Restricted substances (RSL) testing', 'Print adhesion and abrasion', 'RFID read performance, where used'],
  },
  {
    title: 'Material quality control',
    picture: { src: jacket, alt: 'Woven label material close up', position: '50% 40%' },
    items: ['Incoming yarn, tape and board checks', 'Supplier certificates verified', 'Batch and lot traceability', 'Shade bands and approved swatches', 'Storage and handling standards'],
  },
]

const documents = [
  ['Product specification sheet', 'Materials, sizes, colours and finishes for each item', 'Every order'],
  ['Approved sample record', 'Signed-off sample reference and photos', 'Every new item'],
  ['Inspection report', 'Results of final inspection before shipment', 'Every shipment'],
  ['Test reports', 'Wash, colour-fastness and RSL test results', 'On request / per buyer'],
  ['Material certificates', 'GRS, FSC®, OEKO-TEX® and other transaction certificates', 'Where applicable'],
  ['Packing list & shipping documents', 'Quantities by style, size and order', 'Every shipment'],
]

export default function Quality() {
  useTitle('Quality & Compliance')
  return (
    <>
      <PageHero
        eyebrow="Quality & compliance"
        title={
          <>
            Right first time, <em>every time.</em>
          </>
        }
        intro="A clear quality process, from specification to shipment, built around your requirements and your buyers’ standards."
        trail={[{ label: 'Quality & Compliance' }]}
        picture={{ src: collar, alt: 'AIDMA satin label inside a shirt collar' }}
      />

      {/* QA process: vertical timeline that fills with the scroll */}
      <section className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead
            eyebrow="Quality assurance process"
            title={
              <>
                Six stages between your brief and <em>your delivery.</em>
              </>
            }
            intro="Each stage has an owner, a check and a record, so quality is built in rather than inspected at the end."
          />
        </div>
        <ol className="relative pl-12 md:pl-16">
          <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-px bg-gold-soft" />
          <span aria-hidden="true" data-progress className="absolute bottom-6 left-[19px] top-6 w-px bg-navy" />
          {process.map((p, i) => (
            <li key={p.stage} className="relative pb-12 last:pb-0" data-reveal>
              <span className="absolute -left-12 top-0 grid size-10 place-items-center rounded-full border border-gold bg-cream font-serif text-[16px] italic text-navy md:-left-16">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-serif text-[clamp(26px,2.6vw,34px)] font-light leading-tight text-navy">{p.stage}</h3>
              <p className="mt-2 max-w-[560px] text-body">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Inspection, testing, materials */}
      <section className="bg-sand">
        <div className="wrap section">
          <SectionHead
            eyebrow="Inspection & testing"
            title={
              <>
                Checked, tested, <em>traceable.</em>
              </>
            }
            className="mb-14"
          />
          <ul className="grid gap-6 lg:grid-cols-3" data-reveal-group>
            {checks.map((c) => (
              <li key={c.title} className="group flex flex-col bg-cream">
                <Media picture={c.picture} compact className="aspect-[16/10]" imgClassName="transition-transform duration-[1000ms] ease-silk group-hover:scale-[1.05]" />
                <div className="p-8">
                  <h3 className="font-serif text-[28px] leading-tight text-navy">{c.title}</h3>
                  <ul className="mt-5 grid gap-2.5">
                    {c.items.map((it) => (
                      <li key={it} className="flex gap-3 text-[15px] text-body">
                        <Check size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Factory audits */}
      <section className="wrap section grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-7">
          <SectionHead
            eyebrow="Factory audit & compliance"
            title={
              <>
                Audited partners, <em>monitored continuously.</em>
              </>
            }
            intro="We work only with factories that meet our supplier standards, verified through recognised audits and our own visits."
          />
          <ul className="grid gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2" data-reveal-group>
            {['Onboarding assessment', 'Sedex / SMETA and amfori BSCI audits', 'Corrective action follow-up', 'Annual re-assessment', 'Certificate validity tracking', 'Unannounced visits where required'].map((t) => (
              <li key={t} className="flex gap-3 bg-cream p-5 text-[15px] text-body">
                <Check size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <div data-reveal>
            <ButtonLink to="/certificates" variant="line" arrow>
              View certificates
            </ButtonLink>
          </div>
        </div>
        <div data-wipe className="aspect-[4/5] overflow-hidden">
          <Media picture={{ alt: 'Partner factory production floor', tone: 'navy' }} className="h-full w-full" />
        </div>
      </section>

      {/* Buyer requirements */}
      <section className="bg-navy text-cream">
        <div className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <SectionHead
            light
            eyebrow="Buyer requirement management"
            title={
              <>
                Your buyers’ rules, <em>built in.</em>
              </>
            }
            intro="Retailers each have their own manuals. We keep track of them so your labels pass first time."
          />
          <Faq
            light
            items={[
              { q: 'Labelling and care content', a: 'Care symbols (ISO 3758), fibre composition, country of origin and multi-language layouts set up to each retailer’s template and destination market.' },
              { q: 'Restricted substances', a: 'Materials and inks checked against retailer restricted substances lists (RSL), with test reports available where required.' },
              { q: 'Barcodes, RFID and data', a: 'Ticket templates, barcode types and RFID encoding rules configured per retailer and verified during production.' },
              { q: 'Approved suppliers and nominations', a: 'Where a retailer nominates suppliers or materials, we work within that programme and keep the approvals on file.' },
              { q: 'Ethical and sustainability requirements', a: 'Audit reports, certificates and transaction certificates shared with your buyers when they ask for them.' },
            ]}
          />
        </div>
      </section>

      {/* Documentation */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Documentation & quality standards"
          title={
            <>
              The paperwork, <em>done properly.</em>
            </>
          }
          intro="Clear records for every order, so you can answer your buyers’ questions with confidence."
          className="mb-12"
        />
        <div className="overflow-x-auto" data-reveal>
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-gold text-[12px] uppercase tracking-[0.16em] text-muted">
                <th className="py-4 pr-6 font-normal">Document</th>
                <th className="py-4 pr-6 font-normal">What it covers</th>
                <th className="py-4 font-normal">Provided</th>
              </tr>
            </thead>
            <tbody>
              {documents.map(([doc, what, when]) => (
                <tr key={doc} className="group border-b border-gold-soft transition-colors hover:bg-sand">
                  <td className="py-5 pr-6">
                    <span className="flex items-center gap-3 font-serif text-[22px] text-navy">
                      <FileText size={18} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                      {doc}
                    </span>
                  </td>
                  <td className="py-5 pr-6 text-body">{what}</td>
                  <td className="py-5 text-[14px] uppercase tracking-[0.1em] text-muted">{when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Quality you can <em>put your name to.</em>
          </>
        }
        text="Share your buyer manuals and we will show you how we would set up your programme."
      />
    </>
  )
}
