import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import { SectionHead } from '../ui/SectionHead'
import { aidma } from '../../data/site'

/**
 * Home page: what the name AIDMA stands for, told as a journey from a first glance to a purchase.
 * (The About page tells the same five principles as opening panels.)
 */
export function AidmaMeaning() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-cream">
      {/* The name itself, very large and faint, behind the section */}
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-[0.18em] right-[-0.04em] -z-10 select-none font-serif text-[clamp(150px,30vw,440px)] font-light leading-none tracking-[-0.02em] text-white/[0.035]">
        AIDMA
      </span>

      <div className="wrap section">
        <SectionHead
          light
          className="mb-14 lg:mb-20"
          eyebrow="The meaning behind our name"
          title={
            <>
              Five principles, <em>one name.</em>
            </>
          }
          intro="Our name, AIDMA, comes from five fundamental marketing principles: the journey a customer takes from a first glance to a purchase. Every label, tag and box we make is designed to move them along it."
          action={
            <ButtonLink to="/about" variant="ghost-light" arrow>
              About AIDMA
            </ButtonLink>
          }
        />

        <ol className="grid lg:grid-cols-5" data-reveal-group>
          {aidma.map((a, i) => {
            const last = i === aidma.length - 1
            return (
              <li key={a.word} className="group flex gap-6 border-t border-navy-line py-7 lg:flex-col lg:gap-0 lg:border-t-0 lg:py-0">
                <span
                  aria-hidden="true"
                  className="w-[64px] shrink-0 font-serif text-[76px] font-light leading-[0.8] text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_var(--color-gold)] group-hover:text-gold lg:w-auto lg:text-[clamp(104px,10vw,150px)]"
                >
                  {a.letter}
                </span>

                <span className="flex flex-col">
                  {/* The journey line: one stretch per principle, so it runs on as the steps appear */}
                  <span aria-hidden="true" className="relative my-7 hidden h-3 items-center lg:flex">
                    <span className={`absolute left-0 top-1/2 h-px bg-gold/45 ${last ? 'right-[calc(100%-12px)]' : 'right-0'}`} />
                    <span className={`relative size-3 rounded-full border transition-colors duration-500 ${last ? 'border-crimson bg-crimson' : 'border-gold bg-navy group-hover:bg-gold'}`} />
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-serif text-[15px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="text-[13px] font-medium uppercase tracking-[0.2em] text-cream">{a.word}</h3>
                  </span>
                  <p className="mt-3 max-w-[260px] font-serif text-[21px] leading-snug text-mist/80 transition-colors duration-500 group-hover:text-cream lg:pr-6">{a.meaning}</p>
                </span>
              </li>
            )
          })}
        </ol>

        <p aria-hidden="true" className="mt-12 hidden items-center gap-4 text-[12px] uppercase tracking-[0.2em] text-gold-soft lg:flex">
          First glance
          <span className="h-px flex-1 bg-navy-line" />
          <ArrowRight size={14} strokeWidth={1.5} />
          Purchase
        </p>
      </div>
    </section>
  )
}
