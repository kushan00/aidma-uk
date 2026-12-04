import { useState } from 'react'
import hangTag from '../assets/images/hang-tag.jpg'
import collar from '../assets/images/label-collar.jpg'
import jacket from '../assets/images/label-jacket.jpg'
import boxes from '../assets/images/packaging-boxes.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { Steps } from '../components/ui/Steps'
import { Wave } from '../components/ui/Wave'
import type { Picture } from '../data/products'
import { useTitle } from '../lib/useTitle'

const techniques = [
  { name: 'Jacquard weaving', text: 'Logos built from thread on high-definition looms, for damask and satin labels.' },
  { name: 'Offset printing', text: 'Sharp, consistent colour on boards and papers for tags and packaging.' },
  { name: 'Digital printing', text: 'Short runs, gradients and photographic artwork without plates.' },
  { name: 'Screen printing', text: 'Bold, opaque colour on tapes, fabrics and specialist boards.' },
  { name: 'Rotary & flexo', text: 'High-volume care labels and tapes with crisp small type.' },
  { name: 'Thermal transfer', text: 'Variable data, sizes and barcodes printed from your order files.' },
]

const finishes = [
  { name: 'Hot foil stamping', text: 'Metallic foil pressed with heat: gold, silver, champagne, copper or holographic.', swatch: 'bg-gold', ink: 'text-navy-deep' },
  { name: 'Blind emboss', text: 'A raised logo with no ink at all: quiet, tactile and elegant.', swatch: 'bg-oat', ink: 'text-muted' },
  { name: 'Deboss', text: 'Your mark pressed into the board, catching light and shadow.', swatch: 'bg-stone', ink: 'text-[#4f483f]' },
  { name: 'Spot UV', text: 'Gloss varnish on selected areas, contrasting with a matt background.', swatch: 'bg-navy', ink: 'text-gold-soft' },
  { name: 'Soft-touch lamination', text: 'A velvet finish that invites the hand and protects the print.', swatch: 'bg-[#2f2b3a]', ink: 'text-haze' },
  { name: 'Painted & gilded edges', text: 'Colour or foil on the edge of thick boards: a detail seen from every side.', swatch: 'bg-red', ink: 'text-cream' },
  { name: 'Laser & die cutting', text: 'Precise shapes, windows and perforations, from simple tags to intricate outlines.', swatch: 'bg-sand', ink: 'text-muted' },
]

const materials = [
  { name: 'Woven yarns', items: ['High-definition damask', 'Satin', 'Taffeta', 'Recycled polyester', 'Metallic yarns'], tone: 'bg-navy' },
  { name: 'Papers & boards', items: ['FSC-certified boards', 'Cotton paper', 'Kraft', 'Textured and laid', 'Duplex and triplex'], tone: 'bg-oat' },
  { name: 'Textiles', items: ['Organic cotton', 'Canvas', 'Satin tapes', 'Twill tapes', 'Felt'], tone: 'bg-stone' },
  { name: 'Specialist', items: ['Leather & PU', 'Silicone', 'Stone paper', 'Compostable films', 'RFID & NFC inlays'], tone: 'bg-taupe' },
]

type Look = { title: string; kind: 'Labels' | 'Tags' | 'Packaging'; picture: Picture; tall?: boolean }
const gallery: Look[] = [
  { title: 'Ivory satin main label', kind: 'Labels', picture: { src: collar, alt: 'Satin AIDMA label in a shirt collar' }, tall: true },
  { title: 'Gold foil on soft white board', kind: 'Tags', picture: { src: hangTag, alt: 'Gold foil hang tag on a rust jumper', position: '50% 55%' } },
  { title: 'Ribbed kraft mailers', kind: 'Packaging', picture: { src: boxes, alt: 'Branded kraft mailer boxes', position: '30% 40%' }, tall: true },
  { title: 'Woven label on wool', kind: 'Labels', picture: { src: jacket, alt: 'Woven label inside a wool jacket', position: '50% 40%' } },
  { title: 'Champagne foil on navy', kind: 'Tags', picture: { alt: 'Navy hang tag with champagne foil', tone: 'navy' } },
  { title: 'Blind embossed tag', kind: 'Tags', picture: { alt: 'Blind embossed ivory tag', tone: 'oat' }, tall: true },
  { title: 'Cotton dust bag', kind: 'Packaging', picture: { alt: 'Printed cotton dust bag', tone: 'sand' } },
  { title: 'Damask size tabs', kind: 'Labels', picture: { alt: 'Woven damask size tabs', tone: 'stone' } },
  { title: 'Rigid gift box', kind: 'Packaging', picture: { alt: 'Rigid box with foil logo', tone: 'taupe' } },
]

export default function CreativeSolutions() {
  useTitle('Creative Solutions')
  const [finish, setFinish] = useState(0)
  const [filter, setFilter] = useState<'All' | Look['kind']>('All')
  const current = finishes[finish]
  const looks = gallery.filter((g) => filter === 'All' || g.kind === filter)

  return (
    <>
      <PageHero
        eyebrow="Creative solutions"
        title={
          <>
            Ideas that become <em>distinctive labels.</em>
          </>
        }
        intro="Custom label and packaging design, developed with your team: from mood board and materials to the approved sample in your hand."
        trail={[{ label: 'Creative Solutions' }]}
        picture={{ src: hangTag, alt: 'Gold foil AIDMA hang tag', position: '50% 55%' }}
        actions={
          <ButtonLink to="/contact?type=product#enquiry" arrow>
            Start a design project
          </ButtonLink>
        }
      />

      {/* Custom design */}
      <section className="wrap section grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-7">
          <SectionHead
            eyebrow="Custom label & packaging design"
            title={
              <>
                Designed around <em>your brand.</em>
              </>
            }
          />
          <div className="lead flex flex-col gap-5" data-reveal>
            <p>Share your brand guidelines, a sketch or simply a feeling. Our designers turn it into labels, tags and packaging that work together as one family.</p>
            <p>We advise on what will look right, feel right and run well in production, so the design you approve is the design you receive.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2" data-reveal-group>
            {['Brand families across labels, tags and packaging', 'Artwork set-up and colour separation', '3D mock-ups and digital proofs', 'Seasonal and capsule collections'].map((t) => (
              <li key={t} className="flex gap-3 border-t border-gold-soft pt-3 text-[15px] text-body">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-red" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div data-wipe className="aspect-[3/4] overflow-hidden">
            <Media picture={{ src: collar, alt: 'Satin label in a collar' }} className="h-full w-full" />
          </div>
          <div data-wipe className="mt-16 aspect-[3/4] overflow-hidden">
            <Media picture={{ src: boxes, alt: 'Branded mailer boxes', position: '30% 40%' }} className="h-full w-full" />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-sand">
        <div className="wrap section">
          <SectionHead
            eyebrow="Product development process"
            title={
              <>
                From brief to bulk, <em>step by step.</em>
              </>
            }
            intro="A clear path with approvals at every stage, so there are no surprises in production."
            className="mb-16"
          />
          <Steps
            steps={[
              { title: 'Brief', text: 'Product, quantities, artwork and timing: by form, email or a call with our UK team.' },
              { title: 'Design', text: 'Concepts, materials and finishes proposed, with digital proofs to review.' },
              { title: 'Sample', text: 'Physical samples made, checked in the UK and sent for your approval.' },
              { title: 'Approve', text: 'You sign off the sample and specification; we lock them for production.' },
              { title: 'Produce & deliver', text: 'Bulk production in our network, inspected and delivered to your factories.' },
            ]}
          />
        </div>
      </section>

      {/* Material selection */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Material selection"
          title={
            <>
              The right material <em>for the job.</em>
            </>
          }
          intro="Comfort, durability, cost and sustainability: we help you balance them, and send swatches to compare."
          className="mb-14"
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {materials.map((m) => (
            <li key={m.name} className="group border border-gold-soft bg-cream transition-colors duration-500 hover:border-gold">
              <span aria-hidden="true" className={`weave block h-28 transition-[height] duration-700 ease-silk group-hover:h-36 ${m.tone}`} />
              <div className="p-7">
                <h3 className="font-serif text-[28px] leading-tight text-navy">{m.name}</h3>
                <ul className="mt-4 grid gap-1.5 text-[15px] text-body">
                  {m.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Printing techniques */}
      <section className="bg-navy text-cream">
        <div className="wrap section">
          <SectionHead
            light
            eyebrow="Printing techniques"
            title={
              <>
                Every method, <em>matched to the artwork.</em>
              </>
            }
            className="mb-14"
          />
          <ol className="grid gap-px border border-navy-line bg-navy-line sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
            {techniques.map((t, i) => (
              <li key={t.name} className="group relative overflow-hidden bg-navy p-8 md:p-10">
                <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-navy-soft transition-transform duration-700 ease-silk group-hover:scale-y-100" />
                <div className="relative">
                  <span className="grid size-11 place-items-center rounded-full border border-gold/70 font-serif text-[17px] italic text-gold-soft">{i + 1}</span>
                  <h3 className="mt-8 font-serif text-[30px] font-light leading-tight">{t.name}</h3>
                  <p className="mt-3 text-mist">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Special finishes: hover a finish to preview it */}
      <section className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <SectionHead
            eyebrow="Special finishes"
            title={
              <>
                The finish people <em>remember.</em>
              </>
            }
            className="mb-10"
          />
          <ul className="border-t border-gold-soft" data-reveal>
            {finishes.map((f, i) => (
              <li key={f.name} className="border-b border-gold-soft">
                <button
                  type="button"
                  onMouseEnter={() => setFinish(i)}
                  onFocus={() => setFinish(i)}
                  onClick={() => setFinish(i)}
                  aria-pressed={finish === i}
                  className="group flex w-full items-baseline gap-6 py-5 text-left"
                >
                  <span className={`font-serif text-[16px] italic transition-colors ${finish === i ? 'text-red' : 'text-gold'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span
                    className={`font-serif text-[clamp(26px,2.8vw,36px)] font-light leading-tight transition-all duration-500 ease-silk ${
                      finish === i ? 'translate-x-3 text-navy italic' : 'text-ink group-hover:translate-x-2'
                    }`}
                  >
                    {f.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:sticky lg:top-32 lg:self-start" data-reveal>
          <div className={`weave relative flex aspect-[4/5] items-center justify-center transition-colors duration-700 ease-silk ${current.swatch}`}>
            <div className="flex aspect-[3/5] w-[46%] flex-col items-center justify-center gap-3 bg-cream/10 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] ring-1 ring-white/20">
              <span className={`font-serif text-[clamp(28px,3vw,40px)] font-light tracking-[0.06em] ${current.ink}`}>AIDMA</span>
              <span className={`text-[10px] uppercase tracking-[0.3em] ${current.ink}`}>UK Ltd</span>
            </div>
            <span aria-hidden="true" className="absolute left-1/2 top-[calc(10%-6px)] size-3 -translate-x-1/2 rounded-full border border-white/40" />
          </div>
          <div key={finish} className="mt-6 animate-rise">
            <p className="font-serif text-[28px] text-navy">{current.name}</p>
            <p className="mt-2 text-body">{current.text}</p>
          </div>
        </div>
      </section>

      <Wave />

      {/* Inspiration gallery */}
      <section id="inspiration" className="wrap section">
        <SectionHead
          eyebrow="Design inspiration"
          title={
            <>
              A gallery of <em>finished ideas.</em>
            </>
          }
          action={
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the gallery">
              {(['All', 'Labels', 'Tags', 'Packaging'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`border px-4 py-2 text-[12px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                    filter === f ? 'border-navy bg-navy text-cream' : 'border-gold-soft text-muted hover:border-navy hover:text-navy'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          }
          className="mb-12"
        />
        <ul key={filter} className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {looks.map((g, i) => (
            <li key={g.title} className="group mb-5 break-inside-avoid" style={{ animation: `rise 0.7s var(--ease-silk) ${i * 0.06}s both` }}>
              <figure className="relative overflow-hidden">
                <Media picture={g.picture} compact className={g.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'} imgClassName="transition-transform duration-[1000ms] ease-silk group-hover:scale-[1.06]" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-navy-deep/80 to-transparent p-5 pt-12 text-cream opacity-0 transition-all duration-500 ease-silk group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-gold-soft">{g.kind}</span>
                  <span className="font-serif text-[24px] leading-tight">{g.title}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* Customisation capabilities */}
      <section className="bg-sand">
        <div className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <SectionHead
            eyebrow="Customisation capabilities"
            title={
              <>
                If you can imagine it, <em>we can sample it.</em>
              </>
            }
          />
          <ul className="grid gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2" data-reveal-group>
            {[
              ['Colour', 'Pantone thread, ink and board matching'],
              ['Shape', 'Custom die-cuts, folds and sizes'],
              ['Texture', 'Boards, weaves and coatings to feel'],
              ['Language', 'Multi-language content and symbols'],
              ['Data', 'Barcodes, QR, sizes and numbering'],
              ['Connectivity', 'NFC, RFID and Digital Product Passports'],
            ].map(([k, v]) => (
              <li key={k} className="bg-cream p-7">
                <p className="font-serif text-[26px] leading-tight text-navy">{k}</p>
                <p className="mt-2 text-[15px] text-body">{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Your vision inspires us. <em>Let’s bring it to life.</em>
          </>
        }
      />
    </>
  )
}
