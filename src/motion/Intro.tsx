import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import logo from '../assets/images/logo.png'
import { company } from '../data/site'
import { prefersReducedMotion } from './SmoothScroll'

const SHORTEST = 1900 // The thread is drawn once, from start to end.
const LONGEST = 5000 // Nobody waits longer than this.
const KEY = 'aidma-intro-seen'

const IntroContext = createContext(true)
/** True once the first-visit loader has gone: scroll reveals wait for it. */
export const useIntroDone = () => useContext(IntroContext)

/**
 * First visit of a session: a brand loader stays while fonts and pictures arrive,
 * so nothing pops in afterwards. Later visits skip it.
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [show] = useState(() => {
    try {
      return !sessionStorage.getItem(KEY) && !prefersReducedMotion()
    } catch {
      return false
    }
  })
  const [done, setDone] = useState(!show)
  const [leaving, setLeaving] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!show) return
    const began = performance.now()
    let ended = false
    let count = 0
    const tasks: Promise<unknown>[] = [
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((ok) => (document.readyState === 'complete' ? ok(null) : window.addEventListener('load', ok, { once: true }))),
    ]
    const finish = () => {
      if (ended) return
      ended = true
      setProgress(1)
      window.setTimeout(
        () => {
          setLeaving(true)
          try {
            sessionStorage.setItem(KEY, '1')
          } catch {
            /* private mode: show it again next time */
          }
          window.setTimeout(() => setDone(true), 900)
        },
        Math.max(250, SHORTEST - (performance.now() - began)),
      )
    }
    tasks.forEach((task) =>
      task.then(() => {
        count++
        if (!ended) setProgress(count / tasks.length)
        if (count === tasks.length) finish()
      }),
    )
    const timer = window.setTimeout(finish, LONGEST)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && finish()
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [show])

  return (
    <IntroContext.Provider value={done}>
      {children}
      {show && !done && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-cream transition-transform duration-[900ms] ease-silk ${
            leaving ? '-translate-y-full' : ''
          }`}
        >
          <div className="relative flex flex-col items-center gap-7">
            <img
              src={logo}
              alt=""
              className="h-20 w-auto md:h-24"
              style={{ animation: 'intro-write 1.4s var(--ease-silk) 0.15s both' }}
            />
            <p className="eyebrow" style={{ animation: 'rise 0.9s var(--ease-silk) 0.7s both' }}>
              {company.tagline}
            </p>
          </div>
          <div className="absolute bottom-16 left-1/2 h-px w-48 -translate-x-1/2 bg-gold-soft/40">
            <div
              className="h-full origin-left bg-gold transition-transform duration-500 ease-silk"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <style>{`@keyframes intro-write { from { clip-path: inset(0 100% 0 0); opacity: .2 } to { clip-path: inset(0 0 0 0); opacity: 1 } }`}</style>
        </div>
      )}
    </IntroContext.Provider>
  )
}
