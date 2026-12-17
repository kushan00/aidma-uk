import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ButtonLink } from '../ui/Button'
import { SectionHead } from '../ui/SectionHead'
import { renderItem, type ItemSpec } from './factory/Items'
import { Machine } from './factory/Machine'
import { processes } from './factory/processes'

/*
 * "See it being made": a production line on the left, and what it makes hanging on a cord that drifts
 * from left to right, out of the machine. Choose a process to change the machine and its products.
 * Sizes and the cord position are CSS variables on .factory-stage (index.css).
 */

const MIN_PER_SET = 10

function Hanger({ spec, index }: { spec: ItemSpec; index: number }) {
  const { node, attach, loop } = renderItem(spec)
  const drop = 26 + ((index * 7) % 3) * 9
  const end = drop + attach
  const d = loop ? `M12 0C7 ${end * 0.55} 8 ${end - 2} 12 ${end}C16 ${end - 2} 17 ${end * 0.55} 12 0` : `M12 0V${end}`
  return (
    <li className="relative flex w-[150px] shrink-0 justify-center" style={{ height: 'var(--col-h)' }}>
      <span aria-hidden="true" className="absolute -top-[4px] left-1/2 z-20 size-[8px] -translate-x-1/2 rounded-full bg-gold shadow-[0_0_0_2px_rgb(201_151_58/0.25)]" />
      <div className="factory-sway relative flex flex-col items-center" style={{ animationDelay: `${-((index * 0.83) % 3.4)}s` }}>
        <svg width={24} height={Math.max(end, 1)} className="absolute left-1/2 top-0 z-10 -translate-x-1/2 overflow-visible" aria-hidden="true">
          <path d={d} fill="none" stroke="#b49460" strokeWidth={1.2} />
        </svg>
        <div className="factory-item" style={{ marginTop: drop }}>
          {node}
        </div>
      </div>
      <span className="absolute bottom-0 whitespace-nowrap text-[11px] font-normal uppercase tracking-[0.2em] text-muted">{spec.label}</span>
    </li>
  )
}

export function FactoryLine() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [inView, setInView] = useState(false)
  const [stage, setStage] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const chipsRef = useRef<HTMLDivElement>(null)
  const p = processes[active]
  const running = !paused && inView

  // Only animate while the section is on screen.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Step through the stages (e.g. Plate, Print, Stack) while running.
  useEffect(() => {
    if (!running) return
    const t = window.setInterval(() => setStage((s) => (s + 1) % 3), 1500)
    return () => window.clearInterval(t)
  }, [running])

  // On phones the chips scroll sideways: keep the chosen one in view.
  useEffect(() => {
    const row = chipsRef.current
    const chip = row?.children[active] as HTMLElement | undefined
    if (!row || !chip || row.scrollWidth <= row.clientWidth) return
    row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  // Repeat the products so one set is wider than the screen, then show it twice for a seamless loop.
  const set = useMemo(() => {
    const out: ItemSpec[] = []
    while (out.length < MIN_PER_SET) out.push(...p.items)
    return out
  }, [p])

  const choose = (i: number) => {
    setActive((i + processes.length) % processes.length)
    setStage(0)
  }

  return (
    <section ref={ref} aria-labelledby="factory-title" className={`factory overflow-hidden py-[clamp(80px,10vw,128px)] ${running ? '' : 'is-paused'}`}>
      <div className="wrap">
        <SectionHead
          eyebrow="See it being made"
          title={
            <span id="factory-title">
              From thread <em>to tag.</em>
            </span>
          }
          intro="Choose a process and see what it makes: woven and printed labels, hang tags, patches, transfers and packaging, made across our manufacturing network."
          action={
            <ButtonLink to="/products" variant="line" arrow>
              Explore our products
            </ButtonLink>
          }
        />
        <div
          ref={chipsRef}
          role="group"
          aria-label="Choose a process"
          className="relative -mx-5 mt-10 flex gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          data-reveal
        >
          {processes.map((pr, i) => (
            <button
              key={pr.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => choose(i)}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap border px-4 py-2.5 text-[14px] transition-colors duration-300 ${
                i === active ? 'border-crimson bg-crimson text-white' : 'border-gold-soft bg-cream text-ink hover:border-crimson hover:text-crimson'
              }`}
            >
              <span className={`text-[12px] font-medium ${i === active ? 'text-gold-light' : 'text-crimson'}`}>{String(i + 1).padStart(2, '0')}</span>
              {pr.name}
            </button>
          ))}
        </div>
      </div>

      {/* The line */}
      <div
        className="factory-stage relative mt-12"
        role="img"
        aria-label={`Illustration: the ${p.name.toLowerCase()} line making ${p.items.map((it) => it.label.toLowerCase()).join(', ')}.`}
      >
        <div aria-hidden="true" className="factory-floor absolute inset-x-0 bottom-0" />
        <div aria-hidden="true" key={p.id} className="factory-track-wrap absolute right-0 overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-[1.6px] bg-[#c9a25e]" />
          <ul className="factory-track flex w-max" style={{ ['--drift' as string]: `${set.length * 3.4}s` }}>
            {[...set, ...set].map((it, i) => (
              <Hanger key={i} spec={it} index={i} />
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="factory-machine absolute z-10">
          <Machine process={p} stage={stage} lineNo={active + 1} />
        </div>
      </div>

      {/* Stages, caption and controls */}
      <div className="wrap mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <ol className="flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.18em]" aria-label="Stages">
          {p.stages.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true" className="w-6 border-t border-dashed border-taupe" />}
              <span className={`flex items-center gap-2 transition-colors duration-300 ${i === stage ? 'text-crimson' : 'text-muted'}`}>
                <span aria-hidden="true" className={`size-[10px] rounded-full border-2 transition-colors duration-300 ${i === stage ? 'border-crimson bg-crimson' : 'border-taupe'}`} />
                {s}
              </span>
            </li>
          ))}
        </ol>
        <p className="sr-only" aria-live="polite">
          Now making {p.making.toLowerCase()}.
        </p>
        <Link to={p.link.to} className="link-line link-accent self-start text-navy lg:self-auto">
          Explore {p.link.label.toLowerCase()}
          <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
        </Link>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => choose(active - 1)}
            aria-label="Previous process"
            className="grid size-11 place-items-center rounded-full border border-gold-soft text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-cream"
          >
            <ArrowLeft size={17} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => choose(active + 1)}
            aria-label="Next process"
            className="grid size-11 place-items-center rounded-full border border-gold-soft text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-cream"
          >
            <ArrowRight size={17} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-pressed={paused}
            aria-label={paused ? 'Play the animation' : 'Pause the animation'}
            className="grid size-11 place-items-center rounded-full bg-navy text-cream transition-colors duration-300 hover:bg-crimson"
          >
            {paused ? <Play size={15} strokeWidth={1.5} /> : <Pause size={15} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      <p className="wrap mt-4 text-[13px] text-muted">Illustrations with AIDMA demo branding. Our team confirms every design before production.</p>
    </section>
  )
}
