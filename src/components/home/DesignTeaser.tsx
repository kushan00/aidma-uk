import { CaseSensitive, Eye, Layers, Palette, Ruler, Send, SlidersHorizontal, Type } from 'lucide-react'
import { DesignShowcase } from '../designer/LabelDesigner'
import { ButtonLink } from '../ui/Button'
import { LeafShadow } from '../ui/Nature'

/** Only what our designer really does. */
const features = [
  { icon: Layers, title: 'Six products', text: 'Woven and care labels, swing tags, leather, metal and rubber' },
  { icon: Type, title: 'Your name', text: 'Brand name and a second line' },
  { icon: Palette, title: 'Colour', text: 'Colours chosen for each material' },
  { icon: SlidersHorizontal, title: 'Finish', text: 'Foil, emboss, deboss, damask, satin' },
  { icon: CaseSensitive, title: 'Lettering', text: 'Serif or sans' },
  { icon: Ruler, title: 'Size', text: 'Garment sizes or patch sizes' },
  { icon: Eye, title: 'Live preview', text: 'Every change as you make it' },
  { icon: Send, title: 'Send it to us', text: 'Email the design to start a quote' },
]

/**
 * Home: "Design it yourself". Sits straight on the page's sand background (no panel), with a soft leaf shadow,
 * navy and gold type, and the self-playing designer window on the right.
 * The designer itself lives on its own page.
 */
export function DesignTeaser() {
  return (
    <section className="relative isolate overflow-hidden border-b border-gold-soft/70 bg-sand">
      <LeafShadow className="absolute -top-10 right-0 -z-10 w-[min(42vw,420px)] opacity-[0.1]" />
      <div className="wrap section">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="flex flex-col gap-6">
            <p className="eyebrow flex items-center gap-4" data-reveal>
              Design it yourself
              <span aria-hidden="true" className="h-px w-24 bg-gradient-to-r from-gold to-transparent" />
            </p>
            <h2 className="title !text-navy" data-reveal>
              Your product, your vision
            </h2>
            <p className="lead" data-reveal>
              See your brand on a product before you order. Shape it with our design tool, then send it to us to start the conversation.
            </p>
            <ul className="grid gap-x-8 sm:grid-cols-2" data-reveal-group>
              {features.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 border-b border-gold-soft/80 py-3.5">
                  <Icon size={24} strokeWidth={1.25} className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                  <span>
                    <span className="block text-[16px] font-medium text-navy">{title}</span>
                    <span className="block text-[14px] leading-snug text-body">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-wrap gap-4" data-reveal>
              <ButtonLink to="/design-your-label" variant="primary" arrow>
                Design it yourself
              </ButtonLink>
              <ButtonLink to="/design-your-label#how-it-works" variant="gold">
                About the design tool
              </ButtonLink>
            </div>
            <p className="text-[13px] text-muted" data-reveal>
              A design is a preview only, not an order. Our team confirms every detail with you.
            </p>
          </div>
          <div data-reveal>
            <DesignShowcase />
          </div>
        </div>
      </div>
    </section>
  )
}
