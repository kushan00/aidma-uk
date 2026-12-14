import { useSearchParams } from 'react-router'
import { isDesignProduct, LabelDesigner } from '../components/designer/LabelDesigner'
import { CtaBand } from '../components/ui/CtaBand'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { useTitle } from '../lib/useTitle'

/** The label designer on its own page. ?product=woven|swing|care|leather|metal|rubber chooses where it starts. */
export default function DesignLabel() {
  useTitle('Design your label')
  const [params] = useSearchParams()
  const start = params.get('product')
  return (
    <>
      <PageHero
        compact
        eyebrow="Label designer"
        title="See your label before you order it."
        intro="Delivering innovative, sustainable and high-quality solutions trusted by major retailers across the UK and Europe. Choose a product, add your brand name and colours, and send the design to us to start the conversation."
        trail={[{ label: 'Design your label' }]}
      />
      <section className="wrap section">
        <LabelDesigner key={start ?? ''} initial={isDesignProduct(start) ? start : 'woven'} />
      </section>

      {/* About the design tool */}
      <section id="how-it-works" className="scroll-mt-28 bg-sand">
        <div className="wrap section flex flex-col gap-12">
          <SectionHead
            eyebrow="About the design tool"
            title="From a first idea to an approved sample."
            intro="The designer is a quick way to show us what you have in mind. It is a preview to start the conversation, not an order: our team confirms materials, sizes and every detail with you."
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
            {[
              ['Choose a product', 'Woven or care label, swing tag, leather patch, metal plate or rubber label.'],
              ['Make it yours', 'Add your brand name and a second line, then pick the lettering.'],
              ['Colour, finish and size', 'Choose from the colours and finishes that suit each material.'],
              ['Send it to us', 'Email the design. We reply with options, pricing and a sample for approval.'],
            ].map(([title, text], i) => (
              <li key={title} className="flex flex-col gap-3 border border-gold-soft bg-cream p-7">
                <span className="font-serif text-[20px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-serif text-[26px] leading-tight text-navy">{title}</h3>
                <p className="text-body">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
