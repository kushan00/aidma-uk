import type { LucideIcon } from 'lucide-react'

export type LedgerItem = { title: string; text: string; icon?: LucideIcon }

/**
 * A grid of numbered cells divided by gold hairlines.
 * On hover a navy fill rises from the bottom and the outlined number fills in.
 */
export function Ledger({ items, columns = 3 }: { items: LedgerItem[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' }[columns]
  return (
    <ul className={`grid gap-px border border-gold-soft bg-gold-soft ${cols}`} data-reveal-group>
      {items.map(({ title, text, icon: Icon }, i) => (
        <li key={title} className="group relative isolate overflow-hidden bg-cream p-8 md:p-10">
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-navy transition-[clip-path] duration-700 ease-silk [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0_0_0_0)]"
          />
          <span
            aria-hidden="true"
            className="absolute right-7 top-5 font-serif text-[64px] font-light italic leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_rgb(201_151_58/0.55)] group-hover:[-webkit-text-stroke:1px_rgb(217_190_134/0.8)]"
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          {Icon && (
            <span className="mb-8 grid size-14 place-items-center rounded-full border border-gold-soft text-navy transition-colors duration-500 group-hover:border-gold group-hover:text-gold-soft">
              <Icon size={22} strokeWidth={1.25} />
            </span>
          )}
          <h3 className={`title-sm pr-16 text-navy transition-colors duration-500 group-hover:text-cream ${Icon ? '' : 'mt-14'}`}>{title}</h3>
          <p className="mt-4 text-body transition-colors duration-500 group-hover:text-mist">{text}</p>
        </li>
      ))}
    </ul>
  )
}
