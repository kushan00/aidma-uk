import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { networkStats } from '../components/ui/WorldMap'
import { products } from '../data/products'
import { company } from '../data/site'
import { useTitle } from '../lib/useTitle'

const inputCls =
  'w-full border border-gold-soft bg-cream px-4 py-3.5 text-[16px] text-ink outline-none transition-colors duration-300 placeholder:text-faint hover:border-taupe focus:border-navy focus:bg-white aria-[invalid=true]:border-red'

/** Options for "Product requirements": every product, plus services. */
const requirementOptions = [
  ...products.map((p) => ({ value: p.slug, label: p.name })),
  { value: 'digital-labelling', label: 'RFID, variable data & DPP' },
  { value: 'product-development', label: 'Product development & consultancy' },
  { value: 'samples', label: 'Samples or sample book' },
]

function Field({ label, name, required, error, children, wide }: { label: string; name: string; required?: boolean; error?: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={name} className="mb-2 block text-[12px] uppercase tracking-[0.14em] text-muted">
        {label} {required && <span className="text-red">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-[13px] text-red">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  useTitle('Contact Us')
  const [params] = useSearchParams()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  // Links from around the site pre-fill the form: ?product=<slug>, ?type=samples, ?subject=<text>,
  // and ?design=<text> (the specification from the label designer, added to the message).
  const preselected = new Set([params.get('product'), params.get('type') === 'samples' ? 'samples' : null].filter(Boolean))
  const subject = params.get('subject')
  const design = params.get('design')
  const startMessage = [subject ? `${subject}:` : '', design ?? ''].filter(Boolean).join('\n') + (subject || design ? (design ? '\n\n' : ' ') : '')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const next: Record<string, string> = {}
    const need = (key: string, msg: string) => {
      if (!String(data.get(key) ?? '').trim()) next[key] = msg
    }
    need('name', 'Please tell us your name.')
    need('email', 'Please enter your email address.')
    const email = String(data.get('email') ?? '')
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please check the email address.'
    need('message', 'Please write a short message.')
    if (!data.get('consent')) next.consent = 'Please confirm you are happy for us to contact you.'
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus()
      return
    }
    // TODO: send to the chosen form service or API (e.g. an email endpoint). Front end only for now.
    setSent(true)
  }

  const err = (k: string) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {})

  return (
    <>
      <PageHero
        compact
        eyebrow="Contact us"
        title={
          <>
            Your brand. Our expertise. <em>Shared success.</em>
          </>
        }
        intro="Partner with AIDMA to discover innovative labelling, packaging and manufacturing solutions tailored to your business. Contact our team to discuss your next project."
        trail={[{ label: 'Contact Us' }]}
      />

      <section id="enquiry" className="wrap section grid scroll-mt-28 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
        {/* Info card */}
        <aside className="relative flex flex-col gap-8 overflow-hidden bg-navy p-8 text-haze md:p-10 lg:self-start" data-reveal>
          <div>
            <p className="eyebrow eyebrow-light">AIDMA UK Ltd</p>
            <h2 className="mt-4 font-serif text-[34px] font-light leading-tight text-cream">Global headquarters</h2>
          </div>
          <dl className="grid gap-6 text-[15px]">
            {[
              { icon: MapPin, k: 'Address', v: company.addressLines.join(', ') },
              { icon: Mail, k: 'Email', v: <a href={company.emailHref} className="hover:text-cream hover:underline">{company.email}</a> },
              { icon: Phone, k: 'Telephone', v: <a href={company.phoneHref} className="hover:text-cream hover:underline">{company.phone}</a> },
              { icon: Clock, k: 'Opening hours', v: company.hours },
            ].map(({ icon: Icon, k, v }) => (
              <div key={k}>
                <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-gold-soft">
                  <Icon size={14} strokeWidth={1.5} aria-hidden="true" /> {k}
                </dt>
                <dd className="mt-1.5 pl-6 leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="grid gap-2 border-t border-navy-line pt-6 text-[14px]">
            {['Headquarters in the United Kingdom', 'International offices in Sri Lanka, Spain and Australia', `Manufacturing across ${networkStats.manufacturing} countries`].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-red shadow-[0_0_0_3px_rgb(198_5_4/0.25)]" /> {t}
              </li>
            ))}
          </ul>
          <div>
            <Link to="/global-manufacturing" className="link-line !text-cream">
              Our global network
            </Link>
          </div>
          <svg aria-hidden="true" viewBox="0 0 400 200" className="pointer-events-none absolute -right-24 -top-16 w-[85%] rotate-180 opacity-40">
            <path d="M0 160 C 120 80, 220 220, 420 90" fill="none" stroke="#C9973A" strokeWidth="1" />
            <path d="M0 180 C 140 110, 240 240, 420 120" fill="none" stroke="#C60504" strokeWidth="1" opacity="0.5" />
          </svg>
        </aside>

        {/* Enquiry form */}
        <div className="border border-gold-soft bg-white/60 p-6 shadow-[0_30px_60px_-40px_rgb(7_14_69/0.35)] md:p-10" data-reveal>
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center gap-5 text-center" role="status">
              <span className="grid size-16 place-items-center rounded-full border border-gold text-gold" style={{ animation: 'rise 0.7s var(--ease-silk) both' }}>
                <Check size={28} strokeWidth={1.25} />
              </span>
              <h2 className="font-serif text-[40px] font-light text-navy">Thank you.</h2>
              <p className="max-w-[420px] text-body">Your enquiry has reached our team. We will be in touch soon.</p>
              <button type="button" onClick={() => setSent(false)} className="link-line mt-2">
                Send another enquiry
              </button>
            </div>
          ) : (
            <>
              <h2 className="mb-8 font-serif text-[clamp(30px,3vw,38px)] font-light leading-tight text-navy">Send us an enquiry</h2>
              {/* Keyed by the address so links that pre-fill the form also work while this page is open. */}
              <form key={params.toString()} noValidate onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2" style={{ animation: 'rise 0.6s var(--ease-silk) both' }}>
                <Field label="Name" name="name" required error={errors.name}>
                  <input id="name" name="name" autoComplete="name" className={inputCls} {...err('name')} />
                </Field>
                <Field label="Company" name="company">
                  <input id="company" name="company" autoComplete="organization" className={inputCls} />
                </Field>
                <Field label="Email" name="email" required error={errors.email}>
                  <input id="email" name="email" type="email" autoComplete="email" className={inputCls} {...err('email')} />
                </Field>
                <Field label="Telephone" name="phone">
                  <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls} />
                </Field>
                <Field label="Country" name="country" wide>
                  <input id="country" name="country" autoComplete="country-name" className={inputCls} />
                </Field>

                <fieldset className="sm:col-span-2">
                  <legend className="mb-3 block text-[12px] uppercase tracking-[0.14em] text-muted">Product requirements</legend>
                  <div className="flex flex-wrap gap-2">
                    {requirementOptions.map((o) => (
                      <label key={o.value} className="cursor-pointer">
                        <input type="checkbox" name="requirements" value={o.value} defaultChecked={preselected.has(o.value)} className="peer sr-only" />
                        <span className="inline-flex items-center gap-2 border border-gold-soft px-4 py-2.5 text-[14px] text-body transition-colors duration-300 hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-gold">
                          {o.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field label="Message" name="message" required error={errors.message} wide>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    defaultValue={startMessage}
                    placeholder="Quantities, sizes, materials, finishes, timings…"
                    className={inputCls}
                    {...err('message')}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 text-[14px] text-body">
                    <input id="consent" type="checkbox" name="consent" className="mt-1 size-4 accent-navy" {...err('consent')} />
                    <span>
                      I agree to AIDMA UK storing my details to respond to this enquiry, as described in the{' '}
                      <Link to="/privacy-policy" className="text-navy underline underline-offset-2">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="consent-error" className="mt-1.5 text-[13px] text-red">
                      {errors.consent}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                  <p className="text-[13px] text-muted">
                    <span className="text-red">*</span> Required
                  </p>
                  <button type="submit" className="btn btn-red">
                    Send enquiry
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>

      {/* Map */}
      <section className="bg-sand">
        <div className="wrap section grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
          <SectionHead
            eyebrow="Find us"
            title={
              <>
                AIDMA UK <em>headquarters.</em>
              </>
            }
            intro={<p>{company.addressLines.join(', ')}</p>}
          />
          <div className="group relative aspect-[16/10] overflow-hidden border border-gold-soft" data-reveal>
            <iframe
              title="AIDMA UK headquarters on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[0.85] sepia-[0.15] transition-[filter] duration-700 group-hover:grayscale-0 group-hover:sepia-0"
            />
          </div>
        </div>
      </section>
    </>
  )
}
