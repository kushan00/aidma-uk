import { Factory, Leaf, Package } from 'lucide-react'
import recycled from '../assets/images/recycled-materials.jpg'
import weaving from '../assets/images/responsible-weaving-workshop.jpg'
import sustainableTrims from '../assets/images/sustainable-trims.jpg'
import boxes from '../assets/images/packaging-boxes.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import type { Picture } from '../data/products'
import { useTitle } from '../lib/useTitle'

/*
 * Copy follows section 07 of the approved website copy. Environmental claims must be verified
 * before publication, so this page avoids figures and specific certifications.
 */
const pillars: { icon: typeof Leaf; title: string; text: string; points: string[]; picture: Picture }[] = [
  {
    icon: Leaf,
    title: 'Responsible materials',
    text: 'Explore recycled fibres, recycled paper and board, responsibly sourced materials and alternative packaging options where suitable and supported by evidence.',
    points: ['Recycled fibres', 'Recycled paper and board', 'Responsibly sourced materials', 'Alternative packaging options'],
    picture: { src: recycled, alt: 'Recycled-yarn labels, recycled fibre and uncoated swing tags', position: '40% 50%' },
  },
  {
    icon: Package,
    title: 'Responsible packaging',
    text: 'Consider material efficiency, unnecessary packaging reduction and recyclability alongside product protection and performance.',
    points: ['Material efficiency', 'Reducing unnecessary packaging', 'Recyclability', 'Product protection and performance'],
    picture: { src: boxes, alt: 'AIDMA branded board boxes', position: '30% 40%' },
  },
  {
    icon: Factory,
    title: 'Responsible manufacturing',
    text: 'Promote resource efficiency, responsible waste management, safe working practices and continuous improvement.',
    points: ['Resource efficiency', 'Responsible waste management', 'Safe working practices', 'Continuous improvement'],
    picture: { src: weaving, alt: 'Bright label weaving floor with recycled yarn and greenery', position: '35% 50%' },
  },
]

export default function Sustainability() {
  useTitle('Sustainability')
  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title={
          <>
            Responsible today. <em>Brighter tomorrow.</em>
          </>
        }
        intro="We recognise our responsibility to consider the environmental and social impact of our products and manufacturing activities. Across our own manufacturing facilities and strategic manufacturing partners, we seek practical improvements without compromising quality or functionality."
        trail={[{ label: 'Sustainability' }]}
        picture={{ src: sustainableTrims, alt: 'Kraft and uncoated tags, undyed cotton string and board packaging', position: '45% 50%' }}
      />

      {/* Three areas of focus */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Our approach"
          title={
            <>
              Practical improvements, <em>across everything we make.</em>
            </>
          }
          className="mb-16"
        />
        <div className="flex flex-col gap-20">
          {pillars.map((p, i) => (
            <article key={p.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div data-wipe className={`aspect-[4/3] overflow-hidden ${i % 2 ? 'lg:order-2' : ''}`}>
                <Media picture={p.picture} className="h-full w-full" />
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4" data-reveal>
                  <span className="grid size-12 place-items-center rounded-full border border-gold text-gold">
                    <p.icon size={20} strokeWidth={1.25} aria-hidden="true" />
                  </span>
                  <span className="font-serif text-[18px] italic text-gold">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h2 className="title" data-reveal>
                  {p.title}
                </h2>
                <p className="lead" data-reveal>
                  {p.text}
                </p>
                <ul className="grid gap-3 border-t border-gold-soft pt-6 sm:grid-cols-2" data-reveal-group>
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[15px] text-body">
                      <Leaf size={16} strokeWidth={1.25} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Statement */}
      <section className="bg-navy text-cream">
        <div className="wrap section grid items-end gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <p className="font-serif text-[clamp(30px,4vw,52px)] font-light leading-[1.12]" data-reveal>
            Through innovation and collaboration, we aim to develop practical solutions that <em>support our customers’ sustainability objectives.</em>
          </p>
          <div className="flex flex-col items-start gap-5" data-reveal>
            <p className="text-mist">Certification and social compliance requirements are supported where applicable.</p>
            <ButtonLink to="/quality-compliance#certifications" variant="light" arrow>
              Certifications
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Responsible today. <em>Brighter tomorrow.</em>
          </>
        }
        text="Ask us about responsible material and packaging options for your next order."
      />
    </>
  )
}
