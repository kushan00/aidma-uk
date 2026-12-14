import { Eye, Palette, PenTool, Ruler, Send, Sparkles, Tag, Type } from 'lucide-react'
import { DesignShowcase } from '../designer/LabelDesigner'
import { ButtonLink } from '../ui/Button'

/** Only what our designer really does. */
const features = [
  { icon: Tag, title: 'Six products', text: 'Woven and care labels, swing tags, leather, metal and rubber' },
  { icon: Type, title: 'Your name', text: 'Brand name and a second line' },
  { icon: Palette, title: 'Colour', text: 'Colours chosen for each material' },
  { icon: Sparkles, title: 'Finish', text: 'Foil, emboss, deboss, damask, satin' },
  { icon: PenTool, title: 'Lettering', text: 'Serif or sans' },
  { icon: Ruler, title: 'Size', text: 'Garment sizes or patch sizes' },
  { icon: Eye, title: 'Live preview', text: 'Every change as you make it' },
  { icon: Send, title: 'Send it to us', text: 'Email the design to start a quote' },
]

/**
 * Home: "Design it yourself", after jfzlp.com's homepage band. The designer itself lives on its own page;
 * this band invites visitors there, with a self-playing preview on the right.
 */
export function DesignTeaser() {
  return (
    <section className="bg-wine text-cream">
      <div className="wrap section grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <div className="flex flex-col gap-7">
          <p className="eyebrow eyebrow-light" data-reveal>
            Design it yourself
          </p>
          <h2 className="title !text-cream" data-reveal>
            Your product, your vision.
          </h2>
          <p className="lead !text-[#ead9d6]" data-reveal>
            See your brand on a product before you order. Shape it with our design tool, then send it to us to start the conversation.
          </p>
          <ul className="grid gap-x-8 sm:grid-cols-2" data-reveal-group>
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 border-t border-white/15 py-4">
                <Icon size={20} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold-soft" aria-hidden="true" />
                <span>
                  <span className="block text-[16px] text-cream">{title}</span>
                  <span className="block text-[14px] leading-snug text-[#d9c3bf]">{text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4" data-reveal>
            <ButtonLink to="/design-your-label" variant="red" arrow>
              Design it yourself
            </ButtonLink>
            <ButtonLink to="/design-your-label#how-it-works" variant="ghost-light">
              About the design tool
            </ButtonLink>
          </div>
          <p className="text-[13px] text-[#c9aeaa]" data-reveal>
            A design is a preview only, not an order. Our team confirms every detail with you.
          </p>
        </div>
        <div data-reveal>
          <DesignShowcase />
        </div>
      </div>
    </section>
  )
}
