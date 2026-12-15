import type { ReactNode } from 'react'
import { noStop } from '../../lib/noStop'

type Props = {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  action?: ReactNode
  light?: boolean
  center?: boolean
  className?: string
}

/** Eyebrow, serif title and optional intro, with an optional link aligned to the right. */
export function SectionHead({ eyebrow, title, intro, action, light, center, className = '' }: Props) {
  return (
    <div
      className={`flex flex-wrap content-start items-end justify-between gap-x-10 gap-y-6 ${center ? 'flex-col items-center text-center' : ''} ${className}`}
    >
      <div className={`flex max-w-[720px] flex-col gap-5 ${center ? 'items-center' : ''}`} data-reveal>
        {eyebrow && <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</p>}
        <h2 className={`title ${light ? '!text-cream' : ''}`}>{noStop(title)}</h2>
        {intro && <div className={`lead max-w-[620px] ${light ? '!text-mist' : ''}`}>{intro}</div>}
      </div>
      {action && <div data-reveal>{action}</div>}
    </div>
  )
}
