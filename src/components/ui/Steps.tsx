export type Step = { title: string; text: string }

/**
 * Numbered process steps joined by a gold thread that draws as the row scrolls in.
 * Horizontal on wide screens, vertical on phones.
 */
export function Steps({ steps, light }: { steps: Step[]; light?: boolean }) {
  const cols = steps.length >= 5 ? 'lg:grid-cols-5' : steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
  return (
    <div className="relative">
      <div aria-hidden="true" data-rule className={`absolute left-0 right-0 top-[27px] hidden h-px lg:block ${light ? 'bg-gold/60' : 'bg-gold'}`} />
      <ol className={`relative grid gap-10 lg:gap-8 ${cols}`} data-reveal-group>
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-6 lg:flex-col lg:gap-7">
            <span
              className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-full border font-serif text-[22px] italic ${
                light ? 'border-gold bg-navy text-gold-soft' : 'border-gold bg-cream text-navy'
              }`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className={`title-sm ${light ? 'text-cream' : 'text-navy'}`}>{s.title}</h3>
              <p className={`mt-3 ${light ? 'text-mist' : 'text-body'}`}>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
