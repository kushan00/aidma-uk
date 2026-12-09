import type { ReactNode } from 'react'

/*
 * Shared pieces of the page heroes (see the approved hero mockup):
 * warm paper on the left, a photo cut on a diagonal on the right with a metallic
 * gold edge, soft satin waves along the bottom left and a gold hairline below.
 */

/** Diagonal on wide screens, a gentle slope along the top on phones. */
// The photo grows with the screen but stops short of the 1320px copy column on very wide screens.
const cut = 'lg:absolute lg:inset-y-0 lg:right-0 lg:left-auto lg:w-[min(59%,calc(50%_+_90px))] [clip-path:polygon(0_9%,100%_0,100%_100%,0_100%)] lg:[clip-path:polygon(23%_0,100%_0,100%_100%,0_100%)]'

/**
 * The photo area. Children fill it (an image, or a stack of slides).
 * A copy of the shape, nudged left (up on phones) and filled with gold, shows as the edge.
 */
export function HeroPhoto({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className} lg:static`}>
      <div aria-hidden="true" className={`gold-foil absolute inset-0 -translate-y-[6px] lg:translate-y-0 lg:-translate-x-[10px] ${cut}`} />
      <div className={`relative h-full w-full overflow-hidden ${cut}`}>{children}</div>
    </div>
  )
}

/** Layers of satin along the bottom of the hero. */
export function SilkWaves({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 800 170" preserveAspectRatio="none" className={`pointer-events-none absolute bottom-0 left-0 ${className}`}>
      <defs>
        <linearGradient id="silk-back" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#e6c9a4" />
          <stop offset="0.45" stopColor="#efdcc3" />
          <stop offset="1" stopColor="#f6e7d4" />
        </linearGradient>
        <linearGradient id="silk-mid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3e3cd" />
          <stop offset="0.35" stopColor="#e9d0ae" />
          <stop offset="0.7" stopColor="#f2e0c8" />
          <stop offset="1" stopColor="#ead4b5" />
        </linearGradient>
        <linearGradient id="silk-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8ebda" />
          <stop offset="1" stopColor="#f1dfc8" />
        </linearGradient>
      </defs>
      {/* Back sheet: falls from the left edge into the middle. */}
      <path d="M0 28 C 120 22, 230 70, 330 118 S 520 170, 640 150 S 760 118, 800 110 V170 H0 Z" fill="url(#silk-back)" />
      {/* Middle fold: rises again towards the photo. */}
      <path d="M0 92 C 140 84, 250 128, 380 150 C 500 168, 600 104, 690 78 C 740 64, 780 62, 800 64 V170 H0 Z" fill="url(#silk-mid)" opacity="0.9" />
      {/* Front sheet */}
      <path d="M0 132 C 160 118, 300 160, 450 166 C 600 172, 700 140, 800 132 V170 H0 Z" fill="url(#silk-front)" />
      {/* Light catching the folds */}
      <path d="M0 30 C 120 24, 230 72, 330 120" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <path d="M380 150 C 500 168, 600 104, 690 78 C 740 64, 780 62, 800 64" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Gold hairline that closes every hero. */
export function HeroRule() {
  return <div aria-hidden="true" className="relative z-10 h-px bg-gold/70" />
}
