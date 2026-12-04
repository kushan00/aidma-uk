import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Picture } from '../../data/products'
import { Media } from './Media'

export type Crumb = { label: string; to?: string }

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted">
        <li>
          <Link to="/" className="transition-colors hover:text-navy">
            Home
          </Link>
        </li>
        {trail.map((c) => (
          <li key={c.label} className="flex items-center gap-2">
            <ChevronRight size={13} strokeWidth={1.5} aria-hidden="true" className="text-gold" />
            {c.to ? (
              <Link to={c.to} className="transition-colors hover:text-navy">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

type Props = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  trail: Crumb[]
  picture?: Picture
  actions?: ReactNode
  /** Short header for form pages: no large photo, so the form comes first. */
  compact?: boolean
}

/**
 * Inner page header: copy on the left, a photo on the right cut on a diagonal,
 * with a slow Ken Burns zoom and a frosted band along the cut.
 */
export function PageHero({ eyebrow, title, intro, trail, picture, actions, compact }: Props) {
  if (compact || !picture) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-sand via-cream to-cream">
        <div className="wrap pb-14 pt-12 md:pb-20 md:pt-16">
          <div className="animate-rise">
            <Breadcrumbs trail={trail} />
          </div>
          <p className="eyebrow animate-rise [animation-delay:80ms]">{eyebrow}</p>
          <h1 className="display mt-6 max-w-[16ch] animate-rise [animation-delay:160ms]">{title}</h1>
          {intro && <div className="lead mt-6 max-w-[600px] animate-rise [animation-delay:240ms]">{intro}</div>}
          {actions && <div className="mt-9 flex flex-wrap gap-4 animate-rise [animation-delay:320ms]">{actions}</div>}
        </div>
        <div aria-hidden="true" className="h-px bg-gold-soft" />
      </section>
    )
  }

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-sand via-cream to-cream">
      {/* Photo: below the copy on phones, cut on a diagonal on wide screens. */}
      <div className="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[56%] lg:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
        <Media picture={picture} eager className="h-full w-full" imgClassName="animate-kenburns" />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-[26%] bg-gradient-to-r from-cream/50 via-cream/20 to-transparent backdrop-blur-[2px] lg:block lg:[clip-path:polygon(70%_0,100%_0,30%_100%,0_100%)]"
        />
      </div>
      <div className="wrap relative pb-16 pt-12 lg:flex lg:min-h-[560px] lg:items-center lg:py-24">
        <div className="lg:max-w-[46%]">
          <div className="animate-rise">
            <Breadcrumbs trail={trail} />
          </div>
          <p className="eyebrow animate-rise [animation-delay:80ms]">{eyebrow}</p>
          <h1 className="display mt-6 animate-rise [animation-delay:160ms]">{title}</h1>
          {intro && <div className="lead mt-6 max-w-[520px] animate-rise [animation-delay:240ms]">{intro}</div>}
          {actions && <div className="mt-9 flex flex-wrap gap-4 animate-rise [animation-delay:320ms]">{actions}</div>}
        </div>
      </div>
      <div aria-hidden="true" className="relative h-px bg-gold-soft" />
    </section>
  )
}
