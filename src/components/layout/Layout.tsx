import { ArrowUp } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { useIntroDone } from '../../motion/Intro'
import { scrollToTarget, useLenis } from '../../motion/SmoothScroll'
import { usePageMotion } from '../../motion/usePageMotion'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname, hash, key } = useLocation()
  const lenis = useLenis()

  // Every navigation (even to the address already open): back to the top, or to the #section asked for.
  // Keyed on location.key so a second click on a link to the same section still scrolls.
  useEffect(() => {
    const timers = [window.setTimeout(() => scrollToTarget(lenis, hash), hash ? 120 : 0)]
    // Pictures loading above the section can move it: check once more and settle on it.
    if (hash) timers.push(window.setTimeout(() => scrollToTarget(lenis, hash, true), 1500))
    return () => timers.forEach((t) => window.clearTimeout(t))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, pathname, hash])

  return (
    <div className="relative min-h-screen">
      <Header />
      <Page key={pathname} />
      <Footer />
      <BackToTop />
      <CookieNotice />
    </div>
  )
}

function Page() {
  const ref = useRef<HTMLElement>(null)
  const ready = useIntroDone()
  usePageMotion(ref, ready)
  return (
    <main id="main" ref={ref} tabIndex={-1} className="outline-none" style={{ animation: 'page-in 0.6s var(--ease-silk) both' }}>
      <style>{`@keyframes page-in { from { opacity: 0 } }`}</style>
      <Outlet />
    </main>
  )
}

/** Round button that fills its gold ring with the reading progress. */
function BackToTop() {
  const lenis = useLenis()
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const visible = progress > 0.08
  const r = 22
  const c = 2 * Math.PI * r
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
      className={`group fixed bottom-6 right-6 z-40 grid size-[52px] place-items-center rounded-full bg-cream/90 text-navy shadow-[0_10px_30px_-12px_rgb(7_14_69/0.45)] backdrop-blur transition-all duration-500 ease-silk hover:bg-navy hover:text-cream ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg viewBox="0 0 52 52" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="26" cy="26" r={r} fill="none" stroke="#D9BE86" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="26" cy="26" r={r} fill="none" stroke="#C9973A" strokeWidth="1.5" strokeDasharray={c} strokeDashoffset={c * (1 - progress)} />
      </svg>
      <ArrowUp size={18} strokeWidth={1.25} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  )
}

const COOKIE_KEY = 'aidma-cookie-choice'

function CookieNotice() {
  const [choice, setChoice] = useState<string | null>(() => {
    try {
      return localStorage.getItem(COOKIE_KEY)
    } catch {
      return 'unknown'
    }
  })
  if (choice) return null
  const save = (value: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(COOKIE_KEY, value)
    } catch {
      /* storage blocked: hide for this visit only */
    }
    setChoice(value)
  }
  return (
    <div
      role="dialog"
      aria-label="Cookies"
      className="fixed bottom-6 left-6 right-24 z-40 max-w-[420px] border border-gold-soft bg-cream p-6 shadow-[0_30px_60px_-30px_rgb(7_14_69/0.5)]"
      style={{ animation: 'rise 0.8s var(--ease-silk) 2.6s both' }}
    >
      <p className="font-serif text-[22px] leading-tight text-navy">A note on cookies</p>
      <p className="mt-2 text-[14px] leading-relaxed text-body">
        We use essential cookies to run this site and, with your permission, analytics cookies to improve it. Read our{' '}
        <Link to="/cookie-policy" className="text-navy underline underline-offset-2">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => save('accepted')} className="btn btn-primary btn-sm">
          Accept all
        </button>
        <button type="button" onClick={() => save('essential')} className="btn btn-outline btn-sm">
          Essential only
        </button>
      </div>
    </div>
  )
}
