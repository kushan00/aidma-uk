import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from 'react'
import hangTag from '../../assets/images/hang-tag.jpg'
import collar from '../../assets/images/label-collar.jpg'
import jacket from '../../assets/images/label-jacket.jpg'
import boxes from '../../assets/images/packaging-boxes.jpg'
import type { Picture } from '../../data/products'
import { prefersReducedMotion } from '../../motion/SmoothScroll'
import { ButtonLink } from '../ui/Button'
import { HeroPhoto, HeroRule, SilkWaves } from '../ui/HeroFrame'

type Slide = {
  eyebrow: string
  title: ReactNode
  text: string
  primary: { label: string; to: string }
  secondary: { label: string; to: string }
  main: Picture
}

const slides: Slide[] = [
  {
    eyebrow: 'Garment labelling & packaging',
    title: (
      <>
        The quiet details that <em>carry your brand.</em>
      </>
    ),
    text: 'Woven labels, hang tags and packaging for fashion brands and retailers. Developed with you, produced across our global network, finished with care.',
    primary: { label: 'Explore our products', to: '/products' },
    secondary: { label: 'Request samples', to: '/contact?type=samples#enquiry' },
    main: { src: collar, alt: 'Satin shirt collar with an AIDMA woven label' },
  },
  {
    eyebrow: 'Hang tags & price tickets',
    title: (
      <>
        A first impression <em>worth holding on to.</em>
      </>
    ),
    text: 'Embossed, foiled and textured hang tags on certified boards, with strings, seals and tickets matched to your brand guidelines.',
    primary: { label: 'Discover hang tags', to: '/products/hang-tags' },
    secondary: { label: 'Order the sample book', to: '/contact?type=samples#enquiry' },
    main: { src: hangTag, alt: 'AIDMA hang tag with gold foil logo on a rust jumper', position: '50% 58%' },
  },
  {
    eyebrow: 'Packaging',
    title: (
      <>
        Packaging that arrives <em>as beautifully as it leaves.</em>
      </>
    ),
    text: 'Mailers, boxes, bags and dust bags designed for presentation, protection and a smaller footprint, in recycled and FSC-certified materials.',
    primary: { label: 'See packaging', to: '/products/packaging' },
    secondary: { label: 'Our sustainability', to: '/sustainability' },
    main: { src: boxes, alt: 'Stack of AIDMA branded mailer boxes', position: '30% 40%' },
  },
  {
    eyebrow: 'Global network · UK service',
    title: (
      <>
        Made across the world. <em>Looked after from the UK.</em>
      </>
    ),
    text: 'One UK team managing development, samples, quality and delivery, with production partners across our international factory network.',
    primary: { label: 'Our global network', to: '/global-network' },
    secondary: { label: 'Talk to the UK team', to: '/contact' },
    main: { src: jacket, alt: 'Ivory woven AIDMA label inside a wool jacket', position: '50% 40%' },
  },
]

const SLIDE_TIME = 7000

export function HeroSlider() {
  const root = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(() => prefersReducedMotion())
  const [resting, setResting] = useState(false) // pointer on the words or buttons
  const [hidden, setHidden] = useState(false) // tab in the background

  const go = useCallback((to: number) => setIndex((to + slides.length) % slides.length), [])
  const next = useCallback(() => go(index + 1), [go, index])
  const prev = useCallback(() => go(index - 1), [go, index])

  // Keyboard arrows when the slider has focus.
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  // Swipe on touch screens.
  const touch = useRef(0)
  const onTouchStart = (e: TouchEvent) => (touch.current = e.touches[0].clientX)
  const onTouchEnd = (e: TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
  }

  // Hidden tab: stop the clock.
  useEffect(() => {
    const onVis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // While scrolling past, the slides rise and fade a little (desktop).
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        gsap.fromTo('[data-hero-stage]', { y: 0, opacity: 1 }, {
          y: -60,
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  const stopped = paused || resting || hidden

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Introduction"
      className="hero-paper relative isolate overflow-hidden"
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <SilkWaves className="-z-10 hidden h-[150px] w-[50%] lg:block" />

      {/* Copy: the slides share one grid cell and cross-fade. */}
      <div className="wrap relative pb-12 pt-12 md:pt-16 lg:flex lg:min-h-[min(680px,calc(100svh-170px))] lg:flex-col lg:justify-center lg:pb-24 lg:pt-14">
        <div data-hero-stage className="grid lg:max-w-[42%] xl:max-w-[45%]">
          {slides.map((s, i) => {
            const active = i === index
            return (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}`}
                aria-hidden={!active}
                inert={!active}
                className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-[900ms] ease-silk ${active ? 'visible opacity-100' : 'invisible opacity-0'}`}
              >
                <div key={active ? `on-${index}` : 'off'} className="flex flex-col gap-6" onMouseEnter={() => setResting(true)} onMouseLeave={() => setResting(false)}>
                  <p className={`eyebrow !text-midnight ${active ? 'animate-rise' : ''}`}>{s.eyebrow}</p>
                  <h1 className={`display !text-[clamp(42px,4.5vw,66px)] !leading-[1.04] !text-midnight ${active ? 'animate-rise [animation-delay:90ms]' : ''}`}>{s.title}</h1>
                  <p className={`lead max-w-[480px] ${active ? 'animate-rise [animation-delay:180ms]' : ''}`}>{s.text}</p>
                  <div className={`mt-1 flex flex-wrap items-center gap-6 ${active ? 'animate-rise [animation-delay:270ms]' : ''}`}>
                    <ButtonLink to={s.primary.to} variant="red" arrow>
                      {s.primary.label}
                    </ButtonLink>
                    <ButtonLink to={s.secondary.to} variant="line" className="link-accent !text-midnight">
                      {s.secondary.label}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Controls: counter, progress bars (click to jump), pause */}
        <div className="mt-10 flex flex-wrap items-center gap-5 lg:mt-12">
          <p className="font-serif text-[20px] italic text-midnight" aria-live="polite">
            {String(index + 1).padStart(2, '0')}
            <span className="mx-2 text-gold">/</span>
            {String(slides.length).padStart(2, '0')}
          </p>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button key={i} type="button" onClick={() => go(i)} aria-label={`Show slide ${i + 1}`} aria-current={i === index} className="group relative h-6 w-12 md:w-14">
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gold/50 transition-colors group-hover:bg-gold" />
                {i === index && (
                  <span
                    key={index}
                    className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-crimson"
                    style={{
                      animation: `hero-bar ${SLIDE_TIME}ms linear forwards`,
                      animationPlayState: stopped ? 'paused' : 'running',
                    }}
                    onAnimationEnd={next}
                  />
                )}
                {i < index && <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-midnight/40" />}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play the slides' : 'Pause the slides'}
            className="grid size-9 place-items-center rounded-full border border-gold/60 text-midnight transition-colors hover:border-midnight"
          >
            {paused ? <Play size={13} strokeWidth={1.5} /> : <Pause size={13} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Photos: cross-fade inside the diagonal frame, each with a slow zoom. */}
      <HeroPhoto className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto">
        {slides.map((s, i) => {
          const active = i === index
          return (
            <img
              key={i}
              src={s.main.src}
              alt={active ? s.main.alt : ''}
              aria-hidden={!active}
              loading={i === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-silk ${active ? 'animate-kenburns opacity-100' : 'opacity-0'}`}
              style={s.main.position ? { objectPosition: s.main.position } : undefined}
            />
          )
        })}
        <div className="absolute bottom-6 right-6 hidden gap-3 md:flex lg:bottom-10 lg:right-10">
          <button type="button" onClick={prev} aria-label="Previous slide" className="grid size-12 place-items-center rounded-full bg-blush/85 text-midnight backdrop-blur transition-colors hover:bg-midnight hover:text-cream">
            <ArrowLeft size={18} strokeWidth={1.25} />
          </button>
          <button type="button" onClick={next} aria-label="Next slide" className="grid size-12 place-items-center rounded-full bg-blush/85 text-midnight backdrop-blur transition-colors hover:bg-midnight hover:text-cream">
            <ArrowRight size={18} strokeWidth={1.25} />
          </button>
        </div>
      </HeroPhoto>

      <HeroRule />
      <style>{`@keyframes hero-bar { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </section>
  )
}
