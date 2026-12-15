/*
 * Soft, natural decorations for light panels (the "From thread to tag" line and "Design it yourself"):
 * a blurred leaf shadow that sways slowly, and a cream fabric drape. Purely decorative.
 */

/** A sprig of leaves, drawn as a soft shadow falling on the panel. */
export function LeafShadow({ className = '' }: { className?: string }) {
  const leaves = [
    [60, 40, -30],
    [110, 70, -10],
    [150, 120, 15],
    [95, 135, -40],
    [185, 170, 25],
    [140, 200, -20],
    [215, 225, 35],
    [175, 255, -5],
  ]
  return (
    <svg aria-hidden="true" viewBox="0 0 280 300" className={`nature-sway pointer-events-none ${className}`}>
      <defs>
        <filter id="leaf-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <linearGradient id="leaf-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6f7d4c" />
          <stop offset="1" stopColor="#3f4a2c" />
        </linearGradient>
      </defs>
      <g filter="url(#leaf-blur)" fill="url(#leaf-fill)">
        <path d="M0 0 C 70 60 150 150 240 290" stroke="#4a5533" strokeWidth={5} fill="none" />
        {leaves.map(([x, y, r], i) => (
          <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d="M0 0 C 18 -22 52 -26 74 -6 C 52 12 20 16 0 0 Z" />
        ))}
      </g>
    </svg>
  )
}

/** Folds of cream linen, for a corner of a panel. */
export function FabricDrape({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 260" preserveAspectRatio="none" className={`pointer-events-none ${className}`}>
      <defs>
        <linearGradient id="drape-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3ead9" />
          <stop offset="0.55" stopColor="#e4d4b8" />
          <stop offset="1" stopColor="#cdb791" />
        </linearGradient>
        <linearGradient id="drape-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf5ea" />
          <stop offset="1" stopColor="#e2d1b2" />
        </linearGradient>
        <filter id="drape-soft">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>
      <path d="M0 120 C 90 60 170 150 260 110 S 430 40 520 90 V260 H0 Z" fill="url(#drape-a)" />
      <path d="M0 170 C 110 120 190 200 300 160 S 450 110 520 150 V260 H0 Z" fill="url(#drape-b)" />
      <g filter="url(#drape-soft)" fill="none" strokeLinecap="round">
        <path d="M30 200 C 120 160 200 220 300 186" stroke="#c8b08a" strokeOpacity={0.55} strokeWidth={3} />
        <path d="M80 236 C 170 200 260 250 380 210" stroke="#c8b08a" strokeOpacity={0.45} strokeWidth={2.5} />
        <path d="M220 140 C 300 110 380 150 470 118" stroke="#fffaf0" strokeOpacity={0.8} strokeWidth={3} />
      </g>
    </svg>
  )
}
