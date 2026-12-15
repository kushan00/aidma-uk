import { ArrowRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { DocBody } from '../components/doc/DocBody'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Faq } from '../components/ui/Faq'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { Media } from '../components/ui/Media'
import { getDoc } from '../data/pages'
import { solutions } from '../data/solutions'
import { useTitle } from '../lib/useTitle'

/** One Innovation & Technology solution (Digital Product Passport, RFID 360°, NFC…), from data/pages. */
export default function SolutionDetail() {
  const { slug = '' } = useParams()
  const doc = getDoc('solution', slug)
  useTitle(doc?.name ?? 'Innovation & Technology')
  if (!doc) return <Navigate to="/innovation-technology" replace />

  const enquiry = `/contact?type=product&subject=${encodeURIComponent(doc.name)}#enquiry`
  const others = solutions.filter((s) => s.slug !== slug)

  return (
    <>
      <PageHero
        eyebrow="Innovation & technology"
        title={doc.name}
        intro={doc.tagline}
        trail={[{ label: 'Innovation & Technology', to: '/innovation-technology' }, { label: doc.name }]}
        picture={{ src: solutions.find((s) => s.slug === slug)?.image, alt: doc.name, tone: 'oat' }}
        actions={
          <>
            <ButtonLink to={enquiry} arrow>
              Talk to our team
            </ButtonLink>
            <ButtonLink to="/innovation-technology" variant="line">
              All solutions
            </ButtonLink>
          </>
        }
      />

      <DocBody doc={doc} enquiry={enquiry} />

      {doc.faqs?.length ? (
        <section className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <SectionHead eyebrow="Questions" title={<>Frequently asked <em>questions.</em></>} />
          <Faq items={doc.faqs} />
        </section>
      ) : null}

      {/* The other solutions */}
      <section className="bg-sand">
        <div className="wrap section">
          <SectionHead eyebrow="Innovation & technology" title={<>More <em>solutions.</em></>} className="mb-12" />
          <ul className="grid gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
            {others.map((s) => (
              <li key={s.slug}>
                <Link to={`/innovation-technology/${s.slug}`} className="group flex h-full items-center gap-5 bg-cream p-5 transition-colors duration-500 hover:bg-white">
                  <span className="size-20 shrink-0 overflow-hidden bg-oat">
                    <Media picture={{ src: s.image, alt: s.name, tone: 'oat' }} bare className="h-full w-full" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-serif text-[22px] leading-tight text-navy">{s.name}</span>
                    <span className="text-[14px] text-muted">{s.line}</span>
                  </span>
                  <ArrowRight size={18} strokeWidth={1.25} className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={doc.closing} primary={{ label: 'Talk to our team', to: enquiry }} secondary={{ label: 'Contact us', to: '/contact#enquiry' }} />
    </>
  )
}
