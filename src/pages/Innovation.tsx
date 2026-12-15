import { ArrowRight, Barcode, Check, FlaskConical, LayoutDashboard, Nfc, QrCode, Radio, ScanLine, Smartphone, Tags } from 'lucide-react'
import { Fragment } from 'react'
import { Link } from 'react-router'
import materialsPhoto from '../assets/images/materials-finishes.jpg'
import printedJacket from '../assets/images/printed-label-jacket.jpg'
import qrTag from '../assets/images/qr-hang-tag.jpg'
import { ButtonLink } from '../components/ui/Button'
import { CtaBand } from '../components/ui/CtaBand'
import { Faq } from '../components/ui/Faq'
import { Media } from '../components/ui/Media'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { photo } from '../data/pages'
import { solutions } from '../data/solutions'
import { useTitle } from '../lib/useTitle'

const digitalEnquiry = '/contact?type=product&subject=Digital%20labelling#enquiry'

/* RFID in detail: each card has its own address, so the Solutions menu can link straight to it.
   Wording is a draft to confirm with AIDMA (hardware and software are supplied with technology partners). */
const rfidParts = [
  { id: 'rfid-labels', icon: Tags, title: 'RFID labels & tags', text: 'Encoded care labels, swing tickets and hang tags, developed to retailer and customer standards.' },
  { id: 'rfid-hardware', icon: ScanLine, title: 'RFID hardware', text: 'Guidance on printers, encoders and readers for warehouses and stores, with our technology partners.' },
  { id: 'rfid-software', icon: LayoutDashboard, title: 'RFID software', text: 'Encoding, verification and stock visibility tools, set up with our technology partners.' },
]

const technologies = [
  {
    id: 'rfid',
    icon: Radio,
    title: 'RFID technology',
    text: 'Intelligent tags and labels to support product identification, stock visibility and inventory management.',
    points: ['RFID labels and tags', 'Product identification', 'Stock visibility', 'Inventory management'],
    picture: { src: photo('rfid-care-label'), alt: 'RFID labels and tags', tone: 'navy' as const },
  },
  {
    id: 'variable-data',
    icon: Barcode,
    title: 'Variable data printing',
    text: 'Barcodes, QR codes, serialised identifiers and customised product information aligned with customer requirements.',
    points: ['Barcodes', 'QR codes', 'Serialised identifiers', 'Customised product information'],
    picture: { src: printedJacket, alt: 'Printed label carrying customised product information', position: '50% 40%' },
  },
  {
    id: 'material-innovation',
    icon: FlaskConical,
    title: 'Material innovation',
    text: 'Exploring new materials, printing methods and manufacturing solutions to improve performance and support responsible design.',
    points: ['New materials', 'Printing methods', 'Manufacturing solutions', 'Responsible design'],
    picture: { src: materialsPhoto, alt: 'Swatches of woven, paper, foil and leather materials', position: '50% 50%' },
  },
]

export default function Innovation() {
  useTitle('Innovation & Technology')
  return (
    <>
      <PageHero
        eyebrow="Innovation & technology"
        title={
          <>
            Connecting brands <em>with the future.</em>
          </>
        }
        intro="We embrace emerging technologies and material innovation to support the evolving needs of the global fashion industry."
        trail={[{ label: 'Innovation & Technology' }]}
        picture={{ src: qrTag, alt: 'Hang tag with a printed QR code beside a care label', position: '50% 42%' }}
        actions={
          <>
            <ButtonLink to={digitalEnquiry} arrow>
              Discuss digital labelling
            </ButtonLink>
            <ButtonLink to="/innovation-technology/digital-product-passport" variant="line">
              Digital Product Passport
            </ButtonLink>
          </>
        }
      />

      {/* Every solution has its own page */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Our solutions"
          title={
            <>
              Labels that <em>connect.</em>
            </>
          }
          intro="From Digital Product Passports to a complete RFID programme: choose a solution to see how it works."
          className="mb-14"
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {solutions.map((s, i) => (
            <li key={s.slug} className={i === 0 ? 'sm:col-span-2' : ''}>
              <Link to={`/innovation-technology/${s.slug}`} className="group flex h-full flex-col border border-gold-soft bg-white/40 transition-colors duration-500 hover:border-gold">
                <span className={`block overflow-hidden bg-oat ${i === 0 ? 'aspect-[16/9] sm:aspect-[2/1]' : 'aspect-[16/9]'}`}>
                  <Media picture={{ src: s.image, alt: s.name, tone: 'oat' }} compact className="h-full w-full" imgClassName="transition-transform duration-[900ms] ease-silk group-hover:scale-[1.04]" />
                </span>
                <span className="flex flex-1 flex-col gap-2 p-6">
                  <span className="font-serif text-[18px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex items-center justify-between gap-3 font-serif text-[26px] leading-tight text-navy">
                    {s.name}
                    <ArrowRight size={18} strokeWidth={1.25} className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                  <span className="text-[15px] text-body">{s.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Technologies */}
      <section className="bg-sand">
      <div className="wrap section">
        <SectionHead
          eyebrow="Technologies"
          title={
            <>
              Intelligent product <em>identification.</em>
            </>
          }
          className="mb-16"
        />
        <div className="flex flex-col gap-20">
          {technologies.map((t, i) => (
            <Fragment key={t.id}>
            <article id={t.id} className="grid scroll-mt-32 items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div data-wipe className={`aspect-[4/3] overflow-hidden ${i % 2 ? 'lg:order-2' : ''}`}>
                <Media picture={t.picture} className="h-full w-full" />
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4" data-reveal>
                  <span className="grid size-12 place-items-center rounded-full border border-gold text-gold">
                    <t.icon size={20} strokeWidth={1.25} aria-hidden="true" />
                  </span>
                  <span className="font-serif text-[18px] text-gold">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h2 className="title" data-reveal>
                  {t.title}
                </h2>
                <p className="lead" data-reveal>
                  {t.text}
                </p>
                <ul className="grid gap-3 border-t border-gold-soft pt-6 sm:grid-cols-2" data-reveal-group>
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] text-body">
                      <Check size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            {t.id === 'rfid' && (
              <ul className="grid gap-px border border-gold-soft bg-gold-soft md:grid-cols-3" data-reveal-group>
                {rfidParts.map((r) => (
                  <li key={r.id} id={r.id} className="scroll-mt-32">
                    <Link to={`/innovation-technology/${r.id}`} className="group flex h-full flex-col gap-4 bg-cream p-8 transition-colors duration-500 hover:bg-white">
                      <r.icon size={22} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                      <h3 className="font-serif text-[26px] leading-tight text-navy">{r.title}</h3>
                      <p className="text-[15px] text-body">{r.text}</p>
                      <span className="mt-auto flex items-center gap-2 pt-2 text-[13px] uppercase tracking-[0.14em] text-navy">
                        Learn more <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            </Fragment>
          ))}
        </div>
      </div>
      </section>

      {/* Digital Product Passport */}
      <section id="dpp" className="principles relative isolate scroll-mt-24 overflow-hidden">
        <div className="wrap section grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="flex flex-col gap-7">
            <SectionHead
              eyebrow="Digital Product Passport (DPP)"
              title={
                <>
                  Physical products, <em>connected to digital information.</em>
                </>
              }
            />
            <p className="lead" data-reveal>
              We support brands preparing for Digital Product Passports through traceability-ready labels, QR codes and unique product identifiers. Working with customers and
              technology partners, we help connect physical products with digital information in line with evolving requirements.
            </p>
            <div className="flex flex-wrap gap-5" data-reveal>
              <ButtonLink to="/innovation-technology/digital-product-passport" arrow>
                Explore the Digital Product Passport
              </ButtonLink>
              <ButtonLink to={digitalEnquiry} variant="line">
                Discuss your requirements
              </ButtonLink>
            </div>
          </div>
          <ul id="dpp-labels" className="grid scroll-mt-32 content-start gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2" data-reveal-group>
            {[
              { icon: Check, title: 'Traceability-ready labels', text: 'Labels and tags designed to carry product data.' },
              { icon: QrCode, title: 'QR codes', text: 'A simple scan from the product to its information.' },
              { icon: Barcode, title: 'Unique product identifiers', text: 'Serialised identifiers for individual items.' },
              { icon: Nfc, title: 'Technology partners', text: 'Working with customers and partners on the digital side.' },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-cream/90 p-7">
                <Icon size={22} strokeWidth={1.25} className="text-crimson" aria-hidden="true" />
                <p className="mt-5 font-serif text-[24px] leading-tight text-navy">{title}</p>
                <p className="mt-1 text-[15px] text-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* NFC */}
      <section id="nfc" className="wrap section grid scroll-mt-24 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="flex flex-col gap-7">
          <SectionHead
            eyebrow="NFC labels & patches"
            title="A tap from the product to its story."
            intro="NFC labels and patches can be read by most smartphones with a simple tap, linking a garment to its product information, care details or authenticity record."
          />
          <div className="flex flex-wrap gap-5" data-reveal>
            <ButtonLink to="/innovation-technology/nfc" arrow>
              Explore NFC passport labels
            </ButtonLink>
            <ButtonLink to={digitalEnquiry} variant="line">
              Discuss NFC labelling
            </ButtonLink>
          </div>
        </div>
        <ul className="grid gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2" data-reveal-group>
          {[
            { icon: Nfc, title: 'NFC labels', text: 'Woven and printed labels with an NFC chip built in.' },
            { icon: Tags, title: 'NFC patches', text: 'Patches and tags that carry the chip on the outside of the garment.' },
            { icon: Smartphone, title: 'Tap to read', text: 'Read by most smartphones, without a special app.' },
            { icon: QrCode, title: 'Works with QR', text: 'Can be paired with a printed QR code for every customer.' },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-3 bg-cream p-7">
              <Icon size={22} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
              <p className="font-serif text-[24px] leading-tight text-navy">{title}</p>
              <p className="text-[15px] text-body">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Guides */}
      <section id="guides" className="wrap section grid scroll-mt-24 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <SectionHead
          eyebrow="Guides"
          title={
            <>
              Questions about <em>connected labelling.</em>
            </>
          }
          intro="Requirements are evolving. Talk to us about what applies to your products and markets."
          action={
            <ButtonLink to="/innovation-technology/guides" variant="line" arrow>
              Read our guides
            </ButtonLink>
          }
        />
        <Faq
          items={[
            {
              q: 'What is a Digital Product Passport?',
              a: 'A digital record of information about a product, such as its materials and origin, reached through a data carrier on the product like a QR code. Requirements for textiles are being introduced and are still evolving.',
            },
            {
              q: 'How do labels connect to a passport?',
              a: 'A data carrier such as a QR code or a unique product identifier is printed on, or built into, the label or tag, and links the product to its digital information.',
            },
            {
              q: 'What can RFID do for our stock?',
              a: 'RFID tags and labels support product identification, stock visibility and inventory management across your supply chain and stores.',
            },
            {
              q: 'Can you print variable data to our requirements?',
              a: 'Yes. Barcodes, QR codes, serialised identifiers and customised product information can be aligned with your requirements.',
            },
          ]}
        />
      </section>

      <CtaBand
        title={
          <>
            Ready for the next generation <em>of labelling.</em>
          </>
        }
        text="Tell us about your products, markets and systems, and we will help you plan the right digital labelling approach."
        primary={{ label: 'Discuss your digital labelling requirements', to: digitalEnquiry }}
        secondary={{ label: 'Contact us', to: '/contact#enquiry' }}
      />
    </>
  )
}
