import { useSearchParams } from 'react-router'
import { isDesignProduct, LabelDesigner } from '../components/designer/LabelDesigner'
import { CtaBand } from '../components/ui/CtaBand'
import { PageHero } from '../components/ui/PageHero'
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
      <CtaBand />
    </>
  )
}
