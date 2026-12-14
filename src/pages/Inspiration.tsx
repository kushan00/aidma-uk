import { ArrowRight, BookOpen, Frame, Store } from 'lucide-react'
import { Link } from 'react-router'
import { LinkCards, Slides } from '../components/doc/DocBody'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { collections, getDoc, photo, type DocImage } from '../data/pages'
import { solutions } from '../data/solutions'
import { useTitle } from '../lib/useTitle'

/*
 * Inspiration, laid out like jfzlp.com/solutions/inspiration (content adapted with JFZ's permission):
 * creative partner intro, creative & custom solutions, the twelve creative collections, showrooms & exhibitions.
 */

const visitLink = '/contact?type=samples&subject=Showroom%20visit#enquiry'
const trendBookLink = '/contact?type=samples&subject=Trend%20book#enquiry'

const offers = [
  { icon: BookOpen, title: 'Trend Books', text: 'Seasonal colour, material and design stories from our creative team.', to: trendBookLink, cta: 'Request a trend book' },
  { icon: Store, title: 'Showrooms', text: 'Labels, tags, trims and packaging side by side, to see and touch.', to: '#showrooms', cta: 'Visit a showroom' },
  { icon: Frame, title: 'Exhibitions', text: 'Curated collections presented at our exhibitions and trade events.', to: '#showrooms', cta: 'See our exhibitions' },
]

export default function Inspiration() {
  useTitle('Inspiration')
  const hub = getDoc('inspiration', 'hub')
  const block = (title: string) => hub?.blocks?.find((b) => b.title === title)
  const custom = block('Creative & Custom Solutions')
  const rooms = block('Showrooms & Exhibitions')
  // The showroom photos once each, the first as the large slide.
  const roomPhotos = (rooms?.images ?? []).filter((im, i, all) => all.findIndex((x) => x.src === im.src) === i)
  const explore = solutions.filter((s) => s.slug === 'digital-product-passport' || s.slug === 'rfid-360')

  return (
    <>
      <PageHero
        eyebrow="Inspiration"
        title={
          <>
            Find your <em>inspiration.</em>
          </>
        }
        intro="Trend books, showrooms and creative collections: where your next label, tag or package begins."
        trail={[{ label: 'Inspiration' }]}
        picture={{ src: photo(hub?.hero), alt: 'Creative collection of hang tags and labels' }}
        actions={
          <>
            <ButtonLink to="#collections" arrow>
              Explore the collections
            </ButtonLink>
            <ButtonLink to={visitLink} variant="line">
              Book a showroom visit
            </ButtonLink>
          </>
        }
      />

      {/* A creative partner */}
      <section className="wrap section flex flex-col gap-16">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="flex flex-col gap-6">
            <p className="eyebrow" data-reveal>
              A creative partner
            </p>
            <p className="font-serif text-[clamp(26px,2.6vw,36px)] font-light leading-snug text-navy" data-reveal>
              {hub?.intro.paras?.[0]}
            </p>
          </div>
          <div data-wipe className="aspect-[4/3] overflow-hidden">
            <img src={photo('jfz-photo-hang-tag-03-1024x765.webp')} alt="Printed hang tag with a shaped header card on a navy garment" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
        {hub?.intro.links?.length ? <LinkCards links={hub.intro.links} /> : null}
      </section>

      {/* Creative & custom solutions */}
      <section className="principles relative isolate overflow-hidden">
        <div className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="flex flex-col gap-6">
            <SectionHead
              eyebrow="Creative & custom solutions"
              title={
                <>
                  Beautiful, and <em>intelligent.</em>
                </>
              }
            />
            <div className="flex flex-col gap-4 text-body" data-reveal>
              {custom?.paras?.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ul className="flex flex-col gap-4 self-center" data-reveal-group>
            {offers.map((o, i) => (
              <li key={o.title}>
                <Link to={o.to} className="group flex items-center gap-6 border border-gold-soft bg-cream/80 p-6 transition-colors duration-500 hover:border-gold hover:bg-white">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full border border-gold text-crimson">
                    <o.icon size={22} strokeWidth={1.25} aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex items-baseline gap-3">
                      <span className="font-serif text-[16px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-serif text-[26px] leading-tight text-navy">{o.title}</span>
                    </span>
                    <span className="text-[15px] text-body">{o.text}</span>
                    <span className="mt-1 text-[12px] uppercase tracking-[0.16em] text-crimson">{o.cta}</span>
                  </span>
                  <ArrowRight size={18} strokeWidth={1.25} className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The twelve creative collections */}
      <section id="collections" className="wrap section scroll-mt-24">
        <SectionHead
          eyebrow="Creative collections"
          title={
            <>
              Concepts that work <em>together.</em>
            </>
          }
          intro="Explore coordinated labelling, hangtag, trim and packaging concepts for different fashion categories, seasons and brand aesthetics. Open a collection to see its samples, colours and materials."
          className="mb-14"
        />
        {/* The collections in card view, as on jfzlp.com: photo, number, name and line; each card opens its collection. */}
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" data-reveal-group>
          {collections.map((c, i) => (
            <li key={c.slug}>
              <Link
                to={`/inspiration/${c.slug}`}
                className="group flex h-full flex-col border border-gold-soft bg-white/50 transition-[border-color,box-shadow,transform] duration-500 ease-silk hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_40px_-24px_rgba(31,28,25,0.45)]"
              >
                <span className="relative block aspect-[4/3] overflow-hidden bg-oat">
                  {c.cover && (
                    <img src={photo(c.cover)} alt={`${c.name} collection samples`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.06]" />
                  )}
                </span>
                <span className="flex flex-1 flex-col gap-2 p-6">
                  <span className="font-serif text-[18px] text-gold transition-colors duration-300 group-hover:text-crimson">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif text-[25px] leading-tight text-navy">{c.name}</span>
                  <span className="text-[15px] leading-relaxed text-muted">{c.line}</span>
                  <span className="mt-auto flex items-center gap-2 pt-4 text-[12px] uppercase tracking-[0.16em] text-navy">
                    View collection
                    <ArrowRight size={14} strokeWidth={1.5} className="text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Showrooms & exhibitions */}
      <section id="showrooms" className="scroll-mt-24 bg-sand">
        <div className="wrap section">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
            <div className="flex flex-col gap-6">
              <SectionHead eyebrow="Showrooms & exhibitions" title={rooms?.paras?.[0] ?? 'See, touch and compare.'} />
              <p className="lead" data-reveal>
                {rooms?.paras?.[1]}
              </p>
              <div data-reveal>
                <ButtonLink to={visitLink} arrow>
                  Book a showroom visit
                </ButtonLink>
              </div>
            </div>
            {roomPhotos.length ? (
              <div data-reveal>
                <Slides slides={roomPhotos.map((im): DocImage => ({ ...im, cap: im.cap ?? 'Showroom' }))} />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Explore more */}
      <section className="wrap section">
        <SectionHead eyebrow="Explore more" title={<>Labels that <em>connect.</em></>} className="mb-12" />
        <ul className="grid gap-6 md:grid-cols-2" data-reveal-group>
          {explore.map((s) => (
            <li key={s.slug}>
              <Link to={`/innovation-technology/${s.slug}`} className="group relative block aspect-[16/9] overflow-hidden bg-oat">
                {s.image && <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.04]" />}
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/80 via-ink/40 to-transparent p-7 pt-20 text-cream">
                  <span className="flex flex-col gap-1">
                    <span className="font-serif text-[30px] leading-tight">{s.name}</span>
                    <span className="text-[15px] text-cream/85">{s.line}</span>
                  </span>
                  <ArrowRight size={20} strokeWidth={1.25} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title={hub?.closing}
        text="Tell us about your next collection and our creative team will bring ideas, materials and samples to the table."
        primary={{ label: 'Start a project', to: '/contact?type=product&subject=New%20project#enquiry' }}
        secondary={{ label: 'Request samples', to: '/contact?type=samples#enquiry' }}
      />
    </>
  )
}
