import { Plus } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'

type Item = { q: string; a: ReactNode }

/** Accordion: one answer open at a time, opening with a smooth height change. */
export function Faq({ items, light, defaultOpen = 0 }: { items: Item[]; light?: boolean; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const id = useId()
  return (
    <div className={`border-t ${light ? 'border-navy-line' : 'border-gold-soft'}`} data-reveal>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className={`border-b ${light ? 'border-navy-line' : 'border-gold-soft'}`}>
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`group flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-[22px] font-normal leading-snug transition-colors md:text-[25px] ${
                  light ? 'text-cream hover:text-gold-soft' : 'text-ink hover:text-navy'
                }`}
              >
                {item.q}
                <span
                  aria-hidden="true"
                  className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-silk ${
                    isOpen ? 'rotate-45 border-gold bg-gold text-cream' : light ? 'border-navy-line' : 'border-gold-soft group-hover:border-navy'
                  }`}
                >
                  <Plus size={16} strokeWidth={1.25} />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-a${i}`}
              role="region"
              aria-labelledby={`${id}-q${i}`}
              className={`grid transition-[grid-template-rows] duration-500 ease-silk ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <div className={`max-w-[760px] pb-7 text-[17px] leading-relaxed ${light ? 'text-mist' : 'text-body'}`}>{item.a}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
