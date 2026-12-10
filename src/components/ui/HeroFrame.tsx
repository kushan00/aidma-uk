import type { ReactNode } from 'react'

/*
 * Shared pieces of the page heroes (see the approved hero mockup):
 * warm paper on the left, a photo cut on a diagonal on the right and a gold hairline below.
 * (The gold edge on the diagonal and the satin waves were removed at AIDMA's request.)
 */

/** Diagonal on wide screens, a gentle slope along the top on phones. */
// The photo grows with the screen but stops short of the 1320px copy column on very wide screens.
const cut = 'lg:absolute lg:inset-y-0 lg:right-0 lg:left-auto lg:w-[min(59%,calc(50%_+_90px))] [clip-path:polygon(0_9%,100%_0,100%_100%,0_100%)] lg:[clip-path:polygon(23%_0,100%_0,100%_100%,0_100%)]'

/** The photo area. Children fill it (an image, or a stack of slides). */
export function HeroPhoto({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className} lg:static`}>
      <div className={`relative h-full w-full overflow-hidden ${cut}`}>{children}</div>
    </div>
  )
}

/** Gold hairline that closes every hero. */
export function HeroRule() {
  return <div aria-hidden="true" className="relative z-10 h-px bg-gold/70" />
}
