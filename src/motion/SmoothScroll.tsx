import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const LenisContext = createContext<Lenis | null>(null)

/** Smooth wheel scrolling (touch stays native), kept in step with GSAP ScrollTrigger. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const instance = new Lenis({
      lerp: 0.1,
      prevent: (node) => !!(node as HTMLElement).closest?.('[data-lenis-prevent]'),
    })
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export const useLenis = () => useContext(LenisContext)

/** Stops page scrolling while a drawer or overlay is open. */
export function useScrollLock(locked: boolean) {
  const lenis = useLenis()
  useEffect(() => {
    if (!locked) return
    lenis?.stop()
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      lenis?.start()
      document.documentElement.style.overflow = overflow
    }
  }, [locked, lenis])
}

/** Scrolls to the top (or to the #hash) whenever the route changes. */
export function scrollToTarget(lenis: Lenis | null, hash: string, correctOnly = false) {
  const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
  if (correctOnly) {
    // Second pass: only nudge if the section has moved noticeably and the visitor has not scrolled away.
    if (!target) return
    const off = target.getBoundingClientRect().top - 110
    if (Math.abs(off) < 40 || Math.abs(off) > window.innerHeight) return
  }
  if (target) {
    const top = target.getBoundingClientRect().top + window.scrollY - 110
    if (lenis) lenis.scrollTo(top, { duration: 1.2 })
    else window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    return
  }
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}
