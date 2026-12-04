import gsap from 'gsap'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Children, useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent as RPointerEvent, type ReactNode } from 'react'
import { prefersReducedMotion } from '../../motion/SmoothScroll'

type Props = {
  children: ReactNode
  /** Accessible name for the strip. */
  label: string
  /** Pixels per second. */
  speed?: number
  /** Width classes for each item, e.g. "w-[78vw] sm:w-[340px]". */
  itemClass?: string
  /** Content shown at the left of the controls row (usually a SectionHead). */
  head?: ReactNode
  controls?: boolean
  light?: boolean
  className?: string
}

const HOVER_WAIT = 1200 // A mouse that stays this long rests the strip; one passing over does not.
const TOUCH_WAIT = 3000 // A strip rests this long after a tap on an arrow.

/**
 * A strip of cards that moves sideways by itself, endlessly.
 * It rests while the mouse stays on it, while touched or focused, when off screen or the tab is hidden.
 * Arrows step one card and rest; the strip can always be swiped, or dragged with the mouse.
 * Visitors who prefer reduced motion get an ordinary scrolling strip with the same arrows.
 */
export function Rail({ children, label, speed = 36, itemClass = 'w-[78vw] sm:w-[340px]', head, controls = true, light, className = '' }: Props) {
  const items = Children.toArray(children)
  const viewRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const [calm] = useState(prefersReducedMotion)
  const [copies, setCopies] = useState(calm ? 0 : 2)

  // Motion state lives in a ref: it changes every frame and must not re-render.
  const s = useRef({ at: 0, wrote: 0, width: 0, seen: false, hover: false, touch: false, focus: false, held: false, dragging: false, stepping: 0 })

  const place = (x: number) => {
    const view = viewRef.current
    if (!view) return
    view.scrollLeft = x
    s.current.wrote = view.scrollLeft
  }

  // Measure one full set, and add copies until the strip can always fill the screen.
  useLayoutEffect(() => {
    if (calm) return
    const measure = () => {
      const track = trackRef.current
      const view = viewRef.current
      if (!track || !view) return
      const first = track.children[0] as HTMLElement | undefined
      const firstCopy = track.children[items.length] as HTMLElement | undefined
      if (!first || !firstCopy) return
      s.current.width = firstCopy.offsetLeft - first.offsetLeft
      if (s.current.width > 0 && track.scrollWidth < s.current.width + view.clientWidth * 2 && copies < 8) setCopies((c) => c + 1)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (viewRef.current) ro.observe(viewRef.current)
    return () => ro.disconnect()
  }, [calm, copies, items.length])

  // The endless movement.
  useEffect(() => {
    if (calm) return
    const view = viewRef.current
    if (!view) return
    let frame = 0
    let last = performance.now()
    const resting = () => {
      const st = s.current
      return st.held || st.hover || st.touch || st.focus || st.dragging || !st.seen || document.hidden || st.stepping > performance.now()
    }
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const passed = Math.min(64, now - last)
      last = now
      const st = s.current
      if (resting() || st.width <= 0) return
      st.at += (speed * passed) / 1000
      if (st.at >= st.width) st.at -= st.width
      place(st.at)
    }
    frame = requestAnimationFrame(tick)

    const io = new IntersectionObserver(([entry]) => (s.current.seen = entry.isIntersecting), { rootMargin: '100px' })
    io.observe(view)

    // The visitor's own swipe: carry on from there.
    const onScroll = () => {
      const st = s.current
      if (Math.abs(view.scrollLeft - st.wrote) > 2) {
        st.at = view.scrollLeft
        if (st.width > 0 && st.at >= st.width) {
          st.at -= st.width
          place(st.at)
        }
      }
    }
    view.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      view.removeEventListener('scroll', onScroll)
    }
  }, [calm, speed])

  // Hover with a short linger; touch; keyboard focus.
  const linger = useRef(0)
  const lifted = useRef(0)
  const onPointerEnter = (e: RPointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(linger.current)
    linger.current = window.setTimeout(() => (s.current.hover = true), HOVER_WAIT)
  }
  const onPointerLeave = (e: RPointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(linger.current)
    s.current.hover = false
    s.current.held = false
  }
  const onTouchStart = () => {
    window.clearTimeout(lifted.current)
    s.current.touch = true
  }
  const onTouchEnd = () => {
    lifted.current = window.setTimeout(() => (s.current.touch = false), TOUCH_WAIT)
  }

  // Mouse drag (touch and trackpads scroll natively).
  const drag = useRef({ x: 0, left: 0, moved: false })
  const onPointerDown = (e: RPointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !viewRef.current) return
    drag.current = { x: e.clientX, left: viewRef.current.scrollLeft, moved: false }
    s.current.dragging = true
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - drag.current.x
      if (Math.abs(dx) > 5) drag.current.moved = true
      if (viewRef.current) viewRef.current.scrollLeft = drag.current.left - dx
    }
    const up = () => {
      s.current.dragging = false
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  const onClickCapture = (e: MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  // Arrows: step one card, then rest until the visitor moves on.
  const step = useCallback(
    (dir: 1 | -1) => {
      const view = viewRef.current
      const track = trackRef.current
      if (!view || !track) return
      const card = track.children[0] as HTMLElement
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0
      const st = s.current
      st.held = true
      st.at = view.scrollLeft
      // Keep room on both sides so stepping back from the start still works.
      if (!calm && st.width > 0 && dir < 0 && st.at < card.offsetWidth + gap) {
        st.at += st.width
        place(st.at)
      }
      const to = st.at + dir * (card.offsetWidth + gap)
      st.stepping = performance.now() + 700
      gsap.to(view, {
        scrollLeft: to,
        duration: 0.7,
        ease: 'power3.out',
        onUpdate: () => (st.wrote = view.scrollLeft),
        onComplete: () => {
          st.at = view.scrollLeft
          if (!calm && st.width > 0 && st.at >= st.width) {
            st.at -= st.width
            place(st.at)
          }
        },
      })
    },
    [calm],
  )

  const arrowCls = light
    ? 'border-cream/40 text-cream hover:bg-cream hover:text-navy'
    : 'border-navy/30 text-navy hover:bg-navy hover:text-cream hover:border-navy'

  return (
    <div className={className}>
      {(head || controls) && (
        <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div className="min-w-0 flex-1">{head}</div>
          {controls && (
            <div className="flex gap-3" data-reveal>
              <button type="button" onClick={() => step(-1)} aria-label={`Previous: ${label}`} className={`grid size-12 place-items-center rounded-full border transition-colors duration-300 ${arrowCls}`}>
                <ArrowLeft size={18} strokeWidth={1.25} />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={`Next: ${label}`} className={`grid size-12 place-items-center rounded-full border transition-colors duration-300 ${arrowCls}`}>
                <ArrowRight size={18} strokeWidth={1.25} />
              </button>
            </div>
          )}
        </div>
      )}
      <div
        ref={viewRef}
        role="region"
        aria-label={label}
        className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ maskImage: 'linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent)' }}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onFocus={() => (s.current.focus = true)}
        onBlur={() => (s.current.focus = false)}
        onDragStart={(e) => e.preventDefault()}
      >
        <ul ref={trackRef} className="flex w-max gap-6 px-5 select-none md:px-10">
          {items.map((item, i) => (
            <li key={i} className={`shrink-0 ${itemClass}`}>
              {item}
            </li>
          ))}
          {Array.from({ length: copies }, (_, c) =>
            items.map((item, i) => (
              <li key={`copy-${c}-${i}`} className={`shrink-0 ${itemClass}`} aria-hidden="true" inert>
                {item}
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  )
}
