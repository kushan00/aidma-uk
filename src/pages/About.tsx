import { Clock, Lightbulb, Mail, MapPin, Phone, ShieldCheck, Sprout } from 'lucide-react'
import collar from '../assets/images/label-collar.jpg'
import jacket from '../assets/images/label-jacket.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Ledger } from '../components/ui/Ledger'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { Wave } from '../components/ui/Wave'
import { networkStats } from '../components/ui/WorldMap'
import { aidma, company } from '../data/site'
import { useTitle } from '../lib/useTitle'

const expertise = [
  { title: 'Garment labelling', text: 'Woven, printed, heat transfer, leather and rubber labels, and sublimation and DTF printing.', wide: true },
  { title: 'Hangtags & packaging', text: 'Hangtags, swing tickets, paper and cardboard packaging, polybags and self-adhesive labels.' },
  { title: 'Trims & accessories', text: 'Metal badges, cords, ribbons, buttons, seals, tapes, webbing and patches.' },
  { title: 'Product development', text: 'Material selection, sampling, technical specifications and cost optimisation.' },
  { title: 'Innovation & technology', text: 'RFID, variable data printing and Digital Product Passport support.' },
]

export default function About() {
  useTitle('About Us')
  return (
    <>
      <PageHero
        eyebrow="About AIDMA UK"
        title={
          <>
            One global partner. <em>Endless possibilities.</em>
          </>
        }
        intro="AIDMA is a UK-based global manufacturer specialising in garment labelling, packaging, trims and intelligent product identification solutions for the fashion and apparel industry."
        trail={[{ label: 'About Us' }]}
        picture={{ src: collar, alt: 'AIDMA satin label inside a shirt collar' }}
      />

      {/* Company profile */}
      <section className="wrap section grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-wipe className="aspect-[4/5] overflow-hidden">
          <Media picture={{ src: jacket, alt: 'Woven AIDMA label in a wool jacket', position: '50% 40%' }} className="h-full w-full" />
        </div>
        <div className="flex flex-col gap-7">
          <p className="eyebrow" data-reveal>
            Who we are
          </p>
          <h2 className="title" data-reveal>
            Over 25 years of <em>industry experience.</em>
          </h2>
          <div className="lead flex flex-col gap-5" data-reveal>
            <p>
              With over 25 years of industry experience, our own manufacturing facilities and strategic manufacturing partners, we deliver innovative, commercially competitive solutions
              without compromising quality.
            </p>
            <p>From concept and product development to bulk production and delivery, we help brands bring their identity to life.</p>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-px border border-gold-soft bg-gold-soft" data-reveal-group>
            {[
              ['Headquarters', 'Watford, United Kingdom'],
              ['Experience', 'Over 25 years'],
              ['International offices', 'Sri Lanka, Spain, Australia'],
              ['Manufacturing', `${networkStats.manufacturing} countries`],
            ].map(([k, v]) => (
              <div key={k} className="bg-cream p-5">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd className="mt-1 font-serif text-[22px] leading-tight text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The philosophy behind the name */}
      <section className="bg-navy text-cream">
        <div className="wrap section">
          <SectionHead
            light
            eyebrow="The philosophy behind our name"
            title={
              <>
                Five principles, <em>one name.</em>
              </>
            }
            intro="Our name, AIDMA, is inspired by five fundamental marketing principles."
            className="mb-14"
          />
          <ol className="grid grid-cols-2 gap-px border border-navy-line bg-navy-line sm:grid-cols-3 lg:grid-cols-5" data-reveal-group>
            {aidma.map((a, i) => (
              <li key={a.word} className="group relative flex flex-col gap-4 overflow-hidden bg-navy p-7 md:p-9">
                <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-navy-soft transition-transform duration-700 ease-silk group-hover:scale-y-100" />
                <span className="relative font-serif text-[clamp(72px,8vw,112px)] font-light leading-none text-gold-soft transition-colors duration-500 group-hover:text-cream">
                  {a.letter}
                </span>
                <span className="relative flex items-center gap-3">
                  <span className="font-serif text-[15px] italic text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[13px] uppercase tracking-[0.2em] text-mist">{a.word}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-[900px] font-serif text-[clamp(24px,2.6vw,34px)] font-light leading-[1.3] text-cream" data-reveal>
            We believe labelling and packaging are more than functional components. They are powerful expressions of brand identity, creating lasting impressions and meaningful
            connections between brands and consumers. <em className="text-gold-soft">Through manufacturing excellence, creativity and innovation, we bring this philosophy to life.</em>
          </p>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="wrap section grid gap-6 md:grid-cols-2">
        <article className="flex flex-col gap-6 border border-gold p-10 md:p-14" data-reveal>
          <p className="eyebrow">Our vision</p>
          <p className="font-serif text-[clamp(28px,3vw,40px)] font-light leading-[1.15] text-navy">
            To be a trusted global manufacturing partner, shaping the future of <em>innovative and responsible labelling and packaging.</em>
          </p>
        </article>
        <article className="flex flex-col gap-6 bg-navy p-10 text-cream md:p-14" data-reveal>
          <p className="eyebrow eyebrow-light">Our mission</p>
          <p className="font-serif text-[clamp(28px,3vw,40px)] font-light leading-[1.15]">
            To deliver exceptional quality, innovative solutions and competitive manufacturing while <em>building lasting global partnerships.</em>
          </p>
        </article>
      </section>

      {/* Values */}
      <section className="wrap pb-[clamp(80px,10vw,128px)]">
        <SectionHead
          eyebrow="What drives us"
          title={
            <>
              Innovation. Quality. <em>Responsibility.</em>
            </>
          }
          className="mb-14"
        />
        <Ledger
          items={[
            { icon: Lightbulb, title: 'Innovation', text: 'New materials, methods and technologies that help brands express their identity.' },
            { icon: ShieldCheck, title: 'Quality', text: 'Consistent quality standards across our manufacturing facilities and partners.' },
            { icon: Sprout, title: 'Responsibility', text: 'Practical improvements in materials, packaging and manufacturing.' },
          ]}
        />
      </section>

      <Wave flip />

      {/* Expertise: bento */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Our expertise"
          title={
            <>
              Labelling, packaging, trims <em>and identification.</em>
            </>
          }
          action={
            <ButtonLink to="/products" variant="line" arrow>
              Explore our solutions
            </ButtonLink>
          }
          className="mb-14"
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-reveal-group>
          {expertise.map((e, i) => (
            <li
              key={e.title}
              className={`group flex min-h-[240px] flex-col justify-between p-8 transition-colors duration-500 ${
                e.wide ? 'bg-navy text-cream md:col-span-2 lg:row-span-2' : 'border border-gold-soft hover:border-gold hover:bg-sand'
              }`}
            >
              <span className={`font-serif text-[20px] italic ${e.wide ? 'text-gold-soft' : 'text-gold'}`}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className={`font-serif font-light leading-tight ${e.wide ? 'text-[clamp(40px,4.5vw,64px)]' : 'text-[30px] text-navy'}`}>{e.title}</h3>
                <p className={`mt-3 max-w-[440px] ${e.wide ? 'lead !text-mist' : 'text-body'}`}>{e.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Headquarters */}
      <section className="bg-sand">
        <div className="wrap section grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <SectionHead
              eyebrow="Global headquarters"
              title={
                <>
                  Based in <em>the United Kingdom.</em>
                </>
              }
              intro="Our UK headquarters works with our international offices in Sri Lanka, Spain and Australia and our manufacturing network."
            />
            <div className="flex flex-wrap gap-5" data-reveal>
              <ButtonLink to="/contact" arrow>
                Contact us
              </ButtonLink>
              <ButtonLink to="/global-manufacturing" variant="line">
                Our global network
              </ButtonLink>
            </div>
          </div>
          <dl className="grid content-start gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2" data-reveal-group>
            {[
              { icon: MapPin, k: 'Address', v: company.addressLines.join(', ') },
              { icon: Clock, k: 'Opening hours', v: company.hours },
              { icon: Mail, k: 'Email', v: company.email, href: company.emailHref },
              { icon: Phone, k: 'Telephone', v: company.phone, href: company.phoneHref },
            ].map(({ icon: Icon, k, v, href }) => (
              <div key={k} className="flex flex-col gap-3 bg-cream p-7">
                <Icon size={20} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                <dt className="text-[11px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd className="font-serif text-[22px] leading-snug text-navy">{href ? <a href={href} className="hover:underline">{v}</a> : v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
