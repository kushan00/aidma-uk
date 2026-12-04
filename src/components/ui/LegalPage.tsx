import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { useLenis } from '../../motion/SmoothScroll'
import { PageHero } from './PageHero'

export type LegalSection = { id: string; title: string; body: ReactNode }

/** Long-form policy page: sticky contents on the left that follows your place in the text. */
export function LegalPage({ eyebrow, title, intro, updated, sections }: { eyebrow: string; title: string; intro: string; updated: string; sections: LegalSection[] }) {
  const [active, setActive] = useState(sections[0]?.id)
  const lenis = useLenis()

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -65% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [sections])

  const jump = (id: string) => (e: MouseEvent) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    const top = el.getBoundingClientRect().top + window.scrollY - 110
    if (lenis) lenis.scrollTo(top, { duration: 1.1 })
    else window.scrollTo({ top, behavior: 'smooth' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <>
      <PageHero compact eyebrow={eyebrow} title={title} intro={intro} trail={[{ label: title }]} />
      <section className="wrap section grid gap-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-32 lg:self-start">
          <p className="mb-4 text-[12px] uppercase tracking-[0.18em] text-muted">On this page</p>
          <ol className="border-l border-gold-soft">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={jump(s.id)}
                  className={`-ml-px block border-l py-2 pl-4 text-[14px] transition-colors duration-300 ${
                    active === s.id ? 'border-navy text-navy' : 'border-transparent text-muted hover:text-navy'
                  }`}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[13px] text-faint">Last updated: {updated}</p>
        </nav>
        <article className="prose-aidma max-w-[760px]">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-32">
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </article>
      </section>
    </>
  )
}
