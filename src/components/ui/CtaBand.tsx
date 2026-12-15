import type { ReactNode } from 'react'
import { ButtonLink } from './Button'
import { noStop } from '../../lib/noStop'

type Props = {
  title?: ReactNode
  text?: string
  primary?: { label: string; to: string }
  secondary?: { label: string; to: string }
}

/** Closing call to action, on every page: navy card with drawn gold threads. */
export function CtaBand({
  title = (
    <>
      Your brand. Our expertise. <em>Shared success.</em>
    </>
  ),
  text = 'Partner with AIDMA to discover innovative labelling, packaging and manufacturing solutions tailored to your business.',
  primary = { label: 'Contact us', to: '/contact#enquiry' },
  secondary = { label: 'Discuss your product requirements', to: '/contact?type=product#enquiry' },
}: Props) {
  return (
    <section className="section-sm">
      <div className="wrap">
        <div className="relative isolate overflow-hidden bg-navy px-6 py-16 text-center md:px-16 md:py-24" data-reveal>
          <svg aria-hidden="true" data-draw viewBox="0 0 1200 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 h-full w-full">
            <path d="M-20 330 C 240 250, 420 400, 700 300 S 1100 140, 1240 200" fill="none" stroke="#C9973A" strokeWidth="1" opacity="0.7" vectorEffect="non-scaling-stroke" />
            <path d="M-20 360 C 260 290, 460 420, 720 330 S 1120 190, 1240 240" fill="none" stroke="#D9BE86" strokeWidth="1" opacity="0.35" vectorEffect="non-scaling-stroke" />
            <path d="M-20 80 C 200 140, 380 20, 640 90 S 1040 60, 1240 20" fill="none" stroke="#C60504" strokeWidth="1" opacity="0.35" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="mx-auto flex max-w-[820px] flex-col items-center gap-7">
            <h2 className="font-serif text-[clamp(40px,5.4vw,68px)] font-light leading-[1.04] text-cream">{noStop(title)}</h2>
            <p className="lead max-w-[520px] !text-mist">{text}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-4">
              <ButtonLink to={primary.to} variant="light" arrow>
                {primary.label}
              </ButtonLink>
              <ButtonLink to={secondary.to} variant="ghost-light">
                {secondary.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
