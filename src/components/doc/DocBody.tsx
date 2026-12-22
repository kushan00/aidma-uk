import { ArrowRight, Boxes, Check, ChevronLeft, ChevronRight, Database, Nfc, QrCode, Radio, ScanLine, Zap } from 'lucide-react'
import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { photo, type DocAside, type DocBlock, type DocCard, type DocImage, type DocLink, type PageDoc } from '../../data/pages'
import { noStop } from '../../lib/noStop'
import { ButtonLink } from '../ui/Button'
import { Media } from '../ui/Media'
import { SectionHead } from '../ui/SectionHead'

/*
 * Renders a page document (data/pages.ts): an intro with a photo slider,
 * then each section in the shape its content suggests (numbered cards, image cards, steps, chips, checklist,
 * gallery, materials table), alternating cream and sand.
 */

const n2 = (i: number) => String(i + 1).padStart(2, '0')

function Img({ img, className = '', eager }: { img: DocImage | { src?: string; alt?: string; position?: string }; className?: string; eager?: boolean }) {
  const src = photo(img.src)
  if (!src) return <Media picture={{ alt: img.alt ?? '', tone: 'oat' }} compact className={className} />
  return <img src={src} alt={img.alt ?? ''} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`object-cover ${className}`} style={img.position ? { objectPosition: img.position } : undefined} />
}

/** Photos with captions, one at a time; steps by itself until touched. */
export function Slides({ slides }: { slides: DocImage[] }) {
  const [i, setI] = useState(0)
  const [rest, setRest] = useState(false)
  useEffect(() => {
    if (rest || slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((n) => (n + 1) % slides.length), 4200)
    return () => window.clearInterval(t)
  }, [rest, slides.length])
  const go = (d: number) => {
    setRest(true)
    setI((n) => (n + d + slides.length) % slides.length)
  }
  const s = slides[i]
  return (
    <figure className="flex flex-col gap-3" onMouseEnter={() => setRest(true)}>
      <div className="relative aspect-[16/10] overflow-hidden bg-oat">
        {slides.map((x, n) => (
          <Img key={x.src} img={x} className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${n === i ? 'opacity-100' : 'opacity-0'}`} eager={n === 0} />
        ))}
        {slides.length > 1 && (
          <div className="absolute right-4 bottom-4 flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid size-10 place-items-center rounded-full bg-cream/90 text-navy transition-colors hover:bg-navy hover:text-cream">
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="grid size-10 place-items-center rounded-full bg-cream/90 text-navy transition-colors hover:bg-navy hover:text-cream">
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-4 text-[14px] text-muted">
        <span>{s.cap ?? s.alt}</span>
        {slides.length > 1 && (
          <span className="flex gap-1.5" aria-hidden="true">
            {slides.map((x, n) => (
              <span key={x.src} className={`h-[2px] w-6 transition-colors ${n === i ? 'bg-crimson' : 'bg-gold-soft'}`} />
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  )
}

function Bullets({ items, cols = 1 }: { items: string[]; cols?: number }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${cols > 1 ? 'sm:grid-cols-2' : ''}`}>
      {items.map((b, j) => (
        <li key={b + j} className="flex gap-3 text-body">
          <Check size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  )
}

function Paras({ paras, lead }: { paras?: string[]; lead?: boolean }) {
  if (!paras?.length) return null
  return (
    <div className={`flex max-w-[760px] flex-col gap-4 ${lead ? 'lead' : 'text-body'}`}>
      {paras.map((p, j) => (
        <p key={p + j}>{p}</p>
      ))}
    </div>
  )
}

export function LinkCards({ links }: { links: DocLink[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
      {links.map((l) => (
        <li key={l.label + l.to}>
          <Link to={l.to} className="group flex h-full flex-col border border-gold-soft bg-cream transition-colors duration-500 hover:border-gold">
            {l.image && (
              <div className="aspect-[4/3] overflow-hidden">
                <Img img={{ src: l.image, alt: '' }} className="h-full w-full transition-transform duration-[900ms] ease-silk group-hover:scale-[1.04]" />
              </div>
            )}
            <span className="flex flex-1 flex-col gap-2 p-6">
              <span className="flex items-center justify-between gap-3 font-serif text-[24px] leading-tight text-navy">
                {l.label}
                <ArrowRight size={18} strokeWidth={1.25} className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
              {l.text && <span className="text-[15px] text-body">{l.text}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Split a flat list evenly between the cards it belongs to (e.g. three facts per passport label). */
const share = <T,>(items: T[] | undefined, parts: number): T[][] | undefined =>
  items && parts && items.length >= parts && items.length % parts === 0 ? Array.from({ length: parts }, (_, i) => items.slice((i * items.length) / parts, ((i + 1) * items.length) / parts)) : undefined

/** Table rows that restart with the same first key belong to the next card. */
function tableFor(rows: string[][] | undefined, parts: number): string[][][] | undefined {
  if (!rows?.length || parts < 2) return undefined
  const key = rows[0][0]
  const groups: string[][][] = []
  rows.forEach((r) => {
    if (r[0] === key || !groups.length) groups.push([])
    groups[groups.length - 1].push(r)
  })
  return groups.length === parts ? groups : undefined
}

function NumberedCards({ cards, lists, dark }: { cards: DocCard[]; lists?: string[][]; dark?: boolean }) {
  const cols = cards.length % 3 === 0 && cards.length !== 6 ? 'lg:grid-cols-3' : cards.length >= 4 ? 'lg:grid-cols-4' : cards.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
  return (
    <ol className={`grid gap-4 sm:grid-cols-2 ${cols}`} data-reveal-group>
      {cards.map((c, i) => {
        const inner = (
          <>
            <span className="font-serif text-[18px] text-gold">{n2(i)}</span>
            <h3 className="font-serif text-[26px] leading-tight text-navy">{c.title}</h3>
            {c.text && <p className="text-[15px] leading-relaxed text-body">{c.text}</p>}
            {lists?.[i] && (
              <ol className="mt-1 flex flex-col gap-2.5 border-t border-gold-soft pt-4">
                {lists[i].map((s, k) => (
                  <li key={s + k} className="flex gap-3 text-[15px] text-body">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-gold text-[12px] text-gold">{k + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            )}
            {c.to && (
              <span className="mt-auto flex items-center gap-2 pt-2 text-[13px] uppercase tracking-[0.14em] text-navy">
                Learn more <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </span>
            )}
          </>
        )
        const cls = `group flex h-full flex-col gap-3 border p-7 transition-colors duration-500 ${dark ? 'border-gold-soft bg-cream' : 'border-gold-soft bg-white/40'} hover:border-gold`
        return <li key={c.title}>{c.to ? <Link to={c.to} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>}</li>
      })}
    </ol>
  )
}

function ImageCards({ cards, images, lists, tables }: { cards: DocCard[]; images: DocImage[]; lists?: string[][]; tables?: string[][][] }) {
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${cards.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`} data-reveal-group>
      {cards.map((c, i) => {
        const body = (
          <>
            <div className="aspect-square overflow-hidden bg-oat">
              <Img img={images[i]} className="h-full w-full transition-transform duration-[900ms] ease-silk group-hover:scale-[1.04]" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <h3 className="flex items-center justify-between gap-3 font-serif text-[26px] leading-tight text-navy">
                {c.title}
                {c.to && <ArrowRight size={18} strokeWidth={1.25} className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
              </h3>
              {c.text && <p className="text-[15px] leading-relaxed text-body">{c.text}</p>}
              {lists?.[i] && (
                <ul className="flex flex-wrap gap-2">
                  {lists[i].map((t, j) => (
                    <li key={t + j} className="border border-gold-soft bg-white/60 px-2.5 py-1 text-[12px] text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              {tables?.[i] && (
                <details className="group/spec mt-auto border-t border-gold-soft pt-3">
                  <summary className="cursor-pointer list-none text-[13px] uppercase tracking-[0.14em] text-navy">
                    Full specification <span className="text-gold group-open/spec:hidden">+</span>
                    <span className="hidden text-gold group-open/spec:inline">−</span>
                  </summary>
                  <dl className="mt-3 flex flex-col gap-2.5 text-[14px]">
                    {tables[i].map(([k, v], j) => (
                      <div key={k + j}>
                        <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">{k}</dt>
                        <dd className="text-body">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              )}
            </div>
          </>
        )
        const cls = 'group flex h-full flex-col border border-gold-soft bg-cream transition-colors duration-500 hover:border-gold'
        return <li key={c.title}>{c.to ? <Link to={c.to} className={cls}>{body}</Link> : <div className={cls}>{body}</div>}</li>
      })}
    </ul>
  )
}

export function Gallery({ images }: { images: DocImage[] }) {
  const cols = images.length === 2 ? 'sm:grid-cols-2' : images.length === 4 || images.length >= 8 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'
  return (
    <ul className={`grid gap-5 ${cols}`} data-reveal-group>
      {images.map((im, j) => (
        <li key={im.src + j}>
          <figure className="group flex flex-col gap-3">
            <div className={`${images.length <= 3 ? 'aspect-[4/3]' : 'aspect-[4/5]'} overflow-hidden bg-oat`}>
              <Img img={im} className="h-full w-full transition-transform duration-[900ms] ease-silk group-hover:scale-[1.04]" />
            </div>
            {im.cap && <figcaption className="text-[14px] text-muted">{im.cap}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  )
}

/** Icon for a comparison point, by its name. */
const compareIcon = (label: string) => {
  const t = label.toLowerCase()
  if (t.includes('scan')) return ScanLine
  if (t.includes('speed')) return Zap
  if (t.includes('data')) return Database
  if (t.includes('count') || t.includes('stock')) return Boxes
  return Check
}

/** A drawn barcode: bars of varying width. */
function BarcodeArt() {
  const bars = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2]
  let x = 0
  return (
    <svg viewBox="0 0 64 36" className="h-9 w-16 text-navy" aria-hidden="true">
      {bars.map((w, k) => {
        const r = <rect key={k} x={x} y={0} width={w} height={k % 5 === 0 ? 36 : 30} fill="currentColor" />
        x += w + 1.2
        return r
      })}
    </svg>
  )
}

/** Two options side by side with what is being compared between them (e.g. Barcode vs RFID). */
function Compare({ rows, enquiry }: { rows: string[][]; enquiry: string }) {
  const [[left, , right], ...body] = rows
  const span = { gridRow: `1 / ${body.length + 2}` }
  return (
    <div className="flex flex-col gap-10" data-reveal>
      {/* Wide screens: two continuous cards with the points of comparison on a gold line between them */}
      <div className="hidden grid-cols-[minmax(0,1fr)_200px_minmax(0,1.08fr)] sm:grid" style={{ gridTemplateRows: `repeat(${body.length + 1}, auto)` }}>
        <div aria-hidden="true" className="border border-gold-soft bg-white/75 shadow-[0_24px_50px_-40px_rgba(11,22,96,0.45)]" style={{ ...span, gridColumn: 1 }} />
        <div aria-hidden="true" className="flex justify-center" style={{ ...span, gridColumn: 2 }}>
          <span className="w-px bg-gradient-to-b from-transparent via-gold to-transparent" />
        </div>
        <div
          aria-hidden="true"
          className="-my-5 border-t-2 border-gold bg-[linear-gradient(165deg,var(--color-navy-soft)_0%,var(--color-navy)_45%,var(--color-navy-deep)_100%)] shadow-[0_40px_70px_-35px_rgba(7,14,69,0.7)]"
          style={{ ...span, gridColumn: 3 }}
        />

        {/* Headers */}
        <div className="relative flex flex-col items-center gap-3 px-6 pt-10 pb-8 text-center" style={{ gridColumn: 1, gridRow: 1 }}>
          <BarcodeArt />
          <span className="font-serif text-[30px] leading-none text-navy">{left}</span>
          <span className="text-[12px] uppercase tracking-[0.18em] text-muted">The familiar standard</span>
        </div>
        <div className="relative z-10 flex items-center justify-center" style={{ gridColumn: 2, gridRow: 1 }}>
          <span className="grid size-16 place-items-center rounded-full bg-navy font-serif text-[22px] text-gold-soft ring-[6px] ring-sand">VS</span>
        </div>
        <div className="relative flex flex-col items-center gap-3 px-6 pt-10 pb-8 text-center text-cream" style={{ gridColumn: 3, gridRow: 1 }}>
          <span className="absolute -top-5 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-navy">Recommended</span>
          <span className="relative grid size-12 place-items-center">
            <span aria-hidden="true" className="absolute inset-0 rounded-full border border-gold-soft/60 motion-safe:animate-ping" />
            <span className="grid size-12 place-items-center rounded-full border border-gold-soft/70 bg-white/5">
              <Nfc size={24} strokeWidth={1.4} className="text-gold-soft" aria-hidden="true" />
            </span>
          </span>
          <span className="font-serif text-[30px] leading-none">{right}</span>
          <span className="text-[12px] uppercase tracking-[0.18em] text-gold-soft">The connected choice</span>
        </div>

        {/* Rows */}
        {body.map(([a, label, b], i) => {
          const Icon = compareIcon(label)
          const row = i + 2
          return (
            <Fragment key={label + i}>
              <div className="relative flex items-center gap-3 border-t border-gold-soft/70 px-8 py-5 text-[15px] text-body" style={{ gridColumn: 1, gridRow: row }}>
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-mist" />
                {a}
              </div>
              <div className="relative z-10 flex items-center justify-center" style={{ gridColumn: 2, gridRow: row }}>
                <span className="flex items-center gap-2 rounded-full border border-gold-soft bg-cream px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-navy shadow-[0_6px_14px_-10px_rgba(11,22,96,0.5)]">
                  <Icon size={14} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                  {label}
                </span>
              </div>
              <div className="relative flex items-center gap-3 border-t border-navy-line px-8 py-5 text-[15px] text-cream" style={{ gridColumn: 3, gridRow: row }}>
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold/90 text-navy">
                  <Check size={14} strokeWidth={2.25} aria-hidden="true" />
                </span>
                {b}
              </div>
            </Fragment>
          )
        })}
      </div>

      {/* Phones: one point at a time */}
      <ul className="flex flex-col gap-4 sm:hidden">
        {body.map(([a, label, b], i) => {
          const Icon = compareIcon(label)
          return (
            <li key={label + i} className="flex flex-col overflow-hidden border border-gold-soft bg-white/75">
              <span className="flex items-center gap-2 border-b border-gold-soft bg-cream px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-navy">
                <Icon size={14} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                {label}
              </span>
              <span className="grid grid-cols-2">
                <span className="flex flex-col gap-1 px-4 py-3.5 text-[14px] text-body">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-muted">{left}</span>
                  {a}
                </span>
                <span className="flex flex-col gap-1 bg-[linear-gradient(165deg,var(--color-navy-soft),var(--color-navy))] px-4 py-3.5 text-[14px] text-cream">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-gold-soft">{right}</span>
                  {b}
                </span>
              </span>
            </li>
          )
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center">
        <span className="font-serif text-[22px] text-navy">Ready to move from barcode to RFID?</span>
        <ButtonLink to={enquiry} arrow>
          Talk to our RFID team
        </ButtonLink>
      </div>
    </div>
  )
}

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']

/** "December 2019 – European Green Deal" → date, text, a "planned"/"expected" note and a sortable month number. */
function milestone(s: string) {
  const [head, ...rest] = s.split(/\s[–—-]\s/)
  const note = /\((planned|expected)\)/i.exec(head)?.[1]
  const date = head.replace(/\s*\((planned|expected)\)/i, '').trim()
  const year = Number(/\d{4}/.exec(date)?.[0] ?? 0)
  const month = MONTHS.findIndex((m) => date.toLowerCase().includes(m))
  return { date, note, text: rest.join(' – ') || head, key: year * 12 + Math.max(month, 0) }
}

function Milestone({ e, past }: { e: ReturnType<typeof milestone>; past: boolean }) {
  return (
    <div className={`flex w-full flex-col gap-2 border bg-white/70 p-5 text-center ${past ? 'border-gold-soft' : 'border-dashed border-gold'}`}>
      <span className={`font-serif text-[22px] leading-tight ${past ? 'text-crimson' : 'text-navy'}`}>{e.date}</span>
      {e.note && <span className="mx-auto border border-gold-soft px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-muted">{e.note}</span>}
      <span className="text-[14px] leading-snug text-body">{e.text}</span>
    </div>
  )
}

/** Dated milestones on a line, with where we are today; past dates solid, future ones dashed. */
function Timeline({ items }: { items: string[] }) {
  const events = items.map(milestone)
  const now = new Date()
  const nowKey = now.getFullYear() * 12 + now.getMonth()
  const next = events.findIndex((e) => e.key > nowKey)
  const today = next === -1 ? events.length : next // the marker sits before this event
  const todayLabel = now.toLocaleString('en-GB', { month: 'long', year: 'numeric' })
  const n = events.length
  const pct = (today / n) * 100

  return (
    <div data-reveal>
      {/* Wide screens: cards alternate above and below one line */}
      <div className="hidden lg:grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {events.map((e, i) => (
          <div key={'t' + i} className="flex flex-col items-center justify-end px-2.5" style={{ gridColumn: i + 1, gridRow: 1 }}>
            {i % 2 === 0 && (
              <>
                <Milestone e={e} past={i < today} />
                <span aria-hidden="true" className={`h-12 w-px ${i < today ? 'bg-crimson/50' : 'bg-gold/60'}`} />
              </>
            )}
          </div>
        ))}
        <div aria-hidden="true" className="relative h-4" style={{ gridColumn: '1 / -1', gridRow: 2 }}>
          <span className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-crimson" style={{ width: `${pct}%` }} />
          <span className="absolute right-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-gold" style={{ left: `${pct}%` }} />
          {events.map((e, i) => (
            <span
              key={'d' + e.key + i}
              className={`absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full ${i < today ? 'bg-crimson' : 'border-2 border-gold bg-cream'}`}
              style={{ left: `${((i + 0.5) / n) * 100}%` }}
            />
          ))}
          {/* Today */}
          <span className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: `${pct}%` }}>
            <span className="absolute bottom-[calc(100%+10px)] whitespace-nowrap bg-navy px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-cream">Today</span>
            <span className="relative grid size-6 place-items-center">
              <span className="absolute inset-0 rounded-full bg-navy/25 motion-safe:animate-ping" />
              <span className="size-3.5 rounded-full bg-navy ring-4 ring-gold-soft" />
            </span>
            <span className="absolute top-[calc(100%+10px)] whitespace-nowrap font-serif text-[16px] text-navy">{todayLabel}</span>
          </span>
        </div>
        {events.map((e, i) => (
          <div key={'b' + i} className="flex flex-col items-center px-2.5" style={{ gridColumn: i + 1, gridRow: 3 }}>
            {i % 2 === 1 && (
              <>
                <span aria-hidden="true" className={`h-12 w-px ${i < today ? 'bg-crimson/50' : 'bg-gold/60'}`} />
                <Milestone e={e} past={i < today} />
              </>
            )}
          </div>
        ))}
      </div>

      {/* Phones and tablets: one line down the side */}
      <ol className="relative flex flex-col gap-5 pl-9 lg:hidden">
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] border-l-2 border-dashed border-gold" />
        {events.map((e, i) => (
          <Fragment key={'m' + i}>
            {i === today && (
              <li className="relative flex items-center gap-3">
                <span aria-hidden="true" className="absolute top-1/2 -left-9 size-4 -translate-y-1/2 rounded-full bg-navy ring-4 ring-gold-soft" />
                <span className="bg-navy px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-cream">Today</span>
                <span className="font-serif text-[17px] text-navy">{todayLabel}</span>
              </li>
            )}
            <li className="relative">
              <span aria-hidden="true" className={`absolute top-6 -left-9 size-4 rounded-full ${i < today ? 'bg-crimson' : 'border-2 border-gold bg-cream'}`} />
              <Milestone e={e} past={i < today} />
            </li>
          </Fragment>
        ))}
      </ol>
    </div>
  )
}

/** Icon for a data carrier (QR code, NFC chip, RFID tag). */
const carrierIcon = (label: string) => (/qr/i.test(label) ? QrCode : /nfc/i.test(label) ? Nfc : Radio)

/** A short definition in a navy card beside the intro text. */
function IntroAside({ aside }: { aside: DocAside }) {
  return (
    <aside className="relative flex flex-col gap-6 overflow-hidden bg-navy p-8 text-cream shadow-[0_30px_60px_-40px_rgba(7,14,69,0.8)] md:p-10" data-reveal>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gold" />
      <div className="flex flex-col gap-4">
        {aside.eyebrow && <p className="eyebrow eyebrow-light">{aside.eyebrow}</p>}
        <h2 className="font-serif text-[clamp(28px,2.5vw,36px)] font-light leading-[1.12]">{noStop(aside.title)}</h2>
        {aside.paras?.map((p, j) => (
          <p key={p + j} className="text-[16px] leading-relaxed text-mist">
            {p}
          </p>
        ))}
      </div>
      {aside.carriers?.length ? (
        <div className="flex flex-col gap-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-soft">Linked through</p>
          <ul className="grid grid-cols-3 gap-px border border-navy-line bg-navy-line">
            {aside.carriers.map((c) => {
              const Icon = carrierIcon(c)
              return (
                <li key={c} className="flex flex-col items-center gap-2.5 bg-navy px-2 py-4 text-center text-[13px] text-cream">
                  <Icon size={22} strokeWidth={1.3} className="text-gold" aria-hidden="true" />
                  {c}
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
      {aside.holds?.length ? (
        <div className="flex flex-col gap-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-soft">What it holds</p>
          <ul className="flex flex-wrap gap-2">
            {aside.holds.map((h) => (
              <li key={h} className="rounded-full border border-gold-soft/40 px-3.5 py-1 text-[13px] text-mist">
                {h}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </aside>
  )
}

function Table({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows
  return (
    <div className="overflow-x-auto border border-gold-soft">
      <table className="w-full min-w-[480px] text-left text-[15px]">
        <thead className="bg-sand">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3 text-[11px] font-normal uppercase tracking-[0.16em] text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, j) => (
            <tr key={r.join('|') + j} className="border-t border-gold-soft">
              {r.map((c, i) => (
                <td key={i} className={`px-5 py-3.5 ${i === 0 ? 'font-serif text-[19px] text-navy' : 'text-body'}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Block({ b, alt, enquiry }: { b: DocBlock; alt: boolean; enquiry: string }) {
  const title = b.title ?? ''
  const t = title.toLowerCase()
  const cards = b.cards ?? []
  const images = b.images ?? []
  const paired = cards.length > 0 && images.length === cards.length
  const lists = share(b.bullets, cards.length)
  const tables = tableFor(b.table, cards.length)
  const loose = images.length && !paired ? images : []

  let content: ReactNode = null
  if (t === 'made for') {
    content = (
      <ul className="flex flex-wrap gap-3" data-reveal-group>
        {b.bullets?.map((x, j) => (
          <li key={x + j} className="border border-gold-soft bg-white/50 px-5 py-2.5 font-serif text-[20px] text-navy">
            {x}
          </li>
        ))}
      </ul>
    )
  } else if (t.startsWith('planning your order')) {
    content = (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <Bullets items={b.bullets ?? []} cols={2} />
        <div className="flex flex-col gap-4 border border-gold-soft bg-cream p-7" data-reveal>
          <p className="font-serif text-[24px] leading-tight text-navy">Ready when you are</p>
          <p className="text-[15px] text-body">Send us the details and our team will recommend the right option and quote it.</p>
          <div>
            <ButtonLink to={enquiry} arrow>
              Send an enquiry
            </ButtonLink>
          </div>
        </div>
      </div>
    )
  } else if (t.startsWith('barcode and rfid') && b.table?.[0]?.length === 3) {
    content = <Compare rows={b.table} enquiry={enquiry} />
  } else if (isTimeline(b)) {
    content = <Timeline items={b.bullets ?? []} />
  } else if (paired) {
    content = <ImageCards cards={cards} images={images} lists={lists} tables={tables} />
  } else if (cards.length) {
    content = <NumberedCards cards={cards} lists={lists} dark={alt} />
  }

  const splitImage = !cards.length && loose.length === 1 && (b.paras?.length ?? 0) > 0
  const id = anchor(title)
  return (
    <section id={id} className={`scroll-mt-24 ${alt ? 'bg-sand' : ''}`}>
      <div className="wrap section flex flex-col gap-10">
        {splitImage ? (
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-6">
              <SectionHead title={title} />
              <div data-reveal>
                <Paras paras={b.paras} lead />
              </div>
              {b.bullets?.length ? <Bullets items={b.bullets} /> : null}
            </div>
            <div data-wipe className="aspect-[4/3] overflow-hidden">
              <Img img={loose[0]} className="h-full w-full" />
            </div>
          </div>
        ) : (
          <>
            {title && <SectionHead title={title} />}
            {b.paras?.length ? (
              <div data-reveal>
                <Paras paras={b.paras} lead={!cards.length && !images.length} />
              </div>
            ) : null}
            {content}
            {!content && b.bullets?.length ? (
              <div data-reveal>
                <Bullets items={b.bullets} cols={b.bullets.length > 4 ? 2 : 1} />
              </div>
            ) : null}
            {!lists && content && b.bullets?.length && t !== 'made for' && !t.startsWith('planning') && !isTimeline(b) ? (
              <div data-reveal>
                <Bullets items={b.bullets} cols={2} />
              </div>
            ) : null}
            {loose.length > 0 && <Gallery images={loose} />}
            {b.table?.length && !tables && !t.startsWith('barcode and rfid') ? <Table rows={b.table} /> : null}
          </>
        )}
        {b.links?.length ? (
          b.links.some((l) => l.image) ? (
            <LinkCards links={b.links} />
          ) : (
            <div className="flex flex-wrap gap-5" data-reveal>
              {b.links.map((l) => (
                <ButtonLink key={l.to + l.label} to={l.to} variant="line" arrow>
                  {l.label}
                </ButtonLink>
              ))}
            </div>
          )
        ) : null}
      </div>
    </section>
  )
}

/** A "timeline" section whose points each start with a year (e.g. "EU timeline"). */
const isTimeline = (b: DocBlock) => /timeline/i.test(b.title ?? '') && !!b.bullets?.length && b.bullets.every((x) => /\d{4}/.test(x.split(/\s[–—-]\s/)[0]))

const anchor = (title?: string) => (title ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || undefined

/** A section with only text (no cards, images, links or table): these sit side by side when they follow each other. */
const isPlain = (b: DocBlock) => {
  const t = (b.title ?? '').toLowerCase()
  return !!b.title && !b.cards?.length && !b.images?.length && !b.links?.length && !b.table?.length && t !== 'made for' && !t.startsWith('planning') && !isTimeline(b)
}

/** Short text-only sections in one row of columns, so each one does not leave an empty half page. */
function TextRow({ blocks, alt }: { blocks: DocBlock[]; alt: boolean }) {
  const cols = blocks.length === 3 ? 'lg:grid-cols-3' : blocks.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-2 2xl:grid-cols-4'
  return (
    <section className={alt ? 'bg-sand' : ''}>
      <div className={`wrap section grid gap-12 ${cols} lg:gap-0`} data-reveal-group>
        {blocks.map((b, i) => (
          <div
            key={(b.title ?? '') + i}
            id={anchor(b.title)}
            className={`flex scroll-mt-24 flex-col gap-6 lg:px-[clamp(28px,3vw,56px)] ${i === 0 ? 'lg:pl-0' : 'lg:border-l lg:border-gold-soft'} ${i === blocks.length - 1 ? 'lg:pr-0' : ''}`}
          >
            <span className="font-serif text-[18px] text-gold">{n2(i)}</span>
            <h2 className="font-serif text-[clamp(28px,2.4vw,40px)] font-light leading-[1.12] text-navy">{noStop(b.title)}</h2>
            <Paras paras={b.paras} />
            {b.bullets?.length ? <Bullets items={b.bullets} cols={b.bullets.length > 4 ? 2 : 1} /> : null}
          </div>
        ))}
      </div>
    </section>
  )
}

/** The intro (text with slider or photo) and every section of a page document. */
export function DocBody({ doc, enquiry = '/contact#enquiry', skip = [] }: { doc: PageDoc; enquiry?: string; skip?: string[] }) {
  const { intro } = doc
  const slides = doc.slides?.length ? doc.slides : intro.image ? [intro.image] : []
  const blocks = (doc.blocks ?? []).filter((b) => !skip.includes(b.title ?? ''))
  const hasIntro = intro.paras?.length || intro.bullets?.length
  // Consecutive text-only sections share one row (up to four).
  const rows: DocBlock[][] = []
  blocks.forEach((b) => {
    const last = rows[rows.length - 1]
    if (last && isPlain(b) && isPlain(last[0]) && last.length < 4) last.push(b)
    else rows.push([b])
  })
  return (
    <>
      {hasIntro || slides.length ? (
        <section className={`wrap section grid items-center gap-12 ${intro.aside ? 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16' : slides.length ? 'lg:grid-cols-2 lg:gap-16' : ''}`}>
          <div className={`flex flex-col gap-7 ${slides.length || intro.aside ? '' : 'lg:max-w-[880px] [&_.lead]:text-[clamp(20px,1.6vw,24px)]'}`}>
            <div data-reveal>
              <Paras paras={intro.paras} lead />
            </div>
            {intro.bullets?.length ? (
              <div data-reveal>
                <Bullets items={intro.bullets} />
              </div>
            ) : null}
            {intro.cards?.length ? <NumberedCards cards={intro.cards} /> : null}
          </div>
          {intro.aside ? (
            <IntroAside aside={intro.aside} />
          ) : slides.length ? (
            <div data-reveal>
              <Slides slides={slides} />
            </div>
          ) : null}
        </section>
      ) : null}
      {intro.links?.length ? (
        <section className="wrap pb-[clamp(64px,8vw,104px)]">
          <LinkCards links={intro.links} />
        </section>
      ) : null}
      {rows.map((r, i) =>
        r.length > 1 ? (
          <TextRow key={(r[0].title ?? '') + i} blocks={r} alt={i % 2 === 0} />
        ) : (
          <Block key={(r[0].title ?? '') + i} b={r[0]} alt={i % 2 === 0} enquiry={enquiry} />
        ),
      )}
    </>
  )
}
