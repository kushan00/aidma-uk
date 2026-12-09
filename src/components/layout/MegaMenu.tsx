import { ArrowRight, Phone } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import type { Menu, MenuLink } from '../../data/menus'
import { company } from '../../data/site'
import { Media } from '../ui/Media'

/**
 * Dropdown for Products and Solutions: grouped columns of links on the left, a picture card on the right.
 * The card follows the link under the pointer (or in focus) and stays on the last one.
 */
export function MegaMenu({ menu, onEnter, onClose }: { menu: Menu; onEnter: () => void; onClose: () => void }) {
  const [hovered, setHovered] = useState<MenuLink | null>(null)
  const card = hovered ? { title: hovered.label, text: hovered.text, to: hovered.to, picture: hovered.picture } : menu.feature

  return (
    <div
      id={`mega-${menu.key}`}
      className="absolute inset-x-0 top-full border-y border-b-gold-soft/70 border-t-gold/70 bg-blush text-ink shadow-[0_40px_50px_-30px_rgb(8_29_75/0.35)]"
      style={{ animation: 'rise 0.45s var(--ease-silk) both' }}
      onMouseEnter={onEnter}
      data-lenis-prevent
    >
      <div className="wrap grid grid-cols-[minmax(0,1fr)_300px] gap-12 py-9">
        <div className="flex flex-col">
          {/* Heading row */}
          <div className="flex items-end justify-between gap-8 border-b border-gold-soft pb-6">
            <div>
              <p className="flex items-center gap-3 text-[12px] font-normal uppercase tracking-[0.2em] text-crimson">
                <span aria-hidden="true" className="h-px w-8 bg-crimson" />
                {menu.eyebrow}
              </p>
              <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-body">{menu.intro}</p>
            </div>
            <Link to={menu.viewAll} onClick={onClose} className="group inline-flex shrink-0 items-center gap-3 text-[14px] font-normal text-crimson">
              View all
              <span className="grid size-9 place-items-center rounded-full border border-crimson transition-colors duration-300 group-hover:bg-crimson group-hover:text-white">
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </Link>
          </div>

          {/* Columns */}
          <div className={`grid gap-x-8 gap-y-8 pt-7 ${menu.columns.length === 4 ? 'grid-cols-4' : 'grid-cols-3'}`}>
            {menu.columns.map((col) => (
              <div key={col.title}>
                <p className="border-b-2 border-gold-soft pb-2.5 font-serif text-[22px] leading-tight text-midnight">{col.title}</p>
                <ul className="mt-4 space-y-1">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        onClick={onClose}
                        onMouseEnter={() => setHovered(l)}
                        onFocus={() => setHovered(l)}
                        className={`group flex items-center gap-2 py-1.5 text-[15px] transition-colors duration-200 hover:text-crimson ${
                          hovered === l ? 'text-crimson' : 'text-body'
                        }`}
                      >
                        <span className="transition-transform duration-300 ease-silk group-hover:translate-x-1">{l.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Help line */}
          <div className="mt-auto flex items-center justify-between gap-6 pt-8 text-[14px] text-muted">
            <p>Not sure which option fits? Tell us about the garment and our team will recommend one.</p>
            <a href={company.phoneHref} className="inline-flex shrink-0 items-center gap-2.5 font-normal text-midnight transition-colors hover:text-crimson">
              <Phone size={15} strokeWidth={1.5} className="text-crimson" aria-hidden="true" />
              {company.phone}
            </a>
          </div>
        </div>

        {/* Picture card: changes with the hovered link */}
        <Link to={card.to} onClick={onClose} className="group relative block min-h-[400px] self-stretch overflow-hidden bg-midnight">
          <div key={card.title} className="absolute inset-0" style={{ animation: 'mega-fade 0.55s var(--ease-silk) both' }}>
            <Media picture={card.picture} compact className="h-full w-full" imgClassName="animate-kenburns" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/30 to-transparent" />
          <div key={`${card.title}-text`} className="absolute inset-x-0 bottom-0 p-6 text-white" style={{ animation: 'rise 0.55s var(--ease-silk) both' }}>
            <p className="font-serif text-[28px] leading-tight">{card.title}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-white/85">{card.text}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-normal uppercase tracking-[0.14em]">
              Discover more
              <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>
      <style>{`@keyframes mega-fade { from { opacity: 0 } }`}</style>
    </div>
  )
}
