/** The gold thread between sections: draws itself from left to right as it scrolls into view. */
export function Wave({ flip, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative h-[clamp(34px,5.5vw,78px)] ${className}`}>
      <svg
        data-draw
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
      >
        <path d="M0 66C260 102 520 74 760 46S1220 8 1440 40" fill="none" stroke="#C60504" strokeWidth="1" opacity="0.18" vectorEffect="non-scaling-stroke" />
        <path d="M0 52C240 100 500 84 760 52S1210 0 1440 24" fill="none" stroke="#C9973A" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
