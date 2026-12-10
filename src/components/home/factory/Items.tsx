import type { CSSProperties, ReactNode } from 'react'
import logoInk from '../../../assets/images/logo-ink.png'
import logoLight from '../../../assets/images/logo-light.png'
import logo from '../../../assets/images/logo.png'

/*
 * The products that hang on the line, drawn in code around the real AIDMA logo files.
 * The one-colour logo is used as a mask, so it can be printed, foiled, embossed or debossed in any colour.
 */

export const FOIL = 'linear-gradient(110deg,#9c6b1c 0%,#f3d48a 26%,#c9973a 44%,#fbe7b0 60%,#b07f2c 78%,#e7c278 100%)'

export type LogoLook = 'colour' | 'light' | 'foil' | 'emboss' | 'deboss' | 'raised' | 'navy' | 'crimson' | 'ink' | 'ivory' | 'brown'

const inks = { navy: '#0b1660', crimson: '#b90c10', ink: '#1f1c19', ivory: '#f4f0e9', brown: '#4a2f18' }

function Mask({ w, bg, className = '' }: { w: number; bg: string; className?: string }) {
  const m = `url(${logoInk})`
  const style: CSSProperties = {
    width: w,
    height: Math.round(w * 0.35),
    background: bg,
    backgroundSize: '220% 100%',
    WebkitMaskImage: m,
    maskImage: m,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  }
  return <span className={`block ${className}`} style={style} />
}

/** The AIDMA logo in a given finish. `base` is the surface colour, for blind embossing. */
export function Logo({ look, w, base = '#f7f2e8' }: { look: LogoLook; w: number; base?: string }) {
  switch (look) {
    case 'colour':
      return <img src={logo} alt="" draggable={false} className="block h-auto select-none" style={{ width: w }} />
    case 'light':
      return <img src={logoLight} alt="" draggable={false} className="block h-auto select-none" style={{ width: w }} />
    case 'foil':
      return <Mask w={w} bg={FOIL} className="factory-foil" />
    case 'emboss':
      return (
        <span className="block" style={{ filter: 'drop-shadow(-0.8px -0.8px 0 rgb(255 255 255 / 1)) drop-shadow(1px 1px 0.6px rgb(0 0 0 / 0.42))' }}>
          <Mask w={w} bg={base} />
        </span>
      )
    case 'deboss':
      return (
        <span className="block" style={{ filter: 'drop-shadow(0.8px 0.8px 0 rgb(255 225 190 / 0.35))' }}>
          <Mask w={w} bg="rgb(40 20 8 / 0.85)" />
        </span>
      )
    case 'raised':
      return (
        <span className="block" style={{ filter: 'drop-shadow(0 1.5px 0 rgb(0 0 0 / 0.35)) drop-shadow(0 -0.6px 0 rgb(255 255 255 / 0.45))' }}>
          <Mask w={w} bg="#f4f0e9" />
        </span>
      )
    default:
      return <Mask w={w} bg={inks[look]} />
  }
}

/* ---------------- Small printed details ---------------- */

const BARS = [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1, 2, 1, 3, 1, 2]
export function Barcode({ w, h, color = '#1f1c19' }: { w: number; h: number; color?: string }) {
  let x = 0
  const rects: ReactNode[] = []
  BARS.forEach((b, i) => {
    if (i % 2 === 0) rects.push(<rect key={i} x={x} y={0} width={b} height={h} />)
    x += b
  })
  return (
    <svg width={w} height={h} viewBox={`0 0 ${x} ${h}`} preserveAspectRatio="none" fill={color} aria-hidden="true">
      {rects}
    </svg>
  )
}

/* A fixed, decorative QR-style pattern (not a working code). */
const QR_N = 15
const qrCells: [number, number][] = (() => {
  const cells: [number, number][] = []
  let s = 20260
  const finder = (x: number, y: number) => (x < 5 && y < 5) || (x >= QR_N - 5 && y < 5) || (x < 5 && y >= QR_N - 5)
  for (let y = 0; y < QR_N; y++)
    for (let x = 0; x < QR_N; x++) {
      if (finder(x, y)) continue
      s = (s * 1103515245 + 12345) & 0x7fffffff
      if ((s >> 16) & 1) cells.push([x, y])
    }
  return cells
})()
export function Qr({ size, color = '#0b1660' }: { size: number; color?: string }) {
  const f = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x + 0.5} y={y + 0.5} width={4} height={4} fill="none" stroke={color} strokeWidth={1} />
      <rect x={x + 1.5} y={y + 1.5} width={2} height={2} fill={color} />
    </g>
  )
  return (
    <svg width={size} height={size} viewBox={`0 0 ${QR_N} ${QR_N}`} shapeRendering="crispEdges" aria-hidden="true">
      {qrCells.map(([x, y]) => (
        <rect key={`${x}.${y}`} x={x} y={y} width={1} height={1} fill={color} />
      ))}
      {f(0, 0)}
      {f(QR_N - 5, 0)}
      {f(0, QR_N - 5)}
    </svg>
  )
}

/** RFID inlay: a meandering antenna with a chip in the middle. */
export function Inlay({ w = 60 }: { w?: number }) {
  return (
    <svg width={w} height={w * 0.42} viewBox="0 0 60 25" fill="none" aria-hidden="true">
      <path
        d="M30 12.5H24V4H19V21H14V4H9V21H4V12.5M36 12.5H36V4H41V21H46V4H51V21H56V12.5"
        stroke="#a7aeb8"
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <rect x={26.5} y={9.5} width={7} height={6} rx={1} fill="#c9973a" />
    </svg>
  )
}

function CareIcons({ color = '#3f3933' }: { color?: string }) {
  return (
    <svg width={44} height={8} viewBox="0 0 44 8" fill="none" stroke={color} strokeWidth={0.7} aria-hidden="true">
      <path d="M0.5 2.5h7l-1 5h-5z" />
      <path d="M12.5 7.5l3.5-6 3.5 6z" />
      <rect x={23} y={1} width={6.5} height={6.5} />
      <circle cx={26.25} cy={4.25} r={2.2} />
      <path d="M33 6.5h8l-1.5-4h-4.5c-1 0-2 1.5-2 4z" />
    </svg>
  )
}

const tiny = 'font-sans font-normal uppercase leading-[1.25] tracking-[0.08em]'

/** Little gold bulldog clip that labels hang from. */
function Clip({ top = -6 }: { top?: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 z-10 h-[10px] w-[14px] -translate-x-1/2 rounded-[2px]"
      style={{ top, background: FOIL, boxShadow: 'inset 0 -2px 0 rgb(0 0 0 / 0.2)' }}
    />
  )
}

/* ---------------- Hang tags ---------------- */

export type TagTone = 'ivory' | 'white' | 'oat' | 'kraft' | 'navy' | 'black' | 'crimson'
export type TagSpec = {
  t: 'tag'
  shape: 'rect' | 'slim' | 'clipped' | 'arch' | 'round' | 'tearoff'
  tone: TagTone
  logo: LogoLook
  extra?: 'barcode' | 'qr' | 'rfid' | 'price' | 'size' | 'lines'
  eyelet?: boolean
}

const paperTex = 'repeating-linear-gradient(90deg, rgb(0 0 0 / 0.02) 0 1px, transparent 1px 3px)'
const kraftTex =
  'radial-gradient(rgb(90 60 30 / 0.2) 0.6px, transparent 0.9px) 0 0 / 5px 5px, radial-gradient(rgb(255 240 210 / 0.2) 0.6px, transparent 0.9px) 2px 3px / 7px 7px'
const tones: Record<TagTone, { bg: string; text: string; tex: string }> = {
  ivory: { bg: '#f7f2e8', text: '#5f574e', tex: paperTex },
  white: { bg: '#ffffff', text: '#5f574e', tex: paperTex },
  oat: { bg: '#e7ddcc', text: '#5f574e', tex: paperTex },
  kraft: { bg: '#c39e6d', text: '#3d2a17', tex: kraftTex },
  navy: { bg: '#0b1f52', text: '#d9be86', tex: paperTex },
  black: { bg: '#1f1c19', text: '#d9be86', tex: paperTex },
  crimson: { bg: '#a30c10', text: '#f4dcc0', tex: paperTex },
}
const tagSize = { rect: [80, 150], slim: [64, 150], clipped: [82, 150], arch: [84, 150], round: [112, 112], tearoff: [82, 160] } as const
const tagShape: Partial<Record<TagSpec['shape'], CSSProperties>> = {
  clipped: { clipPath: 'polygon(20% 0, 80% 0, 100% 11%, 100% 100%, 0 100%, 0 11%)' },
  arch: { borderRadius: '42px 42px 4px 4px' },
  round: { borderRadius: '50%' },
}

function Hole({ eyelet, top = 8 }: { eyelet?: boolean; top?: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 size-[10px] -translate-x-1/2 rounded-full"
      style={{
        top,
        background: '#efe8dc',
        boxShadow: eyelet ? '0 0 0 2.5px #c9973a, inset 0 1px 2px rgb(0 0 0 / 0.3)' : 'inset 0 1px 2px rgb(0 0 0 / 0.35)',
      }}
    />
  )
}

function Tag({ shape, tone, logo: look, extra, eyelet }: TagSpec) {
  const [w, h] = tagSize[shape]
  const c = tones[tone]
  const dark = tone === 'navy' || tone === 'black' || tone === 'crimson'
  const logoW = shape === 'round' ? 72 : shape === 'slim' ? 50 : 58
  return (
    <div
      className="relative flex flex-col items-center overflow-hidden rounded-[3px]"
      style={{ width: w, height: h, background: `${c.tex}, ${c.bg}`, color: c.text, ...tagShape[shape] }}
    >
      {shape === 'tearoff' && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[26px]" style={{ background: tone === 'navy' ? '#b90c10' : '#0b1f52' }} />}
      <Hole eyelet={eyelet} top={shape === 'round' ? 10 : 8} />
      <div className={`flex flex-1 flex-col items-center ${shape === 'round' ? 'justify-center pt-3' : shape === 'tearoff' ? 'pt-[36px]' : 'pt-[34px]'}`}>
        <Logo look={look} w={logoW} base={c.bg} />
        {extra === 'lines' && (
          <span aria-hidden="true" className="mt-4 flex flex-col items-center gap-[5px] opacity-40">
            <i className="block h-[2px] w-10 bg-current" />
            <i className="block h-[2px] w-7 bg-current" />
            <i className="block h-[2px] w-9 bg-current" />
          </span>
        )}
        {extra === 'size' && <span className="mt-3 font-serif text-[26px] leading-none">M</span>}
        {extra === 'qr' && (
          <span className="mt-4 flex flex-col items-center gap-1.5">
            <span className="block bg-white p-[3px]">
              <Qr size={38} color={dark ? '#0b1f52' : '#0b1660'} />
            </span>
            <span className={`${tiny} text-[5.5px]`}>Scan for care</span>
          </span>
        )}
      </div>
      {extra === 'barcode' && (
        <span className="mb-3 flex flex-col items-center gap-1 bg-white px-1.5 pt-1.5 pb-1">
          <Barcode w={54} h={20} />
          <span className={`${tiny} text-[5.5px] text-ink`}>5 012345 678900</span>
        </span>
      )}
      {extra === 'rfid' && (
        <span className="mb-4 flex flex-col items-center gap-1">
          <Inlay w={58} />
          <span className={`${tiny} text-[6px]`}>RFID · UHF</span>
        </span>
      )}
      {extra === 'price' && (
        <span className="mb-2 flex w-full flex-col items-center">
          <span aria-hidden="true" className="mb-2 w-full border-t border-dashed border-current opacity-40" />
          <Barcode w={46} h={12} color={dark ? '#f4f0e9' : '#1f1c19'} />
          <span className="mt-1 font-serif text-[15px] leading-none">£ 49.00</span>
        </span>
      )}
    </div>
  )
}

/* ---------------- Woven labels ---------------- */

export type WovenSpec = {
  t: 'woven'
  tone: 'navy' | 'ivory' | 'black' | 'oat' | 'crimson'
  finish: 'damask' | 'satin' | 'taffeta'
  fold: 'flat' | 'end' | 'centre' | 'loop' | 'size'
  logo: LogoLook
}
const wovenBg = { navy: '#0d2257', ivory: '#f3ecdf', black: '#1c1a18', oat: '#ddd2bf', crimson: '#9e0d12' }
const wovenTex = {
  damask: 'repeating-linear-gradient(0deg, rgb(255 255 255 / 0.06) 0 1px, transparent 1px 2px), repeating-linear-gradient(90deg, rgb(0 0 0 / 0.12) 0 1px, transparent 1px 2px)',
  satin: 'linear-gradient(115deg, transparent 22%, rgb(255 255 255 / 0.5) 40%, transparent 58%), repeating-linear-gradient(0deg, rgb(0 0 0 / 0.03) 0 1px, transparent 1px 3px)',
  taffeta: 'repeating-linear-gradient(90deg, rgb(255 255 255 / 0.08) 0 1px, transparent 1px 3px), repeating-linear-gradient(0deg, rgb(0 0 0 / 0.12) 0 1px, transparent 1px 3px)',
}
const wovenSize = { flat: [124, 50], end: [124, 50], centre: [62, 112], loop: [58, 100], size: [52, 52] } as const

function Woven({ tone, finish, fold, logo: look }: WovenSpec) {
  const [w, h] = wovenSize[fold]
  const light = tone === 'ivory' || tone === 'oat'
  return (
    <div className="relative" style={{ width: w, height: h }}>
      <Clip />
      <div
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
        style={{
          background: `${wovenTex[finish]}, ${wovenBg[tone]}`,
          borderRadius: fold === 'loop' ? '26px 26px 2px 2px' : 2,
          boxShadow: 'inset 0 0 0 1px rgb(0 0 0 / 0.12)',
        }}
      >
        {fold === 'end' && (
          <>
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[10px] border-r border-black/20 bg-black/15" />
            <span aria-hidden="true" className="absolute inset-y-0 right-0 w-[10px] border-l border-black/20 bg-black/15" />
          </>
        )}
        {fold === 'centre' && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[16px] border-b border-black/25 bg-black/10" />}
        {fold === 'loop' && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[30px] bg-gradient-to-b from-black/25 to-transparent" />}
        {fold === 'size' ? (
          <>
            <span className={`font-serif text-[24px] leading-none ${light ? 'text-navy' : 'text-gold-soft'}`}>M</span>
            <span className={`${tiny} mt-0.5 text-[5px] ${light ? 'text-muted' : 'text-gold-soft'}`}>EU 38</span>
          </>
        ) : (
          <span className={fold === 'centre' || fold === 'loop' ? 'mt-3' : ''}>
            <Logo look={look} w={fold === 'centre' || fold === 'loop' ? 46 : 78} base={wovenBg[tone]} />
          </span>
        )}
      </div>
    </div>
  )
}

/* ---------------- Printed fabric labels ---------------- */

export type CareSpec = { t: 'care'; variant: 'care' | 'composition' | 'size' | 'brand' | 'multi' }

const satin = `linear-gradient(115deg, transparent 20%, rgb(255 255 255 / 0.7) 38%, transparent 56%), #fbfaf5`

function Care({ variant }: CareSpec) {
  if (variant === 'brand')
    return (
      <div className="relative" style={{ width: 118, height: 48 }}>
        <Clip />
        <div className="flex h-full w-full items-center justify-center rounded-[2px]" style={{ background: satin, boxShadow: 'inset 0 0 0 1px rgb(0 0 0 / 0.08)' }}>
          <Logo look="colour" w={74} />
        </div>
      </div>
    )
  if (variant === 'size')
    return (
      <div className="relative" style={{ width: 46, height: 58 }}>
        <Clip />
        <div className="flex h-full w-full flex-col items-center justify-center rounded-[2px]" style={{ background: satin, boxShadow: 'inset 0 0 0 1px rgb(0 0 0 / 0.08)' }}>
          <span className="font-serif text-[26px] leading-none text-ink">L</span>
          <span className={`${tiny} text-[5px] text-muted`}>UK 14 · EU 42</span>
        </div>
      </div>
    )
  const multi = variant === 'multi'
  const h = variant === 'composition' ? 128 : multi ? 160 : 150
  return (
    <div className="relative" style={{ width: 56, height: h }}>
      <Clip />
      {multi && (
        <>
          <span aria-hidden="true" className="absolute inset-x-[2px] -bottom-[6px] h-full rounded-[2px] bg-[#e9e4d8]" />
          <span aria-hidden="true" className="absolute inset-x-[1px] -bottom-[3px] h-full rounded-[2px] bg-[#f1ede3]" />
        </>
      )}
      <div
        className={`${tiny} relative flex h-full w-full flex-col items-center gap-[5px] rounded-[2px] px-1.5 pt-3 text-center text-[5.5px] text-body`}
        style={{ background: satin, boxShadow: 'inset 0 0 0 1px rgb(0 0 0 / 0.08)' }}
      >
        <Logo look="ink" w={40} />
        {variant === 'composition' ? (
          <>
            <span className="mt-1">Shell</span>
            <span>95% cotton</span>
            <span>5% elastane</span>
            <span className="mt-1">Lining</span>
            <span>100% recycled polyester</span>
          </>
        ) : (
          <>
            <span className="mt-1">100% cotton</span>
            <CareIcons />
            <span>Wash at 30°</span>
            <span>Do not tumble dry</span>
            {multi && (
              <>
                <span>EN · FR · DE · ES</span>
                <span>IT · NL · PL</span>
              </>
            )}
            <span className="mt-auto mb-2.5 opacity-70">RN 000000</span>
          </>
        )}
      </div>
    </div>
  )
}

/* ---------------- Patches ---------------- */

export type PatchSpec = { t: 'patch'; material: 'leather' | 'jacron' | 'pu' | 'rubber' | 'silicone' | 'woven' }

function Ring() {
  return <span aria-hidden="true" className="absolute -top-[7px] left-1/2 z-10 size-[11px] -translate-x-1/2 rounded-full border-2 border-[#c9973a]" />
}

function Patch({ material }: PatchSpec) {
  const stitch = <span aria-hidden="true" className="absolute inset-[5px] rounded-[5px] border border-dashed border-[#f0dcbc]/60" />
  const box = 'relative flex items-center justify-center overflow-hidden'
  switch (material) {
    case 'leather':
      return (
        <div className="relative">
          <Ring />
          <div className={box} style={{ width: 104, height: 70, borderRadius: 8, background: `${kraftTex}, linear-gradient(150deg,#a0704a,#6c4426)` }}>
            {stitch}
            <Logo look="deboss" w={70} />
          </div>
        </div>
      )
    case 'jacron':
      return (
        <div className="relative">
          <Ring />
          <div
            className={box}
            style={{ width: 104, height: 62, borderRadius: 3, background: `repeating-linear-gradient(28deg, rgb(255 255 255 / 0.12) 0 1px, transparent 1px 9px), ${kraftTex}, #cdb48b` }}
          >
            <Logo look="brown" w={70} />
          </div>
        </div>
      )
    case 'pu':
      return (
        <div className="relative">
          <Ring />
          <div className={box} style={{ width: 96, height: 66, borderRadius: 6, background: '#ece5d8', boxShadow: 'inset 0 0 0 1px rgb(0 0 0 / 0.06)' }}>
            {stitch}
            <Logo look="emboss" w={66} base="#ece5d8" />
          </div>
        </div>
      )
    case 'rubber':
      return (
        <div className="relative">
          <Ring />
          <div className={box} style={{ width: 98, height: 60, borderRadius: 14, background: '#0b1f52', boxShadow: 'inset 0 0 0 3px #16306e, inset 0 0 0 4px rgb(255 255 255 / 0.08)' }}>
            <Logo look="raised" w={66} />
          </div>
        </div>
      )
    case 'silicone':
      return (
        <div className="relative">
          <Ring />
          <div className={box} style={{ width: 84, height: 84, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #d0262a, #9c0a0e 70%)', boxShadow: 'inset 0 0 0 4px rgb(255 255 255 / 0.12)' }}>
            <Logo look="raised" w={56} />
          </div>
        </div>
      )
    default:
      return (
        <div className="relative">
          <Ring />
          <div className={box} style={{ width: 100, height: 64, borderRadius: 4, background: `${wovenTex.damask}, #f3ecdf`, boxShadow: 'inset 0 0 0 3px #0d2257' }}>
            <Logo look="colour" w={66} />
          </div>
        </div>
      )
  }
}

/* ---------------- Heat transfers ---------------- */

export type TransferSpec = { t: 'transfer'; kind: 'sheet' | 'neck' | 'size' }

function Transfer({ kind }: TransferSpec) {
  if (kind === 'sheet')
    return (
      <div className="relative" style={{ width: 104, height: 80 }}>
        <Clip />
        <div
          className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2px] border border-black/10"
          style={{ background: 'linear-gradient(135deg, rgb(255 255 255 / 0.9), rgb(236 231 222 / 0.75))' }}
        >
          <Logo look="navy" w={66} />
          <span aria-hidden="true" className="absolute bottom-0 right-0 size-[22px]" style={{ background: 'linear-gradient(135deg, #e3dccf 50%, #ffffff 50%)', boxShadow: '-2px -2px 4px rgb(0 0 0 / 0.12)' }} />
        </div>
      </div>
    )
  if (kind === 'size')
    return (
      <div className="relative" style={{ width: 64, height: 64 }}>
        <Clip />
        <div className="flex h-full w-full flex-col items-center justify-center rounded-[2px]" style={{ background: `${wovenTex.taffeta}, #0d2257` }}>
          <span className="font-serif text-[28px] leading-none text-cream">S</span>
          <span className={`${tiny} text-[5.5px] text-gold-soft`}>EU 36</span>
        </div>
      </div>
    )
  return (
    <div className="relative" style={{ width: 104, height: 88 }}>
      <span aria-hidden="true" className="absolute -top-[8px] left-1/2 z-10 h-[4px] w-[84px] -translate-x-1/2 rounded-full" style={{ background: FOIL }} />
      <span aria-hidden="true" className="absolute -top-[6px] left-[10px] z-10 h-[9px] w-[8px] rounded-[2px]" style={{ background: FOIL }} />
      <span aria-hidden="true" className="absolute -top-[6px] right-[10px] z-10 h-[9px] w-[8px] rounded-[2px]" style={{ background: FOIL }} />
      <div
        className={`${tiny} flex h-full w-full flex-col items-center justify-end gap-[4px] pb-3 text-[5.5px] text-ink`}
        style={{
          background: 'radial-gradient(rgb(0 0 0 / 0.06) 0.7px, transparent 1px) 0 0 / 4px 4px, #d3cec6',
          WebkitMaskImage: 'radial-gradient(ellipse 30px 16px at 50% 0, transparent 98%, #000 100%)',
          maskImage: 'radial-gradient(ellipse 30px 16px at 50% 0, transparent 98%, #000 100%)',
        }}
      >
        <Logo look="ink" w={50} />
        <span className="font-serif text-[15px] leading-none normal-case">M</span>
        <span>100% cotton · 30°</span>
      </div>
    </div>
  )
}

/* ---------------- Packaging ---------------- */

export type PackSpec = { t: 'pack'; kind: 'bag' | 'box' | 'gift' | 'polybag'; tone: 'navy' | 'kraft' | 'ivory' | 'crimson' }
const packBg = { navy: '#0b1f52', kraft: '#c39e6d', ivory: '#f3ede2', crimson: '#a30c10' }
const packLogo: Record<PackSpec['tone'], LogoLook> = { navy: 'light', kraft: 'ink', ivory: 'colour', crimson: 'ivory' }

function Pack({ kind, tone }: PackSpec) {
  const bg = tone === 'kraft' ? `${kraftTex}, ${packBg.kraft}` : packBg[tone]
  if (kind === 'bag')
    return (
      <div className="relative flex flex-col items-center" style={{ width: 96 }}>
        <svg width={96} height={32} viewBox="0 0 96 32" fill="none" aria-hidden="true" className="-mb-[2px]">
          <path d="M30 32C30 10 38 2 48 2S66 10 66 32" stroke={tone === 'navy' ? '#d9be86' : '#0b1f52'} strokeWidth={2.6} strokeLinecap="round" />
        </svg>
        <div className="relative flex items-center justify-center" style={{ width: 96, height: 104, background: bg }}>
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[10px] bg-black/15" />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[8px] bg-black/10" />
          <span aria-hidden="true" className="absolute inset-y-0 right-0 w-[8px] bg-black/10" />
          <Logo look={packLogo[tone]} w={62} />
        </div>
      </div>
    )
  if (kind === 'box')
    return (
      <div className="relative" style={{ width: 108, height: 84 }}>
        <svg width={30} height={14} viewBox="0 0 30 14" fill="none" className="absolute -top-[10px] left-1/2 z-10 -translate-x-1/2" aria-hidden="true">
          <path d="M15 10C9 2 2 2 4 8s9 2 11 2 9 4 11-2-5-6-11 2" stroke="#8a6a3c" strokeWidth={1.6} />
        </svg>
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2px]" style={{ background: bg }}>
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[16px] bg-white/15" />
          <span aria-hidden="true" className="absolute inset-x-0 top-[16px] h-px bg-black/15" />
          <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#8a6a3c]/80" />
          <span className="relative bg-transparent px-1">
            <Logo look={packLogo[tone]} w={64} />
          </span>
        </div>
      </div>
    )
  if (kind === 'gift')
    return (
      <div className="relative" style={{ width: 88, height: 88 }}>
        <svg width={40} height={18} viewBox="0 0 40 18" fill="none" className="absolute -top-[12px] left-[26%] z-10 -translate-x-1/2" aria-hidden="true">
          <path d="M20 14C12 0 2 2 6 10s12 4 14 4 10 4 14-4-6-10-14 4" fill="#c9973a" stroke="#a87a2a" strokeWidth={1} />
        </svg>
        <div className="relative h-full w-full overflow-hidden rounded-[2px]" style={{ background: bg }}>
          <span aria-hidden="true" className="absolute inset-y-0 left-[22%] w-[9px]" style={{ background: FOIL }} />
          <span aria-hidden="true" className="absolute inset-x-0 top-[24%] h-[9px]" style={{ background: FOIL }} />
          <span className="absolute bottom-[16px] right-[8px]">
            <Logo look="foil" w={46} />
          </span>
        </div>
      </div>
    )
  return (
    <div className="relative" style={{ width: 94, height: 128 }}>
      <div
        className="relative flex h-full w-full flex-col items-center overflow-hidden rounded-[3px] border border-white/90"
        style={{ background: 'linear-gradient(120deg, rgb(255 255 255 / 0.65), rgb(255 255 255 / 0.3) 45%, rgb(255 255 255 / 0.6))' }}
      >
        <span aria-hidden="true" className="absolute left-1/2 top-[7px] h-[6px] w-[22px] -translate-x-1/2 rounded-full bg-[#efe8dc] shadow-[inset_0_1px_2px_rgb(0_0_0/0.3)]" />
        <span aria-hidden="true" className="absolute inset-x-0 top-[20px] h-px bg-black/10" />
        {/* A folded garment inside */}
        <span className="relative mt-[30px] flex h-[78px] w-[66px] justify-center rounded-[2px]" style={{ background: packBg[tone === 'kraft' ? 'navy' : tone] }}>
          <span aria-hidden="true" className="absolute top-0 h-[12px] w-[24px] rounded-b-full bg-black/25" />
          <span aria-hidden="true" className="absolute top-[3px] h-[5px] w-[12px] bg-[#f3ecdf]" />
        </span>
        <span className={`${tiny} mt-1.5 text-[4.5px] text-muted`}>Keep away from children</span>
      </div>
    </div>
  )
}

/* ---------------- Self-adhesive roll ---------------- */

export type StickerSpec = { t: 'stickers' }

function Stickers() {
  return (
    <div className="relative flex flex-col items-center" style={{ width: 60 }}>
      <span aria-hidden="true" className="relative z-10 grid size-[40px] place-items-center rounded-full" style={{ background: 'radial-gradient(circle, #8b6a3a 0 5px, #f6f2ea 5px 8px, #efe2bf 8px)' }} />
      <div className="-mt-[16px] flex w-[48px] flex-col items-center gap-[7px] rounded-b-[2px] pt-[22px] pb-3" style={{ background: '#efe2bf' }}>
        <span className="flex flex-col items-center gap-0.5 rounded-[2px] bg-white px-1 py-1">
          <Barcode w={32} h={12} />
          <span className={`${tiny} text-[4.5px] text-ink`}>0426 · M</span>
        </span>
        <span className="grid size-[22px] place-items-center rounded-full bg-crimson font-serif text-[13px] leading-none text-white">M</span>
        <span className="rounded-[2px] bg-white px-1.5 py-0.5 font-serif text-[11px] leading-tight text-ink">£25</span>
      </div>
    </div>
  )
}

/* ---------------- One item ---------------- */

export type ItemSpec = { label: string } & (TagSpec | WovenSpec | CareSpec | PatchSpec | TransferSpec | PackSpec | StickerSpec)

/**
 * Returns the drawing and `attach`, the point (px from the item's top) the string ties on to,
 * and whether the string is a loop through a hole or a single line to a clip.
 */
export function renderItem(spec: ItemSpec): { node: ReactNode; attach: number; loop: boolean } {
  switch (spec.t) {
    case 'tag':
      return { node: <Tag {...spec} />, attach: spec.shape === 'round' ? 15 : 13, loop: true }
    case 'woven':
      return { node: <Woven {...spec} />, attach: -6, loop: false }
    case 'care':
      return { node: <Care {...spec} />, attach: -6, loop: false }
    case 'patch':
      return { node: <Patch {...spec} />, attach: -7, loop: false }
    case 'transfer':
      return { node: <Transfer {...spec} />, attach: spec.kind === 'neck' ? -8 : -6, loop: false }
    case 'pack':
      return {
        node: <Pack {...spec} />,
        attach: spec.kind === 'polybag' ? 10 : spec.kind === 'bag' ? 2 : spec.kind === 'gift' ? -8 : -6,
        loop: spec.kind === 'polybag',
      }
    case 'stickers':
      return { node: <Stickers />, attach: 20, loop: false }
  }
}
