import { ArrowRight, Grid3x3, Layers, Nfc, Package, Pause, Play, Printer, SquareDashed, Stamp, Waves, type LucideIcon } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ButtonLink } from '../ui/Button'
import { FabricDrape, LeafShadow } from '../ui/Nature'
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

/** One icon per process, in the order of processes.ts. */
const icons: LucideIcon[] = [Grid3x3, Printer, Layers, Stamp, Waves, SquareDashed, Nfc, Package]

function Hanger({ spec, index }: { spec: ItemSpec; index: number }) {
  const { node, attach, loop } = renderItem(spec)
  const drop = 26 + ((index * 7) % 3) * 9
  const end = drop + attach
  const d = loop ? `M12 0C7 ${end * 0.55} 8 ${end - 2} 12 ${end}C16 ${end - 2} 17 ${end * 0.55} 12 0` : `M12 0V${end}`
  return (
    <li className="relative flex w-[150px] shrink-0 justify-center" style={{ height: 'var(--col-h)' }}>
      <span aria-hidden="true" className="absolute -top-[6px] left-1/2 z-20 size-[12px] -translate-x-1/2 rounded-full border-[2.5px] border-[#c9973a] bg-transparent shadow-[0_1px_2px_rgb(90_60_20/0.35)]" />
      <div className="factory-sway relative flex flex-col items-center" style={{ animationDelay: `${-((index * 0.83) % 3.4)}s` }}>
        <svg width={24} height={Math.max(end, 1)} className="absolute left-1/2 top-0 z-10 -translate-x-1/2 overflow-visible" aria-hidden="true">
          <path d={d} fill="none" stroke="#c9973a" strokeWidth={1.5} />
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
    <section ref={ref} aria-labelledby="factory-title" className={`factory py-[clamp(56px,7vw,96px)] ${running ? '' : 'is-paused'}`}>
      <div className="wrap">
        <div className="factory-panel relative isolate overflow-hidden rounded-[22px] bg-gradient-to-br from-[#fcf9f3] via-[#f6eee2] to-[#efe3d0] pt-12 pb-8 shadow-[0_40px_80px_-50px_rgba(31,28,25,0.45)] ring-1 ring-gold-soft/60 lg:pt-14">
          <LeafShadow className="absolute -top-12 -right-4 -z-10 w-[min(40vw,400px)] opacity-[0.14]" />
          <FabricDrape className="absolute bottom-0 left-0 -z-10 h-[30%] w-[60%] opacity-80 [mask-image:linear-gradient(to_right,black_45%,transparent)]" />

          <div className="px-6 sm:px-10 lg:px-14">
            <SectionHead
              eyebrow="Our capabilities"
              title={<span id="factory-title">From thread to tag</span>}
              intro="Explore our end-to-end garment labelling and packaging solutions, from woven and printed labels to hang tags, patches, transfers and retail-ready packaging."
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
              className="relative -mx-6 mt-9 flex gap-2.5 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
              data-reveal
            >
              {processes.map((pr, i) => {
                const Icon = icons[i] ?? Layers
                return (
                  <button
                    key={pr.id}
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => choose(i)}
                    className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[8px] border px-4 py-2.5 text-[14px] transition-all duration-300 ${
                      i === active
                        ? 'border-navy bg-navy text-cream shadow-[0_10px_20px_-12px_rgba(11,22,96,0.8)]'
                        : 'border-gold-soft bg-white/70 text-ink hover:border-gold hover:bg-white'
                    }`}
                  >
                    <Icon size={17} strokeWidth={1.4} className={i === active ? 'text-gold-soft' : 'text-gold'} aria-hidden="true" />
                    {pr.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* The line */}
          <div
            className="factory-stage relative mt-10"
            role="img"
            aria-label={`Illustration: the ${p.name.toLowerCase()} line making ${p.items.map((it) => it.label.toLowerCase()).join(', ')}.`}
          >
            <div aria-hidden="true" className="factory-floor absolute inset-x-0 bottom-0" />
            <div aria-hidden="true" key={p.id} className="factory-track-wrap absolute right-0 overflow-hidden">
              <span className="absolute inset-x-0 top-[-1px] h-[4px] rounded-full bg-gradient-to-b from-[#f3d48a] via-[#c9973a] to-[#8f6a22] shadow-[0_2px_3px_rgb(90_60_20/0.25)]" />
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

          {/* Process dots, link and pause */}
          <div className="mt-6 flex flex-col gap-5 px-6 sm:flex-row sm:items-center sm:gap-6 sm:px-10 lg:px-14">
            <div className="flex items-center gap-2.5" role="group" aria-label="Processes">
              {processes.map((pr, i) => (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => choose(i)}
                  aria-label={pr.name}
                  aria-current={i === active}
                  className={`size-[11px] rounded-full border transition-all duration-300 ${i === active ? 'scale-110 border-navy bg-navy' : 'border-gold bg-transparent hover:bg-gold-soft'}`}
                />
              ))}
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-pressed={paused}
                aria-label={paused ? 'Play the animation' : 'Pause the animation'}
                className="ml-2 grid size-8 place-items-center rounded-full border border-gold-soft text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-cream"
              >
                {paused ? <Play size={13} strokeWidth={1.5} /> : <Pause size={13} strokeWidth={1.5} />}
              </button>
            </div>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-gold/70 to-gold/30 sm:block" />
            <p className="sr-only" aria-live="polite">
              Now making {p.making.toLowerCase()}.
            </p>
            <Link to={p.link.to} className="link-line link-accent self-start text-navy sm:self-auto">
              Explore {p.link.label.toLowerCase()}
              <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <p className="mt-4 text-[13px] text-muted">Illustrations with AIDMA demo branding. Our team confirms every design before production.</p>
      </div>
    </section>
  )
}
