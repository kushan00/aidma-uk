import { AE, AU, BD, CN, EG, ES, GB, ID, IN, KH, LK, MM, PK, TR } from 'country-flag-icons/react/3x2'
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, MousePointerClick, X } from 'lucide-react'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { createPortal } from 'react-dom'
import { photo } from '../../data/pages'
import locationsData from '../../data/locations.json'
import map from '../../data/world-map-sites.json'
import { useScrollLock } from '../../motion/SmoothScroll'
import { Media } from '../ui/Media'
import { MapLegend } from '../ui/WorldMap'

type Site = { id: string; place: string; lat: number; lng: number; photo?: string; maps?: string }
type Location = { id: string; name: string; role: string; label: string; sites: Site[] }

const locations = locationsData.locations as Location[]
const pins = map.sites as unknown as Record<string, [number, number]>

/** Country flags (3:2), by location id. */
const flags: Record<string, ComponentType<{ className?: string; title?: string }>> = { uk: GB, lk: LK, es: ES, au: AU, bd: BD, pk: PK, in: IN, cn: CN, kh: KH, mm: MM, eg: EG, id: ID, tr: TR, ae: AE }

/** Countries in the order of AIDMA's brief: factories, then international offices, then the UK headquarters. */
const ORDER = ['cn', 'bd', 'in', 'pk', 'kh', 'mm', 'eg', 'id', 'tr', 'ae', 'es', 'lk', 'au', 'uk']
const STEP = 10_000 // ms each pin stays highlighted while the map moves by itself

/**
 * Where each country's name sits beside its pin, chosen so names never cover a pin:
 * l / r = left or right of the pin head, t = above it, b = below the point. `at` picks the site the name belongs to.
 */
const LABELS: Record<string, { side: 'l' | 'r' | 't' | 'b'; at?: string }> = {
  uk: { side: 'l' },
  es: { side: 'l' },
  tr: { side: 'r' },
  eg: { side: 'l' },
  ae: { side: 'b' },
  pk: { side: 't' },
  in: { side: 'l' },
  lk: { side: 'b' },
  bd: { side: 't', at: 'bd-savar' },
  mm: { side: 'r' },
  kh: { side: 'r' },
  cn: { side: 'r', at: 'cn-fengxian' },
  id: { side: 'r' },
  au: { side: 'r' },
}

const stops = ORDER.flatMap((id) => {
  const loc = locations.find((l) => l.id === id)
  return loc ? loc.sites.filter((s) => pins[s.id]).map((site) => ({ loc, site })) : []
})
type Stop = (typeof stops)[number]
/** The sites that open a photo card: factories and the headquarters (offices and partner-only countries do not). */
const cards = stops.filter((s) => s.site.photo !== undefined)

const colour = (role: string) => (role === 'hq' ? 'var(--color-crimson)' : role === 'office' ? 'var(--color-navy)' : 'var(--color-gold)')
const roleName = (role: string) => (role === 'hq' ? 'Global headquarters' : role === 'office' ? 'International office' : 'Manufacturing location')
const pct = (id: string) => {
  const [x, y] = pins[id]
  return { x: (x / map.width) * 100, y: (y / map.height) * 100 }
}

const LABEL_TRANSFORM = {
  l: 'translate(calc(-100% - 15px), calc(-50% - 17px))',
  r: 'translate(15px, calc(-50% - 17px))',
  t: 'translate(-50%, calc(-100% - 34px))',
  b: 'translate(-50%, 7px)',
}

/**
 * About page: the whole world with AIDMA's countries coloured (headquarters crimson, offices navy, manufacturing gold),
 * a flag pin on every site and each country's name. Nothing opens by itself: the map gently highlights one pin after
 * another, and clicking a factory or headquarters pin opens a large photo card of that site.
 */
export function FactoryMap() {
  const ref = useRef<HTMLDivElement>(null)
  const [glow, setGlow] = useState(0) // index in stops of the highlighted pin
  const [touring, setTouring] = useState(true)
  const [seen, setSeen] = useState(false)
  const [card, setCard] = useState<number | null>(null) // index in cards of the open photo card
  const [calm] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    // Narrow screens: start the sideways-scrolling map on South Asia (map x ≈ 185 of 252), also after a resize
    const centre = () => {
      if (el.scrollWidth > el.clientWidth && el.scrollLeft === 0) el.scrollLeft = (185 / map.width) * el.scrollWidth - el.clientWidth / 2
    }
    const ro = new ResizeObserver(centre)
    ro.observe(el)
    return () => {
      io.disconnect()
      ro.disconnect()
    }
  }, [])

  // Once the map is in view, fetch the site photos so a card opens at its full size straight away
  useEffect(() => {
    if (!seen) return
    for (const c of cards) {
      const src = photo(c.site.photo)
      if (src) new Image().src = src
    }
  }, [seen])

  useEffect(() => {
    if (!touring || !seen || calm || card !== null) return
    const t = window.setTimeout(() => setGlow((n) => (n + 1) % stops.length), STEP)
    return () => window.clearTimeout(t)
  }, [touring, seen, calm, card, glow])

  const point = (i: number) => {
    setTouring(false)
    setGlow(i)
  }
  const open = (s: Stop) => {
    const i = cards.indexOf(s)
    if (i >= 0) setCard(i)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <MapLegend />
        <p className="inline-flex items-center gap-2.5 rounded-full border border-crimson/35 bg-white/80 py-2 pr-4 pl-2.5 text-[13px] font-medium text-navy shadow-[0_8px_20px_-14px_rgb(185_12_16/0.6)]">
          <span className="relative grid size-7 place-items-center rounded-full bg-crimson text-white">
            <span aria-hidden="true" className="absolute inset-0 rounded-full bg-crimson/40 motion-safe:animate-ping" />
            <MousePointerClick size={15} strokeWidth={1.75} className="relative" aria-hidden="true" />
          </span>
          Point at or tap a pin to see the site
        </p>
      </div>

      {/* Below desktop width the map keeps a readable size and scrolls sideways (it opens on South Asia) */}
      <div ref={ref} className="map-frame relative overflow-hidden border border-gold-soft max-lg:overflow-x-auto max-lg:overscroll-x-contain" onMouseLeave={() => setTouring(true)}>
        <div className="relative max-lg:w-[1100px]">
          <svg viewBox={`0 0 ${map.width} ${map.height}`} className="block h-auto w-full" role="img" aria-label="World map with AIDMA's headquarters, international offices and manufacturing countries highlighted">
            <MapDots />
          </svg>

          {/* Country names */}
          {ORDER.map((id) => {
            const loc = locations.find((l) => l.id === id)
            const label = LABELS[id]
            const anchor = label?.at ?? loc?.sites[0]?.id
            if (!loc || !label || !anchor || !pins[anchor]) return null
            const { x, y } = pct(anchor)
            const on = stops[glow]?.loc.id === id
            return (
              <span
                key={id}
                aria-hidden="true"
                className={`pointer-events-none absolute z-10 whitespace-nowrap text-[10.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-500 [text-shadow:0_0_3px_#fbf9f5,0_0_3px_#fbf9f5,0_0_8px_#fbf9f5] ${on ? 'text-crimson' : 'text-navy'}`}
                style={{ left: `${x}%`, top: `${y}%`, transform: LABEL_TRANSFORM[label.side] }}
              >
                {loc.name}
              </span>
            )
          })}

          {/* Flag pins */}
          {stops.map((s, i) => {
            const { x, y } = pct(s.site.id)
            const on = i === glow
            const Flag = flags[s.loc.id]
            const opens = s.site.photo !== undefined
            const name = s.site.place === s.loc.name ? s.loc.name : `${s.site.place}, ${s.loc.name}`
            return (
              <button
                key={s.site.id}
                type="button"
                aria-label={opens ? `${name}: open the photo` : `${name} (${roleName(s.loc.role).toLowerCase()})`}
                onMouseEnter={() => point(i)}
                onFocus={() => point(i)}
                onClick={() => {
                  point(i)
                  open(s)
                }}
                className={`group/pin absolute h-[34px] w-[26px] origin-bottom -translate-x-1/2 -translate-y-full rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-navy ${on ? 'z-30' : 'z-20'} ${opens ? 'cursor-pointer' : 'cursor-default'}`}
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {on && !calm && <span aria-hidden="true" className="pointer-events-none absolute top-full left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 motion-safe:animate-ping" style={{ background: colour(s.loc.role) }} />}
                <span aria-hidden="true" className={`absolute inset-0 origin-bottom transition-transform duration-500 ease-silk ${on ? 'lg:scale-[1.25]' : 'group-hover/pin:lg:scale-[1.15]'}`}>
                  {/* Teardrop pin in the role colour, with the country flag in its head */}
                  <span
                    className="absolute top-[7px] left-1/2 -ml-[11px] block size-[22px] -rotate-45 rounded-[50%_50%_50%_0] shadow-[0_5px_10px_-3px_rgb(7_14_69/0.5)]"
                    style={{ background: colour(s.loc.role) }}
                  />
                  <span className="absolute top-[10px] left-1/2 -ml-2 block size-4 overflow-hidden rounded-full ring-2 ring-white">
                    {Flag && <Flag className="absolute top-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2" />}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <p className="text-[13px] text-muted lg:hidden">Swipe the map sideways to see every location.</p>

      {card !== null && <PhotoCard index={card} onIndex={setCard} onClose={() => setCard(null)} />}
    </div>
  )
}

/** The dotted world: plain dots, and each AIDMA country in its colour. */
function MapDots() {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={map.paths.base} stroke="#C9B996" strokeWidth={0.5} opacity={0.8} />
      <path d={map.paths.manufacturing} stroke="var(--color-gold)" strokeWidth={0.62} />
      <path d={map.paths.office} stroke="var(--color-navy)" strokeWidth={0.62} opacity={0.85} />
      <path d={map.paths.hq} stroke="var(--color-crimson)" strokeWidth={0.62} />
    </g>
  )
}

/**
 * A site's photo card (client, 2027-01-01): only the photo, shown whole, with the flag as a postage stamp and the
 * location in small type, which opens the site in Google Maps. Close and the arrows sit outside the photo.
 */
function PhotoCard({ index, onIndex, onClose }: { index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const { loc, site } = cards[index]
  const Flag = flags[loc.id]
  const src = photo(site.photo)
  const name = site.place === loc.name ? loc.name : `${site.place}, ${loc.name}`
  const closeRef = useRef<HTMLButtonElement>(null)
  const go = (d: number) => onIndex((index + d + cards.length) % cards.length)
  useScrollLock(true)

  useEffect(() => {
    closeRef.current?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndex((index + 1) % cards.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + cards.length) % cards.length)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [index, onIndex, onClose])

  const round = 'grid size-11 shrink-0 place-items-center rounded-full border border-cream/35 text-cream transition-colors hover:border-cream hover:bg-cream hover:text-navy'

  return createPortal(
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 overflow-y-auto p-4 md:p-8" role="dialog" aria-modal="true" aria-label={name} data-lenis-prevent>
      <button type="button" aria-label="Close" tabIndex={-1} onClick={onClose} className="fixed inset-0 animate-[fade-in_0.4s_ease_both] cursor-default bg-navy-deep/75 backdrop-blur-[3px]" />

      <div className="relative flex w-full max-w-[1120px] justify-end">
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className={round}>
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>

      <figure key={site.id} className="relative animate-rise overflow-hidden bg-navy-deep shadow-[0_50px_90px_-40px_rgb(0_0_0/0.8)]">
        {src ? (
          <img
            src={src}
            alt={`${name}: AIDMA ${loc.role === 'hq' ? 'headquarters' : 'manufacturing site'}`}
            className="block h-auto max-h-[calc(100svh-190px)] w-auto max-w-[min(1120px,calc(100vw-32px))] animate-[photo-settle_1.6s_var(--ease-silk)_both]"
          />
        ) : (
          <Media picture={{ alt: `${site.place} site photo`, tone: 'oat' }} className="aspect-[16/9] w-[min(1120px,calc(100vw-32px))]" />
        )}

        {/* The flag as a postage stamp */}
        {Flag && (
          <span aria-hidden="true" className="absolute top-4 right-4 rotate-[5deg] bg-white p-[5px] shadow-[0_10px_24px_-10px_rgb(7_14_69/0.6)] md:top-6 md:right-6">
            <span className="block border border-dashed border-gold p-1 md:p-1.5">
              <Flag className="block h-[26px] w-[39px] md:h-[34px] md:w-[51px]" />
            </span>
          </span>
        )}

        {/* The location, small: opens the site in Google Maps */}
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/70 to-transparent px-4 pt-12 pb-3.5 md:px-6 md:pb-5">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.maps ?? `${site.lat},${site.lng}`)}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`${name}: view on Google Maps (opens in a new tab)`}
            className="group/maps inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-cream [text-shadow:0_1px_6px_rgb(7_14_69/0.6)] hover:text-gold-soft"
          >
            <MapPin size={13} strokeWidth={1.75} aria-hidden="true" />
            {name}
            <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" className="opacity-70 transition-transform group-hover/maps:translate-x-0.5 group-hover/maps:-translate-y-0.5" />
          </a>
        </figcaption>
      </figure>

      <div className="relative flex items-center gap-5 text-cream">
        <button type="button" onClick={() => go(-1)} aria-label="Previous site" className={round}>
          <ChevronLeft size={18} strokeWidth={1.5} />
        </button>
        <span className="min-w-[70px] text-center font-serif text-[15px]" aria-live="polite">
          <span className="text-[20px]">{String(index + 1).padStart(2, '0')}</span> / {String(cards.length).padStart(2, '0')}
        </span>
        <button type="button" onClick={() => go(1)} aria-label="Next site" className={round}>
          <ChevronRight size={18} strokeWidth={1.5} />
        </button>
      </div>
    </div>,
    document.body,
  )
}
