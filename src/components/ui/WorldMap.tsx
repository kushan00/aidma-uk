import { useEffect, useMemo, useRef, useState } from 'react'
import locationsData from '../../data/locations.json'
import map from '../../data/world-map.json'

type Location = { id: string; name: string; role: string; label: string; detail: string; upcoming?: boolean }
type Filter = 'all' | 'offices' | 'manufacturing'

const locations = locationsData.locations as Location[]
const pins = map.pins as unknown as Record<string, [number, number]>

/** Marker colour per role: headquarters crimson, offices navy, manufacturing gold. */
const roleColour = (role: string) => (role === 'hq' ? '#B90C10' : role === 'office' ? '#0B1660' : '#C9973A')
const matches = (role: string, f: Filter) => f === 'all' || (f === 'offices' ? role !== 'manufacturing' : role === 'manufacturing')
const groups: { title: string; test: (l: Location) => boolean }[] = [
  { title: 'Headquarters', test: (l) => l.role === 'hq' },
  { title: 'International offices', test: (l) => l.role === 'office' },
  { title: 'Our upcoming facilities', test: (l) => !!l.upcoming },
  { title: 'Manufacturing', test: (l) => l.role === 'manufacturing' && !l.upcoming },
]

const TOUR = 3400 // ms per stop while the map shows itself
const ZOOM = 1.22

/**
 * The AIDMA network on a warm dotted world map.
 * Gold routes run from the UK headquarters to every location, with small shipments travelling along them.
 * The map tours the locations by itself until the visitor points at one (on the map or in the list beside it);
 * the chosen place is zoomed into gently and its card shown.
 */
export function WorldMap({ filters = false, list = true }: { filters?: boolean; list?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  const [active, setActive] = useState<string>('uk')
  const [filter, setFilter] = useState<Filter>('all')
  const [touring, setTouring] = useState(true)
  const [calm] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const shown = locations.filter((l) => matches(l.role, filter))

  // The tour: step through the visible locations while on screen and untouched.
  useEffect(() => {
    if (!touring || !seen || calm) return
    const t = window.setInterval(() => {
      setActive((cur) => {
        const ids = locations.filter((l) => matches(l.role, filter)).map((l) => l.id)
        return ids[(ids.indexOf(cur) + 1) % ids.length]
      })
    }, TOUR)
    return () => window.clearInterval(t)
  }, [touring, seen, calm, filter])

  const choose = (id: string) => {
    setTouring(false)
    setActive(id)
  }

  const dots = useMemo(() => map.dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={0.27} />), [])

  const uk = pins.uk
  const current = locations.find((l) => l.id === active)
  const pos = current ? pins[current.id] : undefined
  const origin = pos ? `${(pos[0] / map.width) * 100}% ${(pos[1] / map.height) * 100}%` : '50% 50%'
  const zoomed = active !== 'uk' && !calm

  const arc = (id: string) => {
    const [x, y] = pins[id]
    const mx = (uk[0] + x) / 2
    const my = Math.min(uk[1], y) - Math.abs(x - uk[0]) * 0.22
    return `M${uk[0]} ${uk[1]} Q${mx} ${my} ${x} ${y}`
  }

  return (
    <div className={list ? 'grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-8' : ''}>
      <div className="min-w-0">
        {filters && (
          <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Show locations">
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
                onClick={() => {
                  setFilter(key)
                  if (current && !matches(current.role, key)) setActive(key === 'manufacturing' ? 'bd' : 'uk')
                }}
                className={`border px-4 py-2 text-[12px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                  filter === key ? 'border-navy bg-navy text-cream' : 'border-gold-soft bg-white/40 text-muted hover:border-navy hover:text-navy'
                }`}
              >
                {text}
              </button>
            ))}
          </div>
        )}

        <div ref={ref} className="map-frame relative overflow-hidden border border-gold-soft" onMouseLeave={() => setTouring(true)}>
          <div className="transition-transform duration-[1400ms] ease-silk" style={{ transform: `scale(${zoomed ? ZOOM : 1})`, transformOrigin: origin }}>
            <svg viewBox={`0 0 ${map.width} ${map.height}`} className="block h-auto w-full" role="img" aria-label="World map showing the AIDMA UK headquarters, international offices and manufacturing locations">
              <g fill="#CDBFA6" opacity={0.75}>
                {dots}
              </g>

              {/* Routes from the UK, drawn in when the map is first seen */}
              <g fill="none" strokeLinecap="round">
                {shown
                  .filter((l) => l.id !== 'uk' && pins[l.id])
                  .map((l, i) => (
                    <path
                      key={l.id}
                      d={arc(l.id)}
                      pathLength={1}
                      stroke={active === l.id ? '#B90C10' : '#C9973A'}
                      strokeWidth={active === l.id ? 0.34 : 0.2}
                      strokeDasharray="1"
                      strokeDashoffset={seen ? 0 : 1}
                      opacity={active === l.id ? 1 : 0.6}
                      style={{ transition: `stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1) ${0.3 + i * 0.1}s, opacity .4s, stroke .4s` }}
                    />
                  ))}
              </g>

              {/* Shipments travelling out along each route */}
              {seen && !calm && (
                <g>
                  {shown
                    .filter((l) => l.id !== 'uk' && pins[l.id])
                    .map((l, i) => (
                      <circle key={l.id} r={active === l.id ? 0.55 : 0.38} fill={active === l.id ? '#B90C10' : '#C9973A'}>
                        <animateMotion dur={`${3.2 + (i % 4) * 0.5}s`} begin={`${1.8 + i * 0.35}s`} repeatCount="indefinite" path={arc(l.id)} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
                      </circle>
                    ))}
                </g>
              )}

              {shown.map((l) => {
                const p = pins[l.id]
                if (!p) return null
                const colour = roleColour(l.role)
                const on = active === l.id
                return (
                  <g
                    key={l.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`${l.name}: ${l.label}`}
                    aria-pressed={on}
                    className="cursor-pointer outline-none"
                    onMouseEnter={() => choose(l.id)}
                    onFocus={() => choose(l.id)}
                    onClick={() => choose(l.id)}
                  >
                    <circle cx={p[0]} cy={p[1]} r={2.6} fill="transparent" />
                    <circle cx={p[0]} cy={p[1]} r={1.4} fill={colour} opacity={0.3} className="animate-pulse-ring [transform-box:fill-box] [transform-origin:center]" />
                    {l.upcoming && (
                      <circle cx={p[0]} cy={p[1]} r={1.75} fill="none" stroke="#B90C10" strokeWidth={0.18} strokeDasharray="0.5 0.45" className="map-spin [transform-box:fill-box] [transform-origin:center]" />
                    )}
                    <circle cx={p[0]} cy={p[1]} r={(l.role === 'hq' ? 0.25 : 0) + (on ? 1.1 : 0.8)} fill={colour} stroke="#FFFFFF" strokeWidth={0.28} style={{ transition: 'r .3s' }} />
                  </g>
                )
              })}
            </svg>
          </div>

          {current && pos && (
            <div
              key={current.id}
              className="pointer-events-none absolute z-10 hidden w-64 -translate-x-1/2 animate-rise border border-gold-soft bg-white/95 p-4 text-body shadow-[0_24px_40px_-24px_rgb(11_22_96/0.45)] backdrop-blur md:block"
              style={{
                left: `clamp(140px, ${(pos[0] / map.width) * 100}%, calc(100% - 140px))`,
                top: `calc(${(pos[1] / map.height) * 100}% + 22px)`,
                ...(pos[1] / map.height > 0.62 ? { top: 'auto', bottom: `calc(${100 - (pos[1] / map.height) * 100}% + 22px)` } : {}),
              }}
            >
              <Card l={current} />
            </div>
          )}
        </div>

        {/* On phones the card sits below the map. */}
        {current && (
          <div className="mt-4 border border-gold-soft bg-white/60 p-4 text-body md:hidden">
            <Card l={current} />
          </div>
        )}
        <MapLegend className="mt-5" />
      </div>

      {list && (
        <div className="flex flex-col gap-4 max-lg:grid max-lg:grid-cols-2 max-sm:grid-cols-1" onMouseLeave={() => setTouring(true)}>
          {groups.map((g) => {
            const items = shown.filter(g.test)
            if (!items.length) return null
            return (
              <div key={g.title}>
                <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-muted">{g.title}</p>
                <ul className={items.length > 3 ? 'grid grid-cols-2 gap-x-5' : 'flex flex-col'}>
                  {items.map((l) => (
                    <li key={l.id}>
                      <button
                        type="button"
                        onMouseEnter={() => choose(l.id)}
                        onFocus={() => choose(l.id)}
                        onClick={() => choose(l.id)}
                        className={`group flex w-full items-center gap-2.5 border-b border-gold-soft/70 py-1.5 text-left transition-colors duration-300 ${active === l.id ? 'text-crimson' : 'text-navy hover:text-crimson'}`}
                      >
                        <span aria-hidden="true" className={`size-2 shrink-0 rounded-full transition-transform duration-300 ${active === l.id ? 'scale-150' : ''}`} style={{ background: roleColour(l.role) }} />
                        <span className="truncate font-serif text-[18px] leading-tight">{l.name}</span>
                        {l.upcoming && <span className="ml-auto text-[10px] uppercase tracking-[0.16em] text-crimson">Upcoming</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Card({ l }: { l: Location }) {
  return (
    <>
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-gold">
        <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: l.upcoming ? '#B90C10' : roleColour(l.role) }} />
        {l.label}
      </p>
      <p className="mt-1 font-serif text-[23px] leading-tight text-navy">{l.name}</p>
      <p className="mt-1 text-[14px] leading-snug">{l.detail}</p>
    </>
  )
}

export const networkStats = {
  manufacturing: locations.filter((l) => l.role === 'manufacturing').length,
  offices: locations.filter((l) => l.role === 'office').length,
}

/** Small key for the marker types. */
export function MapLegend({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-muted ${className}`}>
      {[
        ['hq', 'Global headquarters'],
        ['office', 'International offices'],
        ['manufacturing', 'Manufacturing locations'],
      ].map(([role, label]) => (
        <li key={role} className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full" style={{ background: roleColour(role) }} />
          {label}
        </li>
      ))}
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="size-3 rounded-full border border-dashed border-crimson" />
        Upcoming AIDMA facilities
      </li>
    </ul>
  )
}
