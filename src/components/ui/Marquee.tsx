import { Children, type CSSProperties, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Seconds for one full loop. */
  duration?: number
  reverse?: boolean
  pauseOnHover?: boolean
  className?: string
  itemClass?: string
  label?: string
}

/**
 * A continuous strip (words or logos) that loops forever with soft faded edges.
 * Pure CSS: the list is drawn twice and slides by half its width.
 */
export function Marquee({ children, duration = 40, reverse, pauseOnHover = true, className = '', itemClass = '', label }: Props) {
  const items = Children.toArray(children)
  const list = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={i} className={`shrink-0 ${itemClass}`}>
          {item}
        </li>
      ))}
    </ul>
  )
  return (
    <div
      className={`group relative overflow-hidden ${className}`}
      aria-label={label}
      role={label ? 'region' : undefined}
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
      }}
    >
      <div
        className={`flex w-max animate-marquee ${pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''}`}
        style={{ '--marquee-duration': `${duration}s`, animationDirection: reverse ? 'reverse' : undefined } as CSSProperties}
      >
        {list(false)}
        {list(true)}
      </div>
    </div>
  )
}
