import { ArrowRight, BookOpen, Layers, Palette, QrCode, Sparkles, Wand2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import bespoke from '../assets/images/bespoke-design.jpg'
import creativeCollections from '../assets/images/creative-collections.jpg'
import embossedTag from '../assets/images/embossed-a-hang-tag.jpg'
import foilTagDark from '../assets/images/foil-hang-tag-red-dark.jpg'
import hangTag from '../assets/images/hang-tag.jpg'
import flatLay from '../assets/images/inspiration-flat-lay.jpg'
import collar from '../assets/images/label-collar.jpg'
import jacket from '../assets/images/label-jacket.jpg'
import materialsPhoto from '../assets/images/materials-finishes.jpg'
import packagingCompliance from '../assets/images/packaging-compliance.jpg'
import boxes from '../assets/images/packaging-boxes.jpg'
import qrTag from '../assets/images/qr-hang-tag.jpg'
import recycled from '../assets/images/recycled-materials.jpg'
import sustainableTrims from '../assets/images/sustainable-trims.jpg'
import sampleBook from '../assets/images/trend-sample-book.jpg'
import trimsBranded from '../assets/images/trims-branded.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { Steps } from '../components/ui/Steps'
import { Wave } from '../components/ui/Wave'
import type { Picture } from '../data/products'
import { useTitle } from '../lib/useTitle'

/*
 * Inspiration, following section 06 of the approved copy. Use AIDMA-owned or authorised partner imagery
 * and catalogues only; collection and sample book names in [brackets] are placeholders.
 */

const sampleBookLink = '/contact?type=samples&subject=Sample%20book#enquiry'
const projectLink = '/contact?type=product&subject=New%20project#enquiry'

const sections = [
  { id: 'collections', icon: Layers, title: 'Creative Collections' },
  { id: 'materials', icon: Palette, title: 'Materials & Finishes' },
  { id: 'sample-books', icon: BookOpen, title: 'Trend & Sample Books' },
  { id: 'connected', icon: QrCode, title: 'Connected Product Inspiration' },
  { id: 'bespoke', icon: Wand2, title: 'Bespoke Design & Development' },
]

type Kind = 'Labels' | 'Hangtags' | 'Trims' | 'Packaging'
type Look = { title: string; kind: Kind; picture: Picture; tall?: boolean }
const gallery: Look[] = [
  { title: 'Ivory satin brand label', kind: 'Labels', picture: { src: collar, alt: 'Satin AIDMA label in a shirt collar' }, tall: true },
  { title: 'Gold foil on soft white board', kind: 'Hangtags', picture: { src: hangTag, alt: 'Gold foil hang tag on a rust jumper', position: '50% 55%' } },
  { title: 'Ribbed kraft boxes', kind: 'Packaging', picture: { src: boxes, alt: 'Branded kraft boxes', position: '30% 40%' }, tall: true },
  { title: 'Woven label on wool', kind: 'Labels', picture: { src: jacket, alt: 'Woven label inside a wool jacket', position: '50% 40%' } },
  { title: 'Branded patches', kind: 'Trims', picture: { src: trimsBranded, alt: 'Leather, woven and embossed AIDMA patches', position: '8% 50%' } },
  { title: 'Blind embossed tag', kind: 'Hangtags', picture: { src: embossedTag, alt: 'Ivory hang tag with a blind embossed A', position: '45% 50%' }, tall: true },
  { title: 'Navy gift bag and box', kind: 'Packaging', picture: { src: packagingCompliance, alt: 'Navy gift bag with ribbon beside a packaging specification sheet', position: '25% 50%' } },
  { title: 'Coordinated tag and ribbon', kind: 'Hangtags', picture: { src: creativeCollections, alt: 'Coordinated tags, woven label, navy ribbon and gift box', position: '50% 50%' }, tall: true },
  { title: 'Kraft tags and cotton cord', kind: 'Trims', picture: { src: sustainableTrims, alt: 'Kraft and uncoated tags with cotton cord and woven tape', position: '45% 50%' } },
  { title: 'Recycled yarn labels', kind: 'Labels', picture: { src: recycled, alt: 'Navy and ivory labels with recycled fibre and yarn cones', position: '35% 50%' } },
]

/* Each finish zooms the materials photo into the swatch that shows it (x% y% of the photo). */
const finishes = [
  { name: 'Woven textures', text: 'Damask, satin and taffeta weaves, from fine detail to soft, natural sheen.', focus: '22% 22%' },
  { name: 'Speciality papers', text: 'Textured, laid and coloured boards that change how a tag feels in the hand.', focus: '18% 52%' },
  { name: 'Embossing', text: 'A raised or pressed mark with no ink at all: quiet, tactile and elegant.', focus: '66% 42%' },
  { name: 'Foil', text: 'Metallic foil pressed with heat: gold, silver, champagne or copper.', focus: '58% 86%' },
  { name: 'Tactile patches', text: 'Leather, rubber and silicone details that add texture and depth.', focus: '14% 86%' },
  { name: 'Alternative materials', text: 'New and responsible materials, explored for the right application.', focus: '' },
]

const books: { name: string; note: string; picture: Picture }[] = [
  { name: '[Sample book name]', note: 'Woven and printed labels', picture: { src: recycled, alt: 'Woven and printed label samples', position: '30% 50%' } },
  { name: '[Sample book name]', note: 'Hangtags, papers and finishes', picture: { src: foilTagDark, alt: 'Gold foil hang tag on a rust jumper', position: '50% 50%' } },
  { name: '[Sample book name]', note: 'Colour palettes and design directions', picture: { src: sampleBook, alt: 'Open sample book of colour palette swatches', position: '50% 50%' } },
]

export default function Inspiration() {
  useTitle('Inspiration')
  const [finish, setFinish] = useState(0)
  const [filter, setFilter] = useState<'All' | Kind>('All')
  const current = finishes[finish]
  const looks = gallery.filter((g) => filter === 'All' || g.kind === filter)

  return (
    <>
      <PageHero
        eyebrow="Inspiration"
        title={
          <>
            From imagination <em>to brand identity.</em>
          </>
        }
        intro="Every detail tells a story. We bring together creative thinking, material exploration and manufacturing expertise to help brands express their identity through distinctive labels, trims and packaging."
        trail={[{ label: 'Inspiration' }]}
        picture={{ src: flatLay, alt: 'Flat lay of hang tags, labels, ribbon and a gift box on travertine', position: '50% 45%' }}
        actions={
          <>
            <ButtonLink to="#collections" arrow>
              Explore collections
            </ButtonLink>
            <ButtonLink to={sampleBookLink} variant="line">
              Request a sample book
            </ButtonLink>
          </>
        }
      />

      {/* Introduction and section index */}
      <section className="wrap section">
        <p className="max-w-[1080px] font-serif text-[clamp(28px,3.6vw,46px)] font-light leading-[1.16] text-navy" data-reveal>
          Discover fresh ideas for your next collection, from understated textures and refined finishes to bold graphics and <em>intelligent product identification.</em>
        </p>
        <p className="lead mt-8 max-w-[720px]" data-reveal>
          We work with customers and our manufacturing partners to develop concepts that suit the brand, the product and its commercial requirements.
        </p>
        <ul className="mt-14 grid gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2 lg:grid-cols-5" data-reveal-group>
          {sections.map((s, i) => (
            <li key={s.id} className="bg-cream">
              <Link to={`#${s.id}`} className="group flex h-full flex-col gap-6 p-6 transition-colors duration-500 hover:bg-sand">
                <span className="flex items-center justify-between">
                  <s.icon size={22} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                  <span className="font-serif text-[16px] italic text-gold">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span className="mt-auto font-serif text-[23px] leading-tight text-navy">{s.title}</span>
                <ArrowRight size={16} strokeWidth={1.5} className="text-crimson transition-transform duration-500 ease-silk group-hover:translate-x-1.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 01 Creative Collections: photo-led gallery */}
      <section id="collections" className="scroll-mt-24 bg-sand">
        <div className="wrap section">
          <SectionHead
            eyebrow="Creative collections"
            title={
              <>
                Concepts that work <em>together.</em>
              </>
            }
            intro="Explore coordinated labelling, hangtag, trim and packaging concepts for different fashion categories, seasons and brand aesthetics."
            action={
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the gallery">
                {(['All', 'Labels', 'Hangtags', 'Trims', 'Packaging'] as const).map((f) => (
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
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-navy-deep/85 to-transparent p-5 pt-14 text-cream">
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-gold-soft">{g.kind}</span>
                      <span className="font-serif text-[24px] leading-tight">{g.title}</span>
                    </span>
                    <Link
                      to={`/contact?type=product&subject=${encodeURIComponent(`Inspiration: ${g.title}`)}#enquiry`}
                      className="shrink-0 translate-y-1 border border-cream/60 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] opacity-0 transition-all duration-500 ease-silk hover:bg-cream hover:text-navy focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      Enquire
                    </Link>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 Materials & Finishes: hover a finish to preview it */}
      <section id="materials" className="wrap section grid scroll-mt-24 gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <SectionHead
            eyebrow="Materials & finishes"
            title={
              <>
                The finish people <em>remember.</em>
              </>
            }
            intro="Discover possibilities in woven textures, speciality papers, embossing, foil, tactile patches and alternative materials."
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
          <div className="relative aspect-[4/5] overflow-hidden bg-oat">
            <img
              src={materialsPhoto}
              alt="Swatches of woven damask, speciality paper, embossed board, gold foil and leather"
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover transition-transform duration-[1100ms] ease-silk motion-reduce:transition-none"
              style={{ transformOrigin: current.focus || '50% 50%', transform: current.focus ? 'scale(1.9)' : 'scale(1)' }}
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-4 border border-cream/50" />
          </div>
          <div key={finish} className="mt-6 animate-rise">
            <p className="font-serif text-[28px] text-navy">{current.name}</p>
            <p className="mt-2 text-body">{current.text}</p>
          </div>
        </div>
      </section>

      <Wave />

      {/* 03 Trend & Sample Books */}
      <section id="sample-books" className="wrap section scroll-mt-24">
        <SectionHead
          eyebrow="Trend & sample books"
          title={
            <>
              Palettes, directions <em>and samples to hold.</em>
            </>
          }
          intro="Explore curated colour palettes, design directions and sample collections to inspire your next product development."
          action={
            <ButtonLink to={sampleBookLink} variant="line" arrow>
              Request a sample book
            </ButtonLink>
          }
          className="mb-14"
        />
        <ul className="grid gap-6 md:grid-cols-3" data-reveal-group>
          {books.map((b, i) => (
            <li key={i}>
              <Link to={sampleBookLink} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Media picture={b.picture} compact className="h-full w-full" imgClassName="transition-transform duration-[900ms] ease-silk group-hover:scale-[1.05]" />
                  <span aria-hidden="true" className="absolute inset-y-6 left-6 w-px bg-gold/60" />
                </div>
                <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-muted">{b.note}</p>
                <h3 className="mt-1 font-serif text-[28px] font-normal text-ink transition-colors group-hover:text-navy">{b.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 04 Connected Product Inspiration */}
      <section id="connected" className="scroll-mt-24 bg-navy text-cream">
        <div className="wrap section grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-7">
            <SectionHead
              light
              eyebrow="Connected product inspiration"
              title={
                <>
                  Visual identity <em>with digital functionality.</em>
                </>
              }
              intro="Discover how QR codes, RFID and traceability-ready designs can combine visual identity with digital functionality."
            />
            <div data-reveal>
              <ButtonLink to="/innovation-technology" variant="light" arrow>
                Innovation & technology
              </ButtonLink>
            </div>
          </div>
          <div className="flex flex-col gap-px">
          <div data-wipe className="aspect-[16/11] overflow-hidden">
            <Media picture={{ src: qrTag, alt: 'Ivory hang tag with a printed QR code beside a care label', position: '50% 42%' }} className="h-full w-full" />
          </div>
          <ul className="grid gap-px border border-navy-line bg-navy-line sm:grid-cols-3" data-reveal-group>
            {[
              { icon: QrCode, title: 'QR codes', text: 'Designed into the label or tag.' },
              { icon: Sparkles, title: 'RFID', text: 'Intelligent tags and labels.' },
              { icon: Layers, title: 'Traceability-ready', text: 'Ready for Digital Product Passports.' },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-navy p-7">
                <Icon size={22} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                <p className="mt-5 font-serif text-[24px] leading-tight">{title}</p>
                <p className="mt-1 text-[15px] text-mist">{text}</p>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      {/* 05 Bespoke Design & Development */}
      <section id="bespoke" className="wrap section scroll-mt-24">
        <div className="mb-16 grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
          <div className="flex flex-col gap-8">
            <SectionHead
              eyebrow="Bespoke design & development"
              title={
                <>
                  Your brief, <em>ready for production.</em>
                </>
              }
              intro="Share your mood board, artwork or brief. Our team can help translate your ideas into samples and production-ready solutions."
            />
            <div data-reveal>
              <ButtonLink to={projectLink} arrow>
                Start your project
              </ButtonLink>
            </div>
          </div>
          <div data-wipe className="aspect-[5/4] overflow-hidden">
            <Media picture={{ src: bespoke, alt: 'Designer moodboard with hang tag sketches and fabric swatches', position: '50% 40%' }} className="h-full w-full" />
          </div>
        </div>
        <Steps
          steps={[
            { title: 'Share', text: 'Your mood board, artwork or brief.' },
            { title: 'Develop', text: 'Concepts, materials and finishes explored with you.' },
            { title: 'Sample', text: 'Samples made for your review and approval.' },
            { title: 'Produce', text: 'Production-ready solutions, manufactured across our network.' },
          ]}
        />
      </section>

      <CtaBand
        title={
          <>
            Your ideas. Our expertise. <em>Endless possibilities.</em>
          </>
        }
        text="Tell us what you are working on and we will help bring it to life."
        primary={{ label: 'Start your project', to: projectLink }}
        secondary={{ label: 'Request a sample book', to: sampleBookLink }}
      />
    </>
  )
}
