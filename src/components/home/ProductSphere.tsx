import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import creativeCollections from '../../assets/images/creative-collections.jpg'
import embossedTag from '../../assets/images/embossed-a-hang-tag.jpg'
import foilTagDark from '../../assets/images/foil-hang-tag-red-dark.jpg'
import hangTag from '../../assets/images/hang-tag.jpg'
import collar from '../../assets/images/label-collar.jpg'
import jacket from '../../assets/images/label-jacket.jpg'
import logo from '../../assets/images/logo.png'
import materials from '../../assets/images/materials-finishes.jpg'
import boxes from '../../assets/images/packaging-boxes.jpg'
import printedJacket from '../../assets/images/printed-label-jacket.jpg'
import printedCollar from '../../assets/images/printed-label-shirt-collar.jpg'
import qrTag from '../../assets/images/qr-hang-tag.jpg'
import recycled from '../../assets/images/recycled-materials.jpg'
import sustainableTrims from '../../assets/images/sustainable-trims.jpg'
import sampleBook from '../../assets/images/trend-sample-book.jpg'
import trimsBranded from '../../assets/images/trims-branded.jpg'
import { renderItem, type ItemSpec } from './factory/Items'

/*
 * The product globe: AIDMA's photographs and the drawn tags, labels and patches from the factory
 * line, placed evenly over a ball. It turns on its own, and can be dragged (mouse or touch), spun
 * with the arrow keys, and clicked through to the product.
 *
 * Each piece gets its own 3D transform every frame (no preserve-3d), so the order front-to-back
 * is set with z-index and the pieces at the back fade out and stop taking clicks.
 */

const P = '/products/'
type Piece = { label: string; to: string } & ({ photo: string } | { item: ItemSpec })

const photos: Piece[] = [
  { label: 'Hangtags & swing tickets', to: P + 'hangtags-and-swing-tickets', photo: hangTag },
  { label: 'Woven labels', to: P + 'woven-labels', photo: collar },
  { label: 'Paper & cardboard packaging', to: P + 'paper-and-cardboard-packaging', photo: boxes },
  { label: 'Printed labels', to: P + 'printed-labels', photo: printedCollar },
  { label: 'Embossed hangtags', to: P + 'hangtags-and-swing-tickets', photo: embossedTag },
  { label: 'Leather & branded trims', to: P + 'leather-and-rubber-labels', photo: trimsBranded },
  { label: 'Connected QR tags', to: '/innovation-technology', photo: qrTag },
  { label: 'Creative collections', to: '/inspiration', photo: creativeCollections },
  { label: 'Foil hangtags', to: P + 'hangtags-and-swing-tickets', photo: foilTagDark },
  { label: 'Trims & accessories', to: P + 'trims-and-accessories', photo: sustainableTrims },
  { label: 'Woven labels', to: P + 'woven-labels', photo: jacket },
  { label: 'Materials & finishes', to: '/inspiration', photo: materials },
  { label: 'Printed labels', to: P + 'printed-labels', photo: printedJacket },
  { label: 'Recycled materials', to: '/sustainability', photo: recycled },
  { label: 'Trend & sample books', to: '/inspiration', photo: sampleBook },
]

type Unlabelled<T> = T extends unknown ? Omit<T, 'label'> : never
const item = (label: string, to: string, spec: Unlabelled<ItemSpec>): Piece => ({ label, to, item: { label, ...spec } as ItemSpec })
const items: Piece[] = [
  item('Damask woven label', P + 'woven-labels', { t: 'woven', tone: 'navy', finish: 'damask', fold: 'flat', logo: 'light' }),
  item('Gold foil hangtag', P + 'hangtags-and-swing-tickets', { t: 'tag', shape: 'rect', tone: 'black', logo: 'foil', eyelet: true }),
  item('Care label', P + 'printed-labels', { t: 'care', variant: 'care' }),
  item('Leather patch', P + 'leather-and-rubber-labels', { t: 'patch', material: 'leather' }),
  item('Round swing ticket', P + 'hangtags-and-swing-tickets', { t: 'tag', shape: 'round', tone: 'ivory', logo: 'crimson' }),
  item('Gift box', P + 'paper-and-cardboard-packaging', { t: 'pack', kind: 'gift', tone: 'navy' }),
  item('RFID tag', '/innovation-technology', { t: 'tag', shape: 'rect', tone: 'white', logo: 'navy', extra: 'rfid' }),
  item('Satin woven label', P + 'woven-labels', { t: 'woven', tone: 'ivory', finish: 'satin', fold: 'end', logo: 'colour' }),
  item('Tagless neck transfer', P + 'heat-transfers', { t: 'transfer', kind: 'neck' }),
  item('Blind embossed tag', P + 'hangtags-and-swing-tickets', { t: 'tag', shape: 'arch', tone: 'ivory', logo: 'emboss' }),
  item('Rubber patch', P + 'leather-and-rubber-labels', { t: 'patch', material: 'rubber' }),
  item('Kraft bag', P + 'paper-and-cardboard-packaging', { t: 'pack', kind: 'bag', tone: 'kraft' }),
  item('QR hangtag', '/innovation-technology', { t: 'tag', shape: 'rect', tone: 'ivory', logo: 'navy', extra: 'qr' }),
  item('Stickers', P + 'self-adhesive-labels', { t: 'stickers' }),
  item('Composition label', P + 'printed-labels', { t: 'care', variant: 'composition' }),
  item('Loop woven label', P + 'woven-labels', { t: 'woven', tone: 'crimson', finish: 'damask', fold: 'loop', logo: 'ivory' }),
]

// Photos and drawings take turns, so neither bunches up on one side of the ball.
const pieces: Piece[] = items.flatMap((it, i) => (photos[i] ? [it, photos[i]] : [it]))
const N = pieces.length

// Even spread over the ball (Fibonacci sphere). y points down, z towards the viewer, as in CSS.
const points = pieces.map((_, i) => {
  const y = 1 - (2 * (i + 0.5)) / N
  const r = Math.sqrt(1 - y * y)
  const th = i * Math.PI * (3 - Math.sqrt(5))
  return [Math.cos(th) * r, y, Math.sin(th) * r] as const
})

/* Small 3×3 rotation maths, row-major. */
type M = number[]
const mul = (a: M, b: M): M => {
  const o = new Array(9)
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c]
  return o
}
const rotX = (t: number): M => {
  const c = Math.cos(t), s = Math.sin(t)
  return [1, 0, 0, 0, c, -s, 0, s, c]
}
const rotY = (t: number): M => {
  const c = Math.cos(t), s = Math.sin(t)
  return [c, 0, s, 0, 1, 0, -s, 0, c]
}
/** Rounding drift slowly skews the matrix: pull it back to a pure rotation. */
const tidy = (m: M): M => {
  const a = [m[0], m[1], m[2]]
  let n = Math.hypot(a[0], a[1], a[2])
  a[0] /= n; a[1] /= n; a[2] /= n
  const b = [m[3], m[4], m[5]]
  const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  b[0] -= d * a[0]; b[1] -= d * a[1]; b[2] -= d * a[2]
  n = Math.hypot(b[0], b[1], b[2])
  b[0] /= n; b[1] /= n; b[2] /= n
  const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  return [...a, ...b, ...c]
}

const RING = 'AIDMA UK · Woven labels · Hangtags · Printed labels · Heat transfers · Leather patches · Packaging · Trims · RFID & QR · '
const DRAG = 0.0065 // radians per pixel dragged

export function ProductSphere() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const ballRef = useRef<HTMLDivElement>(null)
  const tileRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const drawRefs = useRef<(HTMLDivElement | null)[]>([])
  const [size, setSize] = useState(440)
  const [hover, setHover] = useState<number | null>(null)
  const [front, setFront] = useState(0)
  const st = useRef({
    R: rotX(-0.28),
    vx: 0,
    vy: 0,
    down: false,
    dragging: false,
    suppress: false,
    x: 0,
    y: 0,
    t: 0,
    sx: 0,
    sy: 0,
    hover: false,
    grow: 0,
    front: 0,
  })

  const tile = Math.round(size * 0.168)

  // Size to the column, up to 480px.
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize(Math.max(260, Math.min(480, Math.floor(e.contentRect.width)))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Fit each drawing inside its tile.
  useEffect(() => {
    drawRefs.current.forEach((el) => {
      if (!el) return
      const w = el.offsetWidth, h = el.offsetHeight
      if (!w || !h) return
      el.style.transform = `translate(-50%, -50%) scale(${Math.min((tile * 1.05) / w, (tile * 1.3) / h)})`
    })
  }, [tile])

  // The animation loop: runs only while the ball is on screen.
  useEffect(() => {
    const ball = ballRef.current
    if (!ball) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const s = st.current
    if (reduce) s.grow = 1
    let raf = 0
    let last = 0
    let frame = 0

    const draw = () => {
      const g = 1 - Math.pow(1 - s.grow, 3)
      const r = size * 0.355 * g
      const R = s.R
      let best = -2
      let bestI = s.front
      for (let i = 0; i < N; i++) {
        const el = tileRefs.current[i]
        if (!el) continue
        const [px, py, pz] = points[i]
        const x = R[0] * px + R[1] * py + R[2] * pz
        const y = R[3] * px + R[4] * py + R[5] * pz
        const z = R[6] * px + R[7] * py + R[8] * pz
        const a = Math.atan2(x, z)
        const b = -Math.asin(Math.max(-1, Math.min(1, y)))
        el.style.transform = `translate3d(${(x * r).toFixed(2)}px, ${(y * r).toFixed(2)}px, ${(z * r).toFixed(2)}px) rotateY(${a.toFixed(4)}rad) rotateX(${b.toFixed(4)}rad)`
        el.style.zIndex = String(Math.round((z + 1) * 100))
        el.style.opacity = (g * (0.14 + 0.86 * Math.max(0, Math.min(1, (z + 0.3) / 1.2)))).toFixed(3)
        el.style.pointerEvents = z > 0 ? 'auto' : 'none'
        // The piece facing the viewer: nearest the centre of the front of the ball.
        const facing = z - Math.hypot(x, y) * 0.6
        if (facing > best) {
          best = facing
          bestI = i
        }
      }
      if (bestI !== s.front && frame % 6 === 0) {
        s.front = bestI
        setFront(bestI)
      }
    }

    const tick = (now: number) => {
      const dt = last ? Math.min(3, (now - last) / 16.667) : 1
      last = now
      frame++
      if (s.grow < 1) s.grow = Math.min(1, s.grow + 0.018 * dt)
      if (!s.dragging) {
        // Let a flick coast, then settle back to the slow turn.
        const auto = reduce ? 0 : s.hover ? 0.0011 : 0.0042
        const k = 1 - Math.pow(0.955, dt)
        s.vy += (auto - s.vy) * k
        s.vx += (0 - s.vx) * k
        if (s.vx || s.vy) s.R = mul(rotY(s.vy * dt), mul(rotX(s.vx * dt), s.R))
      }
      if (frame % 90 === 0) s.R = tidy(s.R)
      draw()
      raf = requestAnimationFrame(tick)
    }

    draw()
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf)
        last = 0
        if (e.isIntersecting) raf = requestAnimationFrame(tick)
      },
      { rootMargin: '80px' },
    )
    io.observe(ball)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [size])

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    const s = st.current
    s.down = true
    s.dragging = false
    s.x = s.sx = e.clientX
    s.y = s.sy = e.clientY
    s.t = performance.now()
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = st.current
    if (!s.down) return
    if (!s.dragging) {
      if (Math.hypot(e.clientX - s.sx, e.clientY - s.sy) < 6) return
      // Only now take the pointer, so a plain click still reaches the piece under it.
      s.dragging = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    const now = performance.now()
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    const frames = Math.max(0.5, (now - s.t) / 16.667)
    s.R = mul(rotY(dx * DRAG), mul(rotX(-dy * DRAG), s.R))
    s.vy = s.vy * 0.4 + ((dx * DRAG) / frames) * 0.6
    s.vx = s.vx * 0.4 + ((-dy * DRAG) / frames) * 0.6
    s.x = e.clientX
    s.y = e.clientY
    s.t = now
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const s = st.current
    if (s.dragging) {
      s.suppress = true
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
      // A drag that stopped before letting go should not fling.
      if (performance.now() - s.t > 90) s.vx = s.vy = 0
    }
    s.down = false
    s.dragging = false
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const s = st.current
    const push = { ArrowLeft: [0, -0.05], ArrowRight: [0, 0.05], ArrowUp: [0.05, 0], ArrowDown: [-0.05, 0] }[e.key]
    if (!push) return
    e.preventDefault()
    s.vx += push[0]
    s.vy += push[1]
  }

  const tiles = useMemo(
    () =>
      pieces.map((p, i) => (
        <Link
          key={i}
          ref={(el) => {
            tileRefs.current[i] = el
          }}
          to={p.to}
          tabIndex={-1}
          aria-label={p.label}
          draggable={false}
          onPointerEnter={() => setHover(i)}
          className="globe-tile absolute block"
          style={{ width: tile, height: tile, left: `calc(50% - ${tile / 2}px)`, top: `calc(50% - ${tile / 2}px)`, opacity: 0 }}
        >
          {'photo' in p ? (
            <img src={p.photo} alt="" draggable={false} loading="lazy" decoding="async" className="globe-photo size-full object-cover" />
          ) : (
            <div
              ref={(el) => {
                drawRefs.current[i] = el
              }}
              className="globe-draw absolute top-1/2 left-1/2"
            >
              {renderItem(p.item).node}
            </div>
          )}
        </Link>
      )),
    [tile],
  )

  const shown = pieces[hover ?? front]
  const ringR = size * 0.468

  return (
    <div ref={wrapRef} className="w-full">
      <div className="mx-auto flex flex-col items-center" style={{ width: size }}>
        <div
          ref={ballRef}
          role="group"
          tabIndex={0}
          aria-roledescription="3D product globe"
          aria-label="AIDMA products on a turning globe. Drag, or use the arrow keys, to spin it."
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerEnter={() => (st.current.hover = true)}
          onPointerLeave={() => {
            st.current.hover = false
            setHover(null)
          }}
          onClickCapture={(e) => {
            if (st.current.suppress) {
              e.preventDefault()
              e.stopPropagation()
              st.current.suppress = false
            }
          }}
          onDragStart={(e) => e.preventDefault()}
          onKeyDown={onKey}
          className="globe relative cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing"
          style={{ width: size, height: size, perspective: size * 2.6 }}
        >
          {/* The ball's body: a soft sphere of light, with the AIDMA mark at its heart */}
          <div aria-hidden="true" className="globe-body pointer-events-none absolute rounded-full" style={{ inset: size * 0.12 }} />
          {/* Clipped to a circle: the turning square would otherwise poke its corners out sideways on phones */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
            <svg viewBox={`0 0 ${size} ${size}`} className="globe-ring absolute inset-0 size-full">
              <defs>
                <path id="globe-ring-path" d={`M ${size / 2} ${size / 2} m -${ringR} 0 a ${ringR} ${ringR} 0 1 1 ${ringR * 2} 0 a ${ringR} ${ringR} 0 1 1 -${ringR * 2} 0`} />
              </defs>
              <circle cx={size / 2} cy={size / 2} r={ringR - size * 0.024} fill="none" stroke="#d9be86" strokeWidth="1" strokeDasharray="1 5" />
              <text className="fill-gold font-sans uppercase" style={{ fontSize: Math.max(9, size * 0.023), letterSpacing: '0.2em' }}>
                <textPath href="#globe-ring-path" textLength={2 * Math.PI * ringR - 4} lengthAdjust="spacing">
                  {RING}
                </textPath>
              </text>
            </svg>
          </div>
          <img
            src={logo}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-1/2 opacity-90"
            style={{ width: size * 0.3, zIndex: 100 }}
          />
          {tiles}
        </div>

        <div className="mt-5 flex min-h-[52px] flex-col items-center gap-1.5 text-center">
          <p className="text-[12px] uppercase tracking-[0.2em] text-muted">
            <span className="text-gold">✦</span> Drag to spin · Click a piece to explore
          </p>
          <Link to={shown.to} className="group inline-flex items-center gap-2 font-serif text-[22px] leading-tight text-navy">
            {shown.label}
            <span aria-hidden="true" className="text-[16px] text-gold transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  )
}
