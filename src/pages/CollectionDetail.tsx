import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { DocBody } from '../components/doc/DocBody'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { PageHero } from '../components/ui/PageHero'
import { Rail } from '../components/ui/Rail'
import { SectionHead } from '../components/ui/SectionHead'
import { collections, photo } from '../data/pages'
import { useTitle } from '../lib/useTitle'

/** One creative collection (Celestial, Ajrakh…): its story, samples and materials, from data/pages. */
export default function CollectionDetail() {
  const { slug = '' } = useParams()
  const index = collections.findIndex((c) => c.slug === slug)
  const c = collections[index]
  useTitle(c ? `${c.name} collection` : 'Inspiration')
  if (!c) return <Navigate to="/inspiration#collections" replace />

  const n = (i: number) => String(i + 1).padStart(2, '0')
  const prev = collections[(index - 1 + collections.length) % collections.length]
  const next = collections[(index + 1) % collections.length]
  const story = c.blocks?.find((b) => b.title === 'The story')
  const sample = `/contact?type=samples&subject=${encodeURIComponent(`${c.name} collection samples`)}#enquiry`

  return (
    <>
      <PageHero
        eyebrow={`Creative collection ${n(index)} / ${n(collections.length - 1)}`}
        title={c.name}
        intro={c.tagline}
        trail={[{ label: 'Inspiration', to: '/inspiration' }, { label: c.name }]}
        picture={{ src: photo(c.hero), alt: `${c.name} collection` }}
        actions={
          <>
            <ButtonLink to={sample} arrow>
              Request this sample
            </ButtonLink>
            <ButtonLink to="/inspiration#collections" variant="line">
              All collections
            </ButtonLink>
          </>
        }
      />

      {/* The story: the collection's line, then its text */}
      {story && (
        <section className="wrap section grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="flex flex-col gap-6 border-l-2 border-crimson pl-6 lg:pl-8">
            <p className="eyebrow" data-reveal>
              The story
            </p>
            <p className="font-serif text-[clamp(32px,3.4vw,48px)] font-light leading-[1.1] text-navy" data-reveal>
              <em>{c.tagline}</em>
            </p>
          </div>
          <div className="flex flex-col gap-4 self-end">
            <div className="flex flex-col gap-4 lead" data-reveal>
              {story.paras?.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <DocBody doc={c} enquiry={sample} skip={['The story']} />

      {/* Previous and next collection */}
      <nav aria-label="More collections" className="wrap">
        <div className="grid gap-px border-y border-gold-soft bg-gold-soft sm:grid-cols-2">
        {[
          { c: prev, label: 'Previous collection', icon: ArrowLeft, align: '' },
          { c: next, label: 'Next collection', icon: ArrowRight, align: 'sm:flex-row-reverse sm:text-right' },
        ].map(({ c: o, label, icon: Icon, align }) => (
          <Link key={label} to={`/inspiration/${o.slug}`} className={`group flex items-center gap-5 bg-cream py-7 sm:px-6 ${align}`}>
            <Icon size={20} strokeWidth={1.25} className="shrink-0 text-gold" aria-hidden="true" />
            <span className="size-16 shrink-0 overflow-hidden bg-oat">
              {o.cover && <img src={photo(o.cover)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />}
            </span>
            <span className="flex flex-col">
              <span className="text-[12px] uppercase tracking-[0.16em] text-muted">{label}</span>
              <span className="font-serif text-[24px] leading-tight text-navy">{o.name}</span>
            </span>
          </Link>
        ))}
        </div>
      </nav>

      {/* The other collections */}
      <section className="py-[clamp(80px,10vw,128px)]">
        <Rail
          label="Creative collections"
          speed={30}
          itemClass="w-[64vw] sm:w-[280px]"
          head={<SectionHead eyebrow="Creative collections" title={<>More <em>collections.</em></>} />}
        >
          {collections
            .filter((o) => o.slug !== c.slug)
            .map((o) => (
              <Link key={o.slug} to={`/inspiration/${o.slug}`} className="group block">
                <span className="block aspect-[4/3] overflow-hidden bg-oat">
                  {o.cover && <img src={photo(o.cover)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.05]" />}
                </span>
                <span className="mt-4 block font-serif text-[22px] leading-tight text-navy">{o.name}</span>
                <span className="mt-1 block text-[14px] text-muted">{o.line}</span>
              </Link>
            ))}
        </Rail>
      </section>

      <CtaBand title={c.closing} primary={{ label: 'Request this sample', to: sample }} secondary={{ label: 'Start a project', to: '/contact?type=product#enquiry' }} />
    </>
  )
}
