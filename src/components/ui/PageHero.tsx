import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Picture } from '../../data/products'
import { HeroPhoto, HeroRule, SilkWaves } from './HeroFrame'
import { Media } from './Media'

export type Crumb = { label: string; to?: string }

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] text-midnight/85">
        <li>
          <Link to="/" className="transition-colors hover:text-crimson">
            Home
          </Link>
        </li>
        {trail.map((c) => (
          <li key={c.label} className="flex items-center gap-2.5">
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" className="text-gold" />
            {c.to ? (
              <Link to={c.to} className="transition-colors hover:text-crimson">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-midnight">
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

function Copy({ eyebrow, title, intro, trail, actions, compact }: Omit<Props, 'picture'>) {
  return (
    <>
      <div className="animate-rise">
        <Breadcrumbs trail={trail} />
      </div>
      <p className="eyebrow !text-midnight animate-rise [animation-delay:80ms]">{eyebrow}</p>
      <h1 className={`display mt-6 !text-[clamp(44px,5.2vw,76px)] !leading-[1.04] !text-midnight animate-rise [animation-delay:160ms] ${compact ? 'max-w-[16ch]' : ''}`}>
        {title}
      </h1>
      {intro && <div className={`lead mt-7 animate-rise [animation-delay:240ms] ${compact ? 'max-w-[600px]' : 'max-w-[540px]'}`}>{intro}</div>}
      {actions && <div className="mt-9 flex flex-wrap items-center gap-5 animate-rise [animation-delay:320ms]">{actions}</div>}
    </>
  )
}

/**
 * Inner page header, as in the approved mockup: warm paper with satin waves on the left,
 * a photo cut on a diagonal with a gold edge on the right (slow Ken Burns zoom), gold hairline below.
 */
export function PageHero(props: Props) {
  const { picture, compact } = props

  if (compact || !picture) {
    return (
      <section className="hero-paper relative isolate overflow-hidden">
        <SilkWaves className="-z-10 h-[110px] w-full opacity-80 md:h-[130px]" />
        <div className="wrap pb-24 pt-12 md:pb-28 md:pt-16">
          <Copy {...props} compact />
        </div>
        <HeroRule />
      </section>
    )
  }

  return (
    <section className="hero-paper relative isolate overflow-hidden">
      <SilkWaves className="-z-10 hidden h-[150px] w-[50%] lg:block" />
      <div className="wrap relative pb-12 pt-12 lg:flex lg:min-h-[580px] lg:items-center lg:pb-32 lg:pt-20">
        <div className="lg:max-w-[40%] xl:max-w-[42%]">
          <Copy {...props} />
        </div>
      </div>
      <HeroPhoto className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto">
        <Media picture={picture} eager className="h-full w-full" imgClassName="animate-kenburns" />
      </HeroPhoto>
      <HeroRule />
    </section>
  )
}
