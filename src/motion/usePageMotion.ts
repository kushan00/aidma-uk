import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'
import { prefersReducedMotion } from './SmoothScroll'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const ease = 'power3.out'

/**
 * Scroll motion for one page. Elements opt in with data attributes:
 *
 *   data-reveal            fades up when it enters (batched, staggered with its neighbours)
 *   data-reveal-group      each direct child fades up in turn
 *   data-wipe              picture wipes open from the right while settling from a slight zoom
 *   data-zoom              picture settles from 1.12 to 1 as the section scrolls in
 *   data-parallax="6"      drifts by ±n% while it crosses the screen (desktop only)
 *   data-draw              an SVG line or rule draws itself with the scroll
 *   data-rule              a hairline grows from the left once
 *   data-progress          a vertical line fills as its parent scrolls past the middle of the screen
 *   data-count             a number counts up (keeps prefixes and suffixes such as +, %, k)
 *
 * Content is never hidden in CSS: start states are set here, so without JS everything is visible.
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>, ready: boolean) {
  useGSAP(
    () => {
      if (!ready || prefersReducedMotion() || !scope.current) return
      const q = gsap.utils.selector(scope)

      /* 1. Staggered reveals */
      const singles = q('[data-reveal]') as HTMLElement[]
      const grouped = (q('[data-reveal-group]') as HTMLElement[]).flatMap((g) => [...g.children] as HTMLElement[])
      const targets = [...singles, ...grouped]
      if (targets.length) {
        gsap.set(targets, { autoAlpha: 0, y: 28 })
        ScrollTrigger.batch(targets, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease, stagger: 0.08, overwrite: true, clearProps: 'transform' }),
        })
      }

      /* 2. Picture wipes */
      ;(q('[data-wipe]') as HTMLElement[]).forEach((el) => {
        const img = el.querySelector('img, [data-media]')
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
        tl.fromTo(el, { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.4, ease: 'power4.out', clearProps: 'clipPath' })
        if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.6, ease: 'power4.out', clearProps: 'transform' }, 0)
      })

      /* 3. Pictures that settle with the scroll */
      ;(q('[data-zoom]') as HTMLElement[]).forEach((el) => {
        gsap.fromTo(el, { scale: 1.12 }, {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top bottom', end: 'top 15%', scrub: 0.8 },
        })
      })

      /* 4. Lines that draw with the scroll */
      ;(q('[data-draw]') as HTMLElement[]).forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(-20% 100% -20% 0)' }, {
          clipPath: 'inset(-20% 0% -20% 0)',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 55%', scrub: 0.5 },
        })
      })
      ;(q('[data-rule]') as HTMLElement[]).forEach((el) => {
        gsap.fromTo(el, { scaleX: 0, transformOrigin: 'left center' }, {
          scaleX: 1,
          duration: 1.4,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      })

      // A vertical thread that fills as its parent scrolls through the middle of the screen.
      ;(q('[data-progress]') as HTMLElement[]).forEach((el) => {
        gsap.fromTo(el, { scaleY: 0, transformOrigin: 'top center' }, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top 60%', end: 'bottom 60%', scrub: 0.6 },
        })
      })

      /* 5. Parallax, desktop only */
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        ;(q('[data-parallax]') as HTMLElement[]).forEach((el) => {
          const amount = Number(el.dataset.parallax) || 6
          gsap.fromTo(el, { yPercent: -amount }, { yPercent: amount, ease: 'none', scrollTrigger: { trigger: el, scrub: true } })
        })
      })

      /* 6. Numbers count up */
      const counted: HTMLElement[] = []
      ;(q('[data-count]') as HTMLElement[]).forEach((el) => {
        // Keep the real value: a re-run (or React StrictMode) must not read back a half-counted number.
        el.dataset.countTo ??= el.textContent?.trim() ?? ''
        counted.push(el)
        const match = /^([^\d]*)([\d.,]+)(.*)$/.exec(el.dataset.countTo)
        if (!match) return
        const [, prefix, raw, suffix] = match
        const end = parseFloat(raw.replace(/,/g, ''))
        const decimals = (raw.split('.')[1] || '').length
        const start = end > 1900 && end < 2100 ? end - 40 : 0 // years count from a nearby year
        const counter = { v: start }
        el.textContent = prefix + start.toFixed(decimals) + suffix
        gsap.to(counter, {
          v: end,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = prefix + counter.v.toFixed(decimals) + suffix
          },
        })
      })

      /* Recalculate once pictures have settled. */
      const refresh = () => ScrollTrigger.refresh()
      const timer = window.setTimeout(refresh, 400)
      window.addEventListener('load', refresh)
      return () => {
        window.clearTimeout(timer)
        window.removeEventListener('load', refresh)
        mm.revert()
        counted.forEach((el) => (el.textContent = el.dataset.countTo ?? el.textContent))
      }
    },
    { scope, dependencies: [ready] },
  )
}
