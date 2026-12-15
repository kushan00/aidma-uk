import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Media } from '../components/ui/Media'
import { Breadcrumbs } from '../components/ui/PageHero'
import { collections, photo } from '../data/pages'
import { useTitle } from '../lib/useTitle'

/**
 * One creative collection, kept simple (client's `inspiration changes.docx`): name and line, one image,
 * the story, its colour palette, and the items and materials. The image is to come from AIDMA.
 */
export default function CollectionDetail() {
  const { slug = '' } = useParams()
  const index = collections.findIndex((c) => c.slug === slug)
  const c = collections[index]
  useTitle(c ? `${c.name} collection` : 'Inspiration')
  if (!c) return <Navigate to="/inspiration#collections" replace />

  const n = (i: number) => String(i + 1).padStart(2, '0')
  const prev = collections[(index - 1 + collections.length) % collections.length]
  const next = collections[(index + 1) % collections.length]
  const story = c.blocks?.find((b) => b.title === 'The story')?.paras ?? []
  const table = c.blocks?.find((b) => b.table)?.table ?? []
  const [head, ...rows] = table
  const sample = `/contact?type=samples&subject=${encodeURIComponent(`${c.name} collection samples`)}#enquiry`

  return (
    <>
      {/* Title and the one image */}
      <section className="hero-paper">
        <div className="wrap pt-12 pb-[clamp(56px,7vw,96px)] md:pt-16">
          <div className="animate-rise">
            <Breadcrumbs trail={[{ label: 'Inspiration', to: '/inspiration' }, { label: 'Creative collections', to: '/inspiration#collections' }, { label: c.name }]} />
          </div>
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
            <div className="flex flex-col gap-6 animate-rise [animation-delay:120ms]">
              <p className="eyebrow">
                Creative collection {n(index)} / {n(collections.length - 1)}
              </p>
              <h1 className="display !text-[clamp(44px,5.2vw,76px)] !leading-[1.04] text-navy">{c.name}</h1>
              <p className="font-serif text-[clamp(22px,2vw,28px)] font-light leading-snug text-crimson">{c.tagline}</p>
              <div className="mt-2 flex flex-wrap gap-4">
                <ButtonLink to={sample} arrow>
                  Request this sample
                </ButtonLink>
                <ButtonLink to="/inspiration#collections" variant="line">
                  All collections
                </ButtonLink>
              </div>
            </div>
            <div className="animate-rise [animation-delay:220ms]">
              <Media picture={{ src: photo(c.hero), alt: `${c.name} collection`, tone: 'oat' }} eager className="aspect-[4/3] shadow-[0_30px_60px_-40px_rgba(31,28,25,0.6)]" />
            </div>
          </div>
        </div>
      </section>

      {/* The story and its colours */}
      <section className="wrap section">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-20">
          <div className="flex flex-col gap-4" data-reveal>
            <span aria-hidden="true" className="h-[2px] w-14 bg-gradient-to-r from-crimson to-gold" />
            <h2 className="title">The story</h2>
          </div>
          <div className="flex flex-col gap-5 text-[17px] leading-[1.8] text-body" data-reveal>
            {story.map((p, i) => (
              <p key={i} className={i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[64px] first-letter:leading-[0.8] first-letter:text-crimson' : ''}>
                {p}
              </p>
            ))}
          </div>
        </div>

        {c.colors?.length ? (
          <div className="mt-16 flex flex-col gap-4" data-reveal>
            <p className="text-[12px] uppercase tracking-[0.18em] text-muted">Colour code</p>
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-3">
              {c.colors.map((col) => (
                <li key={col} className="flex flex-col gap-2">
                  <span className="block aspect-[3/2] rounded-[4px] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]" style={{ background: col }} />
                  <span className="text-[12px] uppercase tracking-[0.12em] text-muted">{col}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {/* Items and materials */}
      {rows.length > 0 && (
        <section className="bg-sand">
          <div className="wrap section flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4 text-center" data-reveal>
              <h2 className="title">Materials and technology</h2>
              <span aria-hidden="true" className="h-[2px] w-12 bg-crimson" />
            </div>
            <div className="w-full max-w-[920px] overflow-hidden rounded-[4px] border border-gold-soft bg-white shadow-[0_24px_50px_-36px_rgba(31,28,25,0.5)]" data-reveal>
              <table className="w-full text-left text-[15px]">
                <thead className="bg-gradient-to-r from-navy to-navy-deep text-cream">
                  <tr>
                    {head.map((h) => (
                      <th key={h} scope="col" className="px-5 py-4 font-serif text-[19px] font-normal">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i} className="border-t border-gold-soft align-top">
                      <th scope="row" className="w-[42%] px-5 py-4 font-medium text-ink">
                        {r[0]}
                      </th>
                      <td className="px-5 py-4 text-body">{r[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Previous and next collection */}
      <nav aria-label="More collections" className="wrap">
        <div className="grid gap-px border-y border-gold-soft bg-gold-soft sm:grid-cols-2">
          {[
            { o: prev, label: 'Previous collection', Icon: ArrowLeft, align: '' },
            { o: next, label: 'Next collection', Icon: ArrowRight, align: 'sm:flex-row-reverse sm:text-right' },
          ].map(({ o, label, Icon, align }) => (
            <Link key={label} to={`/inspiration/${o.slug}`} className={`group flex items-center gap-5 bg-cream py-7 sm:px-6 ${align}`}>
              <Icon size={20} strokeWidth={1.25} className="shrink-0 text-gold transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <span className="flex gap-1" aria-hidden="true">
                {(o.colors ?? []).slice(0, 4).map((col) => (
                  <span key={col} className="h-8 w-2.5 rounded-full" style={{ background: col }} />
                ))}
              </span>
              <span className="flex flex-col">
                <span className="text-[12px] uppercase tracking-[0.16em] text-muted">{label}</span>
                <span className="font-serif text-[24px] leading-tight text-navy">{o.name}</span>
              </span>
            </Link>
          ))}
        </div>
      </nav>

      <CtaBand title={c.closing} primary={{ label: 'Request this sample', to: sample }} secondary={{ label: 'Start a project', to: '/contact?type=product#enquiry' }} />
    </>
  )
}
