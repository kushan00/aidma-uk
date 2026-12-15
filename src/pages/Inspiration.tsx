import { ArrowRight, BookOpen, Layers, Palette, QrCode, Sparkles, Wand2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import bespoke from '../assets/images/bespoke-design.jpg'
import foilTagDark from '../assets/images/foil-hang-tag-red-dark.jpg'
import materialsPhoto from '../assets/images/materials-finishes.jpg'
import qrTag from '../assets/images/qr-hang-tag.jpg'
import recycled from '../assets/images/recycled-materials.jpg'
import sampleBook from '../assets/images/trend-sample-book.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { Steps } from '../components/ui/Steps'
import type { Picture } from '../data/products'
import { collections, photo } from '../data/pages'
import { useTitle } from '../lib/useTitle'

/*
 * Inspiration, following section 06 of the approved copy and the client's `inspiration changes.docx`:
 * our own layout, with the twelve creative collections as cards (each opens its story page).
 * Collection images are to come from AIDMA; sample book names in [brackets] are placeholders.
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
  const current = finishes[finish]

  return (
    <>
      <PageHero
        eyebrow="Inspiration"
        title={
          <>
            From imagination <em>to brand identity.</em>
          </>
        }
        intro="Every detail tells a story. At AIDMA, we bring together creative thinking, material exploration and manufacturing expertise to help brands express their identity through distinctive labels, trims and packaging."
        trail={[{ label: 'Inspiration' }]}
        picture={{ src: photo('labels-tags-flat-lay'), alt: 'AIDMA hang tags, woven labels, care labels and size tabs laid out together' }}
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
          Discover fresh ideas for your next collection, from understated textures and refined finishes to bold graphics and <em>intelligent product identification</em>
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
                  <span className="font-serif text-[16px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span className="mt-auto font-serif text-[23px] leading-tight text-navy">{s.title}</span>
                <ArrowRight size={16} strokeWidth={1.5} className="text-crimson transition-transform duration-500 ease-silk group-hover:translate-x-1.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 01 Creative Collections: the twelve stories as cards; each opens its story page */}
      <section id="collections" className="scroll-mt-24 bg-sand">
        <div className="wrap section">
          <SectionHead
            eyebrow="Creative collections"
            title="Concepts that work together"
            intro="Explore coordinated labelling, hangtag, trim and packaging concepts for different fashion categories, seasons and brand aesthetics."
            className="mb-12"
          />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
            {collections.map((c, i) => (
              <li key={c.slug}>
                <Link
                  to={`/inspiration/${c.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[4px] bg-navy shadow-[0_14px_30px_-22px_rgba(11,22,96,0.7)] transition-[transform,box-shadow] duration-500 ease-silk hover:-translate-y-1.5 hover:shadow-[0_26px_44px_-24px_rgba(11,22,96,0.75)]"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Media
                      picture={{ src: photo(c.cover), alt: `${c.name} collection`, tone: 'oat' }}
                      compact
                      className="h-full w-full"
                      imgClassName="transition-transform duration-[900ms] ease-silk group-hover:scale-[1.06]"
                    />
                    <span className="absolute top-3 left-3 grid size-9 place-items-center rounded-full bg-cream font-serif text-[15px] text-crimson shadow-sm">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="relative flex flex-1 flex-col gap-2 bg-gradient-to-br from-navy to-navy-deep p-5 pb-4 text-cream">
                    <span aria-hidden="true" className="absolute inset-x-5 top-0 h-px bg-gold/60" />
                    <span className="font-serif text-[23px] leading-tight">{c.name}</span>
                    <span className="text-[14px] leading-snug text-mist">{c.line}</span>
                    <span className="mt-auto flex items-center justify-between pt-4">
                      <span className="flex gap-1" aria-hidden="true">
                        {(c.colors ?? []).slice(0, 5).map((col) => (
                          <span key={col} className="size-3 rounded-full ring-1 ring-cream/30" style={{ background: col }} />
                        ))}
                      </span>
                      <span className="grid size-8 place-items-center rounded-full border border-gold/70 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                        <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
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
                  <span className={`font-serif text-[16px] transition-colors ${finish === i ? 'text-red' : 'text-gold'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span
                    className={`font-serif text-[clamp(26px,2.8vw,36px)] font-light leading-tight transition-all duration-500 ease-silk ${
                      finish === i ? 'translate-x-3 text-navy ' : 'text-ink group-hover:translate-x-2'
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
