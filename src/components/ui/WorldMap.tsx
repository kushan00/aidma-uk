import { useEffect, useMemo, useRef, useState } from 'react'
import locationsData from '../../data/locations.json'
import map from '../../data/world-map.json'

type Location = (typeof locationsData.locations)[number]
type Filter = 'all' | 'offices' | 'manufacturing'

/** Marker colour per role: headquarters red, offices light, manufacturing gold. */
const roleColour = (role: string, dark: boolean) => (role === 'hq' ? '#C60504' : role === 'office' ? (dark ? '#F4F0E9' : '#0B1660') : '#C9973A')
const matches = (role: string, f: Filter) => f === 'all' || (f === 'offices' ? role !== 'manufacturing' : role === 'manufacturing')

const locations = locationsData.locations
const pins = map.pins as unknown as Record<string, [number, number]>

/**
 * Dotted world map with AIDMA locations. Gold threads run from the UK headquarters to each location when the
 * map scrolls into view; pins pulse; choosing a pin (hover, focus or tap) shows its card.
 */
export function WorldMap({ dark = true, filters = false }: { dark?: boolean; filters?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  const [active, setActive] = useState<string>('uk')
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const dots = useMemo(
    () => map.dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={0.26} />),
    [],
  )

  const uk = pins.uk
  const shown = locations.filter((l) => matches(l.role, filter))
  const current = locations.find((l) => l.id === active) as Location | undefined
  const pos = current ? pins[current.id] : undefined

  return (
    <div>
      {filters && (
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Show locations">
          {(
            [
              ['all', 'All locations'],
              ['offices', 'Headquarters & offices'],
              ['manufacturing', 'Manufacturing'],
            ] as const
          ).map(([key, text]) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={`border px-4 py-2 text-[12px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                filter === key
                  ? dark
                    ? 'border-gold bg-gold text-navy-deep'
                    : 'border-navy bg-navy text-cream'
                  : dark
                    ? 'border-navy-line text-haze hover:border-gold-soft'
                    : 'border-gold-soft text-muted hover:border-navy hover:text-navy'
              }`}
            >
              {text}
            </button>
          ))}
        </div>
      )}
      <div ref={ref} className="relative">
        <svg viewBox={`0 0 ${map.width} ${map.height}`} className="block h-auto w-full" role="img" aria-label="World map showing the AIDMA UK headquarters, international offices and manufacturing locations">
          <g fill={dark ? '#26307A' : '#D9CFBE'}>{dots}</g>
          {/* Threads from the UK to each partner */}
          <g fill="none" stroke="#C9973A" strokeWidth={0.22} strokeLinecap="round">
            {shown
              .filter((l) => l.id !== 'uk' && pins[l.id])
              .map((l, i) => {
                const [x, y] = pins[l.id]
                const mx = (uk[0] + x) / 2
                const my = Math.min(uk[1], y) - Math.abs(x - uk[0]) * 0.22
                return (
                  <path
                    key={l.id}
                    d={`M${uk[0]} ${uk[1]} Q${mx} ${my} ${x} ${y}`}
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={seen ? 0 : 1}
                    opacity={active === l.id ? 1 : 0.55}
                    style={{ transition: `stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1) ${0.3 + i * 0.12}s, opacity .3s` }}
                  />
                )
              })}
          </g>
          {shown.map((l) => {
            const p = pins[l.id]
            if (!p) return null
            const colour = roleColour(l.role, dark)
            return (
              <g
                key={l.id}
                tabIndex={0}
                role="button"
                aria-label={`${l.name}: ${l.label}`}
                className="cursor-pointer outline-none"
                onMouseEnter={() => setActive(l.id)}
                onFocus={() => setActive(l.id)}
                onClick={() => setActive(l.id)}
              >
                <circle cx={p[0]} cy={p[1]} r={2.4} fill="transparent" />
                <circle cx={p[0]} cy={p[1]} r={1.3} fill={colour} opacity={0.35} className="animate-pulse-ring [transform-box:fill-box] [transform-origin:center]" />
                <circle cx={p[0]} cy={p[1]} r={(l.role === 'hq' ? 0.25 : 0) + (active === l.id ? 1.05 : 0.8)} fill={colour} stroke={dark ? '#0B1660' : '#F4F0E9'} strokeWidth={0.25} style={{ transition: 'r .3s' }} />
              </g>
            )
          })}
        </svg>
        {current && pos && (
          <div
            key={current.id}
            className={`pointer-events-none absolute z-10 hidden w-60 -translate-x-1/2 animate-rise p-4 shadow-[0_20px_40px_-20px_rgb(7_14_69/0.6)] md:block ${
              dark ? 'border border-gold/60 bg-navy-deep text-haze' : 'border border-gold-soft bg-cream text-body'
            }`}
            style={{ left: `${(pos[0] / map.width) * 100}%`, top: `calc(${(pos[1] / map.height) * 100}% + 18px)` }}
          >
            <p className={`flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] ${dark ? 'text-gold-soft' : 'text-gold'}`}>
              <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: roleColour(current.role, dark) }} />
              {current.label}
            </p>
            <p className={`mt-1 font-serif text-[22px] leading-tight ${dark ? 'text-cream' : 'text-navy'}`}>{current.name}</p>
            <p className="mt-1 text-[14px] leading-snug">{current.detail}</p>
          </div>
        )}
      </div>
      {/* On phones the card sits below the map. */}
      {current && (
        <div className={`mt-4 p-4 md:hidden ${dark ? 'border border-navy-line text-haze' : 'border border-gold-soft text-body'}`}>
          <p className={`text-[11px] uppercase tracking-[0.18em] ${dark ? 'text-gold-soft' : 'text-gold'}`}>{current.label}</p>
          <p className={`font-serif text-[22px] ${dark ? 'text-cream' : 'text-navy'}`}>{current.name}</p>
          <p className="text-[14px]">{current.detail}</p>
        </div>
      )}
    </div>
  )
}

export const networkStats = {
  manufacturing: locations.filter((l) => l.role === 'manufacturing').length,
  offices: locations.filter((l) => l.role === 'office').length,
}

/** Small key for the three marker types. */
export function MapLegend({ dark = true }: { dark?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-[13px] ${dark ? 'text-dusk' : 'text-muted'}`}>
      {[
        ['hq', 'Global headquarters'],
        ['office', 'International offices'],
        ['manufacturing', 'Manufacturing locations'],
      ].map(([role, label]) => (
        <li key={role} className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full" style={{ background: roleColour(role, dark) }} />
          {label}
        </li>
      ))}
    </ul>
  )
}
