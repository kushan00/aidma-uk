import { ArrowRight } from 'lucide-react'
import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Barcode, FOIL } from '../home/factory/Items'

/*
 * "See your label before you order it": pick a product, type a brand name, choose colour, finish and size,
 * and see a live preview. "Email this design to AIDMA" opens the enquiry form with the specification filled in.
 * A preview to start the conversation, not an order.
 */

export type DesignProduct = 'woven' | 'swing' | 'care' | 'leather' | 'metal' | 'rubber'

type Swatch = { id: string; name: string; bg: string; ink: string }

const fabric: Swatch[] = [
  { id: 'navy', name: 'Navy', bg: '#0d2257', ink: '#f4f0e9' },
  { id: 'red', name: 'Red', bg: '#b90c10', ink: '#fbf3e6' },
  { id: 'black', name: 'Black', bg: '#1c1a18', ink: '#e9d3a3' },
  { id: 'ivory', name: 'Ivory', bg: '#f3ecdf', ink: '#0b1660' },
  { id: 'green', name: 'Green', bg: '#1f4d3a', ink: '#f4f0e9' },
]
const tagColours: Swatch[] = [...fabric.slice(0, 4), { id: 'kraft', name: 'Kraft', bg: '#c39e6d', ink: '#2e2014' }]
const tapes: Swatch[] = [
  { id: 'white', name: 'White', bg: '#fbfaf5', ink: '#1f1c19' },
  { id: 'ivory', name: 'Ivory', bg: '#f1e9d8', ink: '#0b1660' },
  { id: 'black', name: 'Black', bg: '#1c1a18', ink: '#f4f0e9' },
  { id: 'navy', name: 'Navy', bg: '#0d2257', ink: '#f4f0e9' },
]
const leathers: Swatch[] = [
  { id: 'tan', name: 'Tan', bg: '#b07a48', ink: '' },
  { id: 'brown', name: 'Brown', bg: '#6c4426', ink: '' },
  { id: 'black', name: 'Black', bg: '#2a2420', ink: '' },
  { id: 'natural', name: 'Natural', bg: '#d6bf98', ink: '' },
]
const metals: Swatch[] = [
  { id: 'gold', name: 'Gold', bg: 'linear-gradient(135deg,#8c6420,#f3d48a 35%,#c9973a 55%,#fbe7b0 75%,#a87a2a)', ink: '' },
  { id: 'silver', name: 'Silver', bg: 'linear-gradient(135deg,#7d838c,#f2f4f7 35%,#aab1bb 55%,#ffffff 75%,#8a919b)', ink: '' },
  { id: 'gunmetal', name: 'Gunmetal', bg: 'linear-gradient(135deg,#2a2d33,#6b717b 35%,#3c4048 55%,#7d838c 75%,#2a2d33)', ink: '' },
  { id: 'rose', name: 'Rose gold', bg: 'linear-gradient(135deg,#8f5a48,#f1c3ae 35%,#c4846c 55%,#f7d9cb 75%,#9b6550)', ink: '' },
]

const garmentSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const patchSizes = ['Small', 'Medium', 'Large']

const config: Record<DesignProduct, { name: string; slug: string; colours: Swatch[]; finishes: string[]; sizes: string[]; sizeLabel: string }> = {
  woven: { name: 'Woven label', slug: 'woven-labels', colours: fabric, finishes: ['Damask', 'Satin', 'Taffeta'], sizes: garmentSizes, sizeLabel: 'Size printed' },
  swing: { name: 'Swing tag', slug: 'hangtags-and-swing-tickets', colours: tagColours, finishes: ['Print', 'Gold foil', 'Blind emboss'], sizes: garmentSizes, sizeLabel: 'Size printed' },
  care: { name: 'Care label', slug: 'printed-labels', colours: tapes, finishes: ['Satin', 'Nylon', 'Cotton'], sizes: garmentSizes, sizeLabel: 'Size printed' },
  leather: { name: 'Leather patch', slug: 'leather-and-rubber-labels', colours: leathers, finishes: ['Deboss', 'Emboss'], sizes: patchSizes, sizeLabel: 'Patch size' },
  metal: { name: 'Metal plate', slug: 'trims-and-accessories', colours: metals, finishes: ['Engraved', 'Raised'], sizes: patchSizes, sizeLabel: 'Plate size' },
  rubber: { name: 'Rubber label', slug: 'leather-and-rubber-labels', colours: fabric, finishes: ['Raised', 'Flat print'], sizes: patchSizes, sizeLabel: 'Label size' },
}
export const designProducts = Object.keys(config) as DesignProduct[]
export const isDesignProduct = (v: string | null): v is DesignProduct => !!v && v in config

type Design = { product: DesignProduct; brand: string; line2: string; colour: string; finish: string; size: string; font: 'Serif' | 'Sans' }

const fallbackBrand = 'AIDMA'

/* ---------------- Preview drawings ---------------- */

const tex = {
  Damask: 'repeating-linear-gradient(0deg, rgb(255 255 255 / 0.06) 0 1px, transparent 1px 2px), repeating-linear-gradient(90deg, rgb(0 0 0 / 0.12) 0 1px, transparent 1px 2px)',
  Satin: 'linear-gradient(115deg, transparent 22%, rgb(255 255 255 / 0.35) 40%, transparent 58%), repeating-linear-gradient(0deg, rgb(0 0 0 / 0.03) 0 1px, transparent 1px 3px)',
  Taffeta: 'repeating-linear-gradient(90deg, rgb(255 255 255 / 0.08) 0 1px, transparent 1px 3px), repeating-linear-gradient(0deg, rgb(0 0 0 / 0.12) 0 1px, transparent 1px 3px)',
  Nylon: 'linear-gradient(115deg, transparent 30%, rgb(255 255 255 / 0.25) 45%, transparent 60%)',
  Cotton: 'radial-gradient(rgb(0 0 0 / 0.05) 0.7px, transparent 1px) 0 0 / 4px 4px',
  leather: 'radial-gradient(rgb(0 0 0 / 0.16) 0.7px, transparent 1px) 0 0 / 5px 5px, radial-gradient(rgb(255 255 255 / 0.1) 0.7px, transparent 1px) 2px 3px / 7px 7px',
} as Record<string, string>

/** Font size that keeps the brand name inside `width`. */
function fit(text: string, width: number, max: number, sans: boolean) {
  const per = sans ? 0.78 : 0.66
  return Math.max(12, Math.min(max, width / Math.max(text.length * per, 1)))
}

function Brand({ d, width, max, style }: { d: Design; width: number; max: number; style?: CSSProperties }) {
  const text = d.brand.trim() || fallbackBrand
  const sans = d.font === 'Sans'
  return (
    <span
      className={`block max-w-full overflow-hidden text-center leading-none whitespace-nowrap ${sans ? 'font-sans font-medium uppercase tracking-[0.12em]' : 'font-serif font-medium tracking-[0.04em]'}`}
      style={{ fontSize: fit(text, width, max, sans), ...style }}
    >
      {text}
    </span>
  )
}

function Preview({ d, sw }: { d: Design; sw: Swatch }) {
  const line2 = d.line2.trim()
  const sizeScale = d.size === 'Small' ? 0.84 : d.size === 'Large' ? 1.14 : 1
  const small = 'font-sans font-normal uppercase tracking-[0.2em]'
  let art: ReactNode
  switch (d.product) {
    case 'woven':
      art = (
        <div className="relative flex flex-col items-center justify-center gap-2" style={{ width: 340, height: 140, background: `${tex[d.finish]}, ${sw.bg}`, color: sw.ink }}>
          <span className="absolute inset-y-0 left-0 w-[14px] border-r border-black/20 bg-black/15" />
          <span className="absolute inset-y-0 right-0 w-[14px] border-l border-black/20 bg-black/15" />
          <span className="absolute inset-[12px] inset-x-[24px] border border-dashed opacity-30" style={{ borderColor: sw.ink }} />
          <Brand d={d} width={250} max={50} />
          {line2 && <span className={`${small} text-[11px]`}>{line2}</span>}
          <span className={`${small} text-[10px] opacity-80`}>Size {d.size}</span>
        </div>
      )
      break
    case 'swing': {
      const foil = d.finish === 'Gold foil'
      const emboss = d.finish === 'Blind emboss'
      const ink: CSSProperties = foil
        ? { backgroundImage: FOIL, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }
        : emboss
          ? { color: sw.bg, textShadow: '-1px -1px 0 rgb(255 255 255 / 0.55), 1px 1px 1px rgb(0 0 0 / 0.35)' }
          : { color: sw.ink }
      art = (
        <div className="relative flex flex-col items-center" style={{ width: 200, height: 340 }}>
          <svg width={40} height={70} viewBox="0 0 40 70" className="absolute -top-[52px] left-1/2 -translate-x-1/2" aria-hidden="true">
            <path d="M20 0C12 30 13 58 20 70C27 58 28 30 20 0" fill="none" stroke="#b49460" strokeWidth={1.5} />
          </svg>
          <div className="flex h-full w-full flex-col items-center rounded-[4px] px-5 pt-[64px] pb-6" style={{ background: sw.id === 'kraft' ? `${tex.leather}, ${sw.bg}` : sw.bg, color: sw.ink }}>
            <span className="absolute left-1/2 top-[16px] size-[16px] -translate-x-1/2 rounded-full bg-[#efe8dc]" style={{ boxShadow: foil ? '0 0 0 3px #c9973a, inset 0 1px 2px rgb(0 0 0 / 0.3)' : 'inset 0 1px 3px rgb(0 0 0 / 0.35)' }} />
            <Brand d={d} width={160} max={40} style={ink} />
            {line2 && (
              <span className={`${small} mt-3 text-[10px]`} style={foil ? { color: '#c9973a' } : undefined}>
                {line2}
              </span>
            )}
            <span className="mt-auto font-serif text-[44px] leading-none">{d.size}</span>
            <span className="mt-4 bg-white px-2 pt-2 pb-1">
              <Barcode w={110} h={28} />
            </span>
          </div>
        </div>
      )
      break
    }
    case 'care':
      art = (
        <div className="relative flex flex-col items-center gap-3 px-4 pt-6 pb-5 text-center" style={{ width: 150, height: 360, background: `${tex[d.finish]}, ${sw.bg}`, color: sw.ink }}>
          <span className="absolute inset-x-0 top-0 h-[16px] border-b border-black/15 bg-black/5" />
          <span className="mt-2 w-full">
            <Brand d={d} width={118} max={28} />
          </span>
          <span className={`${small} text-[9px] leading-relaxed`}>
            100% cotton
            <br />
            Exclusive of trims
          </span>
          <svg width={110} height={20} viewBox="0 0 44 8" fill="none" stroke="currentColor" strokeWidth={0.6} aria-hidden="true">
            <path d="M0.5 2.5h7l-1 5h-5z" />
            <path d="M12.5 7.5l3.5-6 3.5 6z" />
            <rect x={23} y={1} width={6.5} height={6.5} />
            <circle cx={26.25} cy={4.25} r={2.2} />
            <path d="M33 6.5h8l-1.5-4h-4.5c-1 0-2 1.5-2 4z" />
          </svg>
          <span className={`${small} text-[9px] leading-relaxed`}>
            Wash at 30°
            <br />
            Do not tumble dry
          </span>
          {line2 && <span className={`${small} text-[9px]`}>{line2}</span>}
          <span className="mt-auto font-serif text-[30px] leading-none">{d.size}</span>
        </div>
      )
      break
    case 'leather': {
      const deboss = d.finish === 'Deboss'
      art = (
        <div
          className="relative flex flex-col items-center justify-center gap-2 rounded-[12px]"
          style={{ width: 320, height: 200, background: `${tex.leather}, linear-gradient(150deg, rgb(255 255 255 / 0.12), rgb(0 0 0 / 0.22)), ${sw.bg}` }}
        >
          <span className="absolute inset-[10px] rounded-[8px] border-[1.5px] border-dashed border-[#f0dcbc]/55" />
          <Brand
            d={d}
            width={240}
            max={52}
            style={
              deboss
                ? { color: 'rgb(30 15 5 / 0.55)', textShadow: '0 1px 0 rgb(255 230 200 / 0.3)' }
                : { color: 'rgb(255 240 220 / 0.22)', textShadow: '0 -1px 0 rgb(255 255 255 / 0.3), 0 2px 2px rgb(0 0 0 / 0.45)' }
            }
          />
          {line2 && (
            <span className={`${small} text-[11px]`} style={{ color: 'rgb(30 15 5 / 0.5)', textShadow: '0 1px 0 rgb(255 230 200 / 0.25)' }}>
              {line2}
            </span>
          )}
        </div>
      )
      break
    }
    case 'metal': {
      const engraved = d.finish === 'Engraved'
      art = (
        <div className="relative flex flex-col items-center justify-center gap-1.5 rounded-[16px]" style={{ width: 330, height: 124, background: sw.bg }}>
          {['left-3 top-3', 'right-3 top-3', 'left-3 bottom-3', 'right-3 bottom-3'].map((pos) => (
            <span key={pos} className={`absolute ${pos} size-[10px] rounded-full bg-black/35 shadow-[inset_0_1px_1px_rgb(0_0_0/0.5),0_1px_0_rgb(255_255_255/0.5)]`} />
          ))}
          <Brand
            d={d}
            width={250}
            max={46}
            style={
              engraved
                ? { color: 'rgb(0 0 0 / 0.5)', textShadow: '0 1px 0 rgb(255 255 255 / 0.55)' }
                : { backgroundImage: sw.bg, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 2px 1px rgb(0 0 0 / 0.45))' }
            }
          />
          {line2 && (
            <span className={`${small} text-[10px]`} style={{ color: 'rgb(0 0 0 / 0.5)', textShadow: '0 1px 0 rgb(255 255 255 / 0.5)' }}>
              {line2}
            </span>
          )}
        </div>
      )
      break
    }
    case 'rubber': {
      const raised = d.finish === 'Raised'
      art = (
        <div
          className="relative flex flex-col items-center justify-center gap-2 rounded-[34px]"
          style={{ width: 300, height: 160, background: sw.bg, color: sw.ink, boxShadow: 'inset 0 0 0 6px rgb(255 255 255 / 0.12), inset 0 0 0 7px rgb(0 0 0 / 0.15)' }}
        >
          <Brand d={d} width={220} max={46} style={raised ? { textShadow: '0 3px 0 rgb(0 0 0 / 0.35), 0 -1px 0 rgb(255 255 255 / 0.3)' } : undefined} />
          {line2 && <span className={`${small} text-[11px]`}>{line2}</span>}
        </div>
      )
      break
    }
  }
  return (
    <div className="transition-transform duration-500 ease-silk" style={{ transform: `scale(${sizeScale})`, filter: 'drop-shadow(0 22px 22px rgb(60 40 20 / 0.22)) drop-shadow(0 3px 4px rgb(60 40 20 / 0.15))' }}>
      {art}
    </div>
  )
}

/* ---------------- The designer ---------------- */

const chip = (on: boolean) =>
  `border px-3.5 py-2 text-[14px] transition-colors duration-300 ${on ? 'border-navy bg-navy text-cream' : 'border-gold-soft bg-cream text-ink hover:border-navy'}`
const labelCls = 'mb-2.5 block text-[12px] font-normal uppercase tracking-[0.16em] text-muted'
const inputCls = 'w-full border border-gold-soft bg-cream px-4 py-3 text-[16px] text-ink outline-none transition-colors duration-300 hover:border-taupe focus:border-navy focus:bg-white'

export function LabelDesigner({ initial = 'woven' }: { initial?: DesignProduct }) {
  const id = useId()
  const [d, setD] = useState<Design>(() => ({
    product: initial,
    brand: fallbackBrand,
    line2: '',
    colour: config[initial].colours[0].id,
    finish: config[initial].finishes[0],
    size: config[initial].sizes.includes('M') ? 'M' : 'Medium',
    font: 'Serif',
  }))
  const cfg = config[d.product]
  const sw = cfg.colours.find((c) => c.id === d.colour) ?? cfg.colours[0]
  const set = (patch: Partial<Design>) => setD((prev) => ({ ...prev, ...patch }))

  const chooseProduct = (p: DesignProduct) => {
    const c = config[p]
    setD((prev) => ({
      ...prev,
      product: p,
      colour: c.colours.some((x) => x.id === prev.colour) ? prev.colour : c.colours[0].id,
      finish: c.finishes[0],
      size: c.sizes.includes(prev.size) ? prev.size : c.sizes.includes('M') ? 'M' : 'Medium',
    }))
  }

  const spec = [
    `Product: ${cfg.name}`,
    `Brand name: ${d.brand.trim() || fallbackBrand}`,
    d.line2.trim() ? `Second line: ${d.line2.trim()}` : '',
    `Colour: ${sw.name}`,
    `Finish: ${d.finish}`,
    `Lettering: ${d.font}`,
    `${cfg.sizeLabel}: ${d.size}`,
  ]
    .filter(Boolean)
    .join('\n')
  const send = `/contact?type=product&product=${cfg.slug}&subject=${encodeURIComponent(`Label design: ${cfg.name}`)}&design=${encodeURIComponent(spec)}#enquiry`
  const caption = `${cfg.name}, ${sw.name.toLowerCase()}, ${d.finish.toLowerCase()}`

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] border border-gold-soft bg-white/40 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      {/* Controls */}
      <form className="flex flex-col gap-7 border-b border-gold-soft p-6 sm:p-8 lg:border-r lg:border-b-0" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className={labelCls}>Product</legend>
          <div className="flex flex-wrap gap-2">
            {designProducts.map((p) => (
              <button key={p} type="button" aria-pressed={d.product === p} onClick={() => chooseProduct(p)} className={chip(d.product === p)}>
                {config[p].name}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <label htmlFor={`${id}-brand`} className={labelCls}>
              Brand name
            </label>
            <input id={`${id}-brand`} value={d.brand} maxLength={18} onChange={(e) => set({ brand: e.target.value })} className={inputCls} autoComplete="organization" />
          </div>
          <div>
            <label htmlFor={`${id}-line2`} className={labelCls}>
              Second line <span className="normal-case tracking-normal text-faint">(optional)</span>
            </label>
            <input id={`${id}-line2`} value={d.line2} maxLength={26} placeholder="e.g. London, Est. 2026" onChange={(e) => set({ line2: e.target.value })} className={inputCls} />
          </div>
        </div>

        <fieldset>
          <legend className={labelCls}>
            Colour <span className="normal-case tracking-normal text-body">{sw.name}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {cfg.colours.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-label={c.name}
                aria-pressed={c.id === sw.id}
                onClick={() => set({ colour: c.id })}
                className={`size-10 rounded-full border border-black/10 transition-shadow duration-300 ${c.id === sw.id ? 'shadow-[0_0_0_2px_#f4f0e9,0_0_0_4px_#b90c10]' : 'hover:shadow-[0_0_0_2px_#f4f0e9,0_0_0_4px_#d9be86]'}`}
                style={{ background: c.bg }}
              />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelCls}>Finish</legend>
          <div className="flex flex-wrap gap-2">
            {cfg.finishes.map((f) => (
              <button key={f} type="button" aria-pressed={d.finish === f} onClick={() => set({ finish: f })} className={chip(d.finish === f)}>
                {f}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <label htmlFor={`${id}-size`} className={labelCls}>
              {cfg.sizeLabel}
            </label>
            <select id={`${id}-size`} value={d.size} onChange={(e) => set({ size: e.target.value })} className={inputCls}>
              {cfg.sizes.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <fieldset>
            <legend className={labelCls}>Lettering</legend>
            <div className="flex gap-2">
              {(['Serif', 'Sans'] as const).map((f) => (
                <button key={f} type="button" aria-pressed={d.font === f} onClick={() => set({ font: f })} className={`${chip(d.font === f)} flex-1 ${f === 'Serif' ? 'font-serif text-[16px]' : ''}`}>
                  {f}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col gap-4 border-t border-gold-soft pt-6">
          <Link to={send} className="btn btn-red w-full">
            Email this design to AIDMA
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <p className="text-[14px] leading-relaxed text-muted">A preview to start the conversation, not an order. Our team confirms materials and details with you.</p>
        </div>
      </form>

      {/* Live preview */}
      <div
        className="relative flex min-h-[440px] items-center justify-center overflow-hidden p-10 pt-20 lg:min-h-[620px]"
        style={{
          backgroundColor: '#faf7f1',
          backgroundImage: 'linear-gradient(rgb(201 151 58 / 0.12) 1px, transparent 1px), linear-gradient(90deg, rgb(201 151 58 / 0.12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        role="img"
        aria-label={`Preview: ${caption}, reading ${d.brand.trim() || fallbackBrand}${d.line2.trim() ? `, ${d.line2.trim()}` : ''}.`}
      >
        <div key={d.product} className="animate-rise max-sm:scale-[0.82] xl:scale-[1.28]">
          <Preview d={d} sw={sw} />
        </div>
        <p className="absolute bottom-5 left-6 text-[14px] font-normal text-ink first-letter:uppercase max-sm:bottom-11 max-sm:right-6">{caption}</p>
        <p className="absolute bottom-5 right-6 flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-muted">
          <span className="size-2 rounded-full bg-[#3aa565]" aria-hidden="true" />
          Live preview
        </p>
      </div>
    </div>
  )
}

/* ---------------- Showcase (Home) ---------------- */

const showcase: Design[] = [
  { product: 'swing', brand: 'YOUR BRAND', line2: 'Est. 2026', colour: 'black', finish: 'Gold foil', size: 'M', font: 'Serif' },
  { product: 'woven', brand: 'YOUR BRAND', line2: 'London', colour: 'navy', finish: 'Damask', size: 'M', font: 'Serif' },
  { product: 'leather', brand: 'YOUR BRAND', line2: 'Denim Co.', colour: 'tan', finish: 'Deboss', size: 'Medium', font: 'Serif' },
  { product: 'care', brand: 'YOUR BRAND', line2: '', colour: 'white', finish: 'Satin', size: 'M', font: 'Sans' },
  { product: 'metal', brand: 'YOUR BRAND', line2: 'Atelier', colour: 'gold', finish: 'Engraved', size: 'Medium', font: 'Sans' },
  { product: 'rubber', brand: 'YOUR BRAND', line2: '', colour: 'red', finish: 'Raised', size: 'Medium', font: 'Sans' },
]

/**
 * A self-playing window onto the designer: it steps through ready-made designs, drawn by the same
 * preview as the real tool. Rests while pointed at; a product tab can be chosen by hand.
 */
export function DesignShowcase() {
  const [i, setI] = useState(0)
  const [rest, setRest] = useState(false)
  useEffect(() => {
    if (rest || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((n) => (n + 1) % showcase.length), 3000)
    return () => window.clearInterval(t)
  }, [rest])
  const d = showcase[i]
  const cfg = config[d.product]
  const sw = cfg.colours.find((c) => c.id === d.colour) ?? cfg.colours[0]

  return (
    <div className="overflow-hidden rounded-[6px] bg-cream text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)]" onMouseEnter={() => setRest(true)} onMouseLeave={() => setRest(false)}>
      <div className="flex items-center gap-2 border-b border-gold-soft/70 px-4 py-3">
        {['#e0b3a8', '#e8d29b', '#b7cfa9'].map((c) => (
          <span key={c} aria-hidden="true" className="size-2.5 rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-3 text-[11px] uppercase tracking-[0.2em] text-muted">AIDMA label designer</span>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b border-gold-soft/70 px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Example designs">
        {showcase.map((s, n) => (
          <button
            key={s.product}
            type="button"
            role="tab"
            aria-selected={n === i}
            onClick={() => {
              setI(n)
              setRest(true)
            }}
            className={`shrink-0 border-b-2 px-3 py-2.5 text-[12px] transition-colors ${n === i ? 'border-crimson text-ink' : 'border-transparent text-muted hover:text-ink'}`}
          >
            {config[s.product].name}
          </button>
        ))}
      </div>
      <div
        className="relative flex h-[300px] items-center justify-center overflow-hidden sm:h-[360px]"
        style={{
          backgroundColor: '#faf7f1',
          backgroundImage: 'linear-gradient(rgb(201 151 58 / 0.12) 1px, transparent 1px), linear-gradient(90deg, rgb(201 151 58 / 0.12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        role="img"
        aria-label={`Example: ${cfg.name}, ${sw.name.toLowerCase()}, ${d.finish.toLowerCase()}`}
      >
        <div key={i} className="animate-rise scale-[0.8] sm:scale-95">
          <Preview d={d} sw={sw} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-gold-soft/70 px-4 py-3 text-[12px]">
        {[cfg.name, sw.name, d.finish, d.font].map((t) => (
          <span key={t} className="border border-gold-soft bg-white/60 px-2.5 py-1 text-muted">
            {t}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted">
          <span className="size-2 rounded-full bg-[#3aa565]" aria-hidden="true" />
          Live preview
        </span>
      </div>
    </div>
  )
}
