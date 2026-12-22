import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import locationsData from '../../data/locations.json'
import map from '../../data/world-map-sites.json'
import { Media } from '../ui/Media'
import { MapLegend } from '../ui/WorldMap'

type Site = { id: string; place: string; address?: string }
type Location = { id: string; name: string; role: string; label: string; sites: Site[] }

const locations = locationsData.locations as Location[]
const pins = map.sites as unknown as Record<string, [number, number]>

/** Countries in the order of AIDMA's About page brief: factories, then international offices, then the UK headquarters. */
const ORDER = ['cn', 'bd', 'in', 'pk', 'kh', 'mm', 'eg', 'id', 'tr', 'ae', 'es', 'lk', 'au', 'uk']
const STEP = 10_000 // ms on each pin while the map tours by itself

const stops = ORDER.flatMap((id) => {
  const loc = locations.find((l) => l.id === id)
  return loc ? loc.sites.filter((s) => pins[s.id]).map((site) => ({ loc, site })) : []
})
type Stop = (typeof stops)[number]

const colour = (role: string) => (role === 'hq' ? 'var(--color-crimson)' : role === 'office' ? 'var(--color-navy)' : 'var(--color-gold)')
const roleName = (role: string) => (role === 'hq' ? 'Global headquarters' : role === 'office' ? 'International office' : 'Manufacturing location')
const groups = [
  { title: 'Manufacturing', role: 'manufacturing' },
  { title: 'International offices', role: 'office' },
  { title: 'Headquarters', role: 'hq' },
]

/**
 * About page: the whole world with AIDMA's countries coloured (headquarters crimson, offices navy, manufacturing gold)
 * and a pin on every factory, office and headquarters. Pointing at or clicking a pin opens its card with three photos;
 * left alone, the map moves to the next pin every ten seconds. Below the map, every site is listed by country.
 */
export function FactoryMap() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(true)
  const [touring, setTouring] = useState(true)
  const [seen, setSeen] = useState(false)
  const [calm] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = touring && seen && !calm
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => {
      setActive((n) => (n + 1) % stops.length)
      setOpen(true)
    }, STEP)
    return () => window.clearTimeout(t)
  }, [running, active])

  const choose = (i: number) => {
    setTouring(false)
    setActive(i)
    setOpen(true)
  }
  const step = (d: number) => choose((active + d + stops.length) % stops.length)
  const close = () => {
    setOpen(false)
    setTouring(false)
  }

  const stop = stops[active]
  const [x, y] = pins[stop.site.id]
  const px = (x / map.width) * 100
  const py = (y / map.height) * 100

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4" onMouseLeave={() => setTouring(true)}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <MapLegend />
          <p className="text-[13px] text-muted">Point at or tap a pin to see the site</p>
        </div>

        <div ref={ref} className="map-frame relative overflow-hidden border border-gold-soft">
          {/* Phones: only the band from the UK to Australia (map x 112–240 of 252), so the pins have room */}
          <div className="relative transition-transform duration-[1600ms] ease-silk max-md:ml-[-87.5%] max-md:w-[197%]" style={{ transform: `scale(${calm ? 1 : 1.08})`, transformOrigin: `${px}% ${py}%` }}>
            <svg viewBox={`0 0 ${map.width} ${map.height}`} className="block h-auto w-full" role="img" aria-label="World map with AIDMA's headquarters, international offices and manufacturing countries highlighted">
              <g fill="none" strokeLinecap="round">
                <path d={map.paths.base} stroke="#C9B996" strokeWidth={0.5} opacity={0.8} />
                <path d={map.paths.manufacturing} stroke="var(--color-gold)" strokeWidth={0.62} />
                <path d={map.paths.office} stroke="var(--color-navy)" strokeWidth={0.62} opacity={0.85} />
                <path d={map.paths.hq} stroke="var(--color-crimson)" strokeWidth={0.62} />
              </g>
            </svg>

            {/* Pins */}
            {stops.map((s, i) => {
              const [sx, sy] = pins[s.site.id]
              const on = i === active
              return (
                <button
                  key={s.site.id}
                  type="button"
                  aria-label={`${s.loc.name}: ${s.site.address ?? s.site.place}`}
                  aria-pressed={on}
                  onMouseEnter={() => choose(i)}
                  onFocus={() => choose(i)}
                  onClick={() => choose(i)}
                  className={`group/pin absolute h-[30px] w-6 -translate-x-1/2 -translate-y-full rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-navy ${on ? 'z-20' : 'z-10'}`}
                  style={{ left: `${(sx / map.width) * 100}%`, top: `${(sy / map.height) * 100}%` }}
                >
                  {/* The pin's tip is the bottom centre of the button, on the site itself */}
                  {on && <span aria-hidden="true" className="absolute top-full left-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 motion-safe:animate-ping" style={{ background: colour(s.loc.role) }} />}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 origin-bottom transition-transform duration-500 ease-silk ${on ? 'scale-[1.45]' : 'group-hover/pin:scale-125'}`}
                  >
                    <span
                      className="absolute top-3 left-1/2 -ml-[7.5px] block size-[15px] -rotate-45 rounded-[50%_50%_50%_0] border-2 border-white shadow-[0_4px_8px_-2px_rgb(7_14_69/0.45)]"
                      style={{ background: colour(s.loc.role) }}
                    >
                      <span className="absolute inset-[2.5px] rounded-full bg-white/90" />
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* The open pin's card, beside its pin (wide screens) */}
          {open && (
            <div
              key={stop.site.id}
              className="absolute z-30 hidden w-[340px] animate-rise border border-gold-soft bg-white/95 p-5 shadow-[0_30px_50px_-28px_rgb(11_22_96/0.55)] backdrop-blur lg:block"
              style={{
                ...(px < 58 ? { left: `calc(${px}% + 28px)` } : { right: `calc(${100 - px}% + 28px)` }),
                ...(py < 50 ? { top: `max(12px, calc(${py}% - 70px))` } : { bottom: `max(12px, calc(${100 - py}% - 30px))` }),
              }}
            >
              <StopCard stop={stop} index={active} onClose={close} onStep={step} running={running} />
            </div>
          )}
        </div>

        {/* Narrower screens: the card sits under the map */}
        {open && (
          <div className="border border-gold-soft bg-white/70 p-5 lg:hidden">
            <StopCard stop={stop} index={active} onClose={close} onStep={step} running={running} />
          </div>
        )}
      </div>

      {/* Every site, by country */}
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        {[groups.slice(0, 1), groups.slice(1)].map((col, c) => (
          <div key={c} className="flex flex-col gap-8">
            {col.map((g) => {
              const countries = ORDER.map((id) => locations.find((l) => l.id === id)).filter((l): l is Location => !!l && l.role === g.role)
              return (
                <div key={g.role}>
                  <p className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted">
                    <span aria-hidden="true" className="size-2 rounded-full" style={{ background: colour(g.role) }} />
                    {g.title}
                  </p>
                  <ul className={`grid border-t border-gold-soft ${g.role === 'manufacturing' ? 'md:grid-cols-2 md:gap-x-10' : ''}`}>
                    {countries.map((l) => {
                      const named = l.sites.filter((s) => s.place !== l.name)
                      const first = stops.findIndex((st) => st.loc.id === l.id)
                      const here = stops[active].loc.id === l.id
                      return (
                        <li key={l.id} className="flex items-baseline gap-4 border-b border-gold-soft/70 py-2.5">
                          <button
                            type="button"
                            onClick={() => choose(first)}
                            onMouseEnter={() => choose(first)}
                            className={`w-[136px] shrink-0 text-left font-serif text-[19px] leading-tight transition-colors duration-300 ${here ? 'text-crimson' : 'text-navy hover:text-crimson'}`}
                          >
                            {l.name}
                          </button>
                          {named.length > 0 && (
                            <span className="flex flex-wrap gap-x-4 gap-y-1">
                              {named.map((s) => {
                                const i = stops.findIndex((st) => st.site.id === s.id)
                                return (
                                  <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => choose(i)}
                                    onMouseEnter={() => choose(i)}
                                    className={`text-left text-[14px] transition-colors duration-300 ${i === active ? 'text-crimson' : 'text-body hover:text-crimson'}`}
                                  >
                                    {s.place}
                                  </button>
                                )
                              })}
                            </span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

function StopCard({ stop, index, onClose, onStep, running }: { stop: Stop; index: number; onClose: () => void; onStep: (d: number) => void; running: boolean }) {
  const { loc, site } = stop
  const detail = site.address ?? (site.place === loc.name ? undefined : site.place)
  return (
    <div className="relative flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-gold">
            <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: colour(loc.role) }} />
            {roleName(loc.role)}
          </p>
          <p className="mt-1.5 font-serif text-[26px] leading-tight text-navy">{loc.name}</p>
          {detail && <p className="mt-1 text-[14px] leading-snug text-body">{detail}</p>}
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="grid size-8 shrink-0 place-items-center rounded-full border border-gold-soft text-navy transition-colors hover:border-navy hover:bg-navy hover:text-cream">
          <X size={15} strokeWidth={1.5} />
        </button>
      </div>

      {/* Photos of the site: placeholders until AIDMA sends them */}
      <ul className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((n) => (
          <li key={n}>
            <Media picture={{ alt: `${site.place}, photo ${n}`, tone: n === 2 ? 'sand' : 'oat' }} compact className="aspect-[4/5]" />
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-3 text-[12px] text-muted">
        <span>
          <span className="font-serif text-[15px] text-navy">{String(index + 1).padStart(2, '0')}</span> / {String(stops.length).padStart(2, '0')}
        </span>
        <span className="flex gap-1.5">
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous location" className="grid size-8 place-items-center rounded-full border border-gold-soft text-navy transition-colors hover:border-navy">
            <ChevronLeft size={15} strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => onStep(1)} aria-label="Next location" className="grid size-8 place-items-center rounded-full border border-gold-soft text-navy transition-colors hover:border-navy">
            <ChevronRight size={15} strokeWidth={1.5} />
          </button>
        </span>
      </div>

      {/* Time until the next pin */}
      {running && <span key={site.id} aria-hidden="true" className="map-step-timer absolute -right-5 -bottom-5 -left-5 h-[2px] bg-gold" />}
    </div>
  )
}
