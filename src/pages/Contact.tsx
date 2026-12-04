import { Check, Clock, Mail, MapPin, Paperclip, Phone } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { products } from '../data/products'
import { company } from '../data/site'
import { useTitle } from '../lib/useTitle'

type Mode = 'general' | 'product'

const inputCls =
  'w-full border border-gold-soft bg-cream px-4 py-3.5 text-[16px] text-ink outline-none transition-colors duration-300 placeholder:text-faint hover:border-taupe focus:border-navy focus:bg-white aria-[invalid=true]:border-red'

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
  const initialMode: Mode = params.get('type') === 'product' || params.get('type') === 'samples' ? 'product' : 'general'
  const [mode, setMode] = useState<Mode>(initialMode)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const [fileName, setFileName] = useState('')
  const preselected = params.get('product')

  // Links such as "Product enquiry" in the header change the tab even when this page is already open.
  const type = params.get('type')
  useEffect(() => {
    if (type) {
      setMode(type === 'product' || type === 'samples' ? 'product' : 'general')
      setSent(false)
    }
  }, [type])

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
    if (mode === 'general') need('message', 'Please write a short message.')
    if (mode === 'product') {
      need('company', 'Please tell us your company or brand.')
      if (!data.getAll('products').length) next.products = 'Choose at least one product.'
    }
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
            Let’s talk about <em>your next label.</em>
          </>
        }
        intro="Questions, samples or a new programme: tell us what you need and our UK team will reply within one working day."
        trail={[{ label: 'Contact Us' }]}
      />

      <section id="enquiry" className="wrap section grid scroll-mt-28 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
        {/* Info card */}
        <aside className="relative flex flex-col gap-8 overflow-hidden bg-navy p-8 text-haze md:p-10 lg:self-start" data-reveal>
          <div>
            <p className="eyebrow eyebrow-light">AIDMA UK Ltd</p>
            <h2 className="mt-4 font-serif text-[34px] font-light leading-tight text-cream">Your UK team</h2>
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
            {['Reply within one working day', 'Samples sent from the UK', 'Quotes with lead times'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-red shadow-[0_0_0_3px_rgb(198_5_4/0.25)]" /> {t}
              </li>
            ))}
          </ul>
          <svg aria-hidden="true" viewBox="0 0 400 200" className="pointer-events-none absolute -right-24 -top-16 w-[85%] rotate-180 opacity-40">
            <path d="M0 160 C 120 80, 220 220, 420 90" fill="none" stroke="#C9973A" strokeWidth="1" />
            <path d="M0 180 C 140 110, 240 240, 420 120" fill="none" stroke="#C60504" strokeWidth="1" opacity="0.5" />
          </svg>
        </aside>

        {/* Form card */}
        <div className="border border-gold-soft bg-white/60 p-6 shadow-[0_30px_60px_-40px_rgb(7_14_69/0.35)] md:p-10" data-reveal>
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center gap-5 text-center" role="status">
              <span className="grid size-16 place-items-center rounded-full border border-gold text-gold" style={{ animation: 'rise 0.7s var(--ease-silk) both' }}>
                <Check size={28} strokeWidth={1.25} />
              </span>
              <h2 className="font-serif text-[40px] font-light text-navy">Thank you.</h2>
              <p className="max-w-[420px] text-body">Your {mode === 'product' ? 'product enquiry' : 'message'} has reached our UK team. We’ll reply within one working day.</p>
              <button type="button" onClick={() => setSent(false)} className="link-line mt-2">
                Send another
              </button>
            </div>
          ) : (
            <>
              <div role="tablist" aria-label="Enquiry type" className="mb-8 grid grid-cols-2 border border-gold-soft">
                {(
                  [
                    ['general', 'General enquiry'],
                    ['product', 'Product enquiry'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={mode === key}
                    onClick={() => {
                      setMode(key)
                      setErrors({})
                    }}
                    className={`px-4 py-4 text-[12px] uppercase tracking-[0.14em] transition-colors duration-300 ${mode === key ? 'bg-navy text-cream' : 'text-muted hover:text-navy'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <form key={mode} noValidate onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2" style={{ animation: 'rise 0.6s var(--ease-silk) both' }}>
                <Field label="Your name" name="name" required error={errors.name}>
                  <input id="name" name="name" autoComplete="name" className={inputCls} {...err('name')} />
                </Field>
                <Field label={mode === 'product' ? 'Company / brand' : 'Company'} name="company" required={mode === 'product'} error={errors.company}>
                  <input id="company" name="company" autoComplete="organization" className={inputCls} {...err('company')} />
                </Field>
                <Field label="Email" name="email" required error={errors.email}>
                  <input id="email" name="email" type="email" autoComplete="email" className={inputCls} {...err('email')} />
                </Field>
                <Field label="Telephone" name="phone">
                  <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls} />
                </Field>

                {mode === 'general' ? (
                  <>
                    <Field label="Subject" name="subject" wide>
                      <input id="subject" name="subject" defaultValue={params.get('subject') ?? ''} className={inputCls} />
                    </Field>
                    <Field label="Message" name="message" required error={errors.message} wide>
                      <textarea id="message" name="message" rows={6} className={inputCls} {...err('message')} />
                    </Field>
                  </>
                ) : (
                  <>
                    <fieldset className="sm:col-span-2" {...(errors.products ? { 'aria-describedby': 'products-error' } : {})}>
                      <legend className="mb-3 block text-[12px] uppercase tracking-[0.14em] text-muted">
                        Products you’re interested in <span className="text-red">*</span>
                      </legend>
                      <div className="flex flex-wrap gap-2" id="products" tabIndex={-1}>
                        {products.map((p) => (
                          <label key={p.slug} className="cursor-pointer">
                            <input type="checkbox" name="products" value={p.slug} defaultChecked={preselected === p.slug} className="peer sr-only" />
                            <span className="inline-flex items-center gap-2 border border-gold-soft px-4 py-2.5 text-[14px] text-body transition-colors duration-300 hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-gold">
                              {p.name}
                            </span>
                          </label>
                        ))}
                      </div>
                      {errors.products && (
                        <p id="products-error" className="mt-1.5 text-[13px] text-red">
                          {errors.products}
                        </p>
                      )}
                    </fieldset>
                    <Field label="Estimated quantity" name="quantity">
                      <select id="quantity" name="quantity" className={inputCls} defaultValue="">
                        <option value="" disabled>
                          Choose a range
                        </option>
                        <option>Under 5,000 pieces</option>
                        <option>5,000 to 25,000</option>
                        <option>25,000 to 100,000</option>
                        <option>Over 100,000</option>
                        <option>Not sure yet</option>
                      </select>
                    </Field>
                    <Field label="Needed by" name="date">
                      <input id="date" name="date" type="date" className={inputCls} />
                    </Field>
                    <Field label="Delivery country (garment factory)" name="country">
                      <input id="country" name="country" autoComplete="country-name" className={inputCls} />
                    </Field>
                    <Field label="Artwork or reference (optional)" name="artwork">
                      <label className={`${inputCls} flex cursor-pointer items-center gap-3 text-faint`}>
                        <Paperclip size={16} strokeWidth={1.5} aria-hidden="true" />
                        <span className="truncate">{fileName || 'Attach PDF, AI or image (max 10 MB)'}</span>
                        <input id="artwork" name="artwork" type="file" accept=".pdf,.ai,.eps,.png,.jpg,.jpeg" className="sr-only" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
                      </label>
                    </Field>
                    <Field label="Tell us more" name="message" wide>
                      <textarea id="message" name="message" rows={5} placeholder="Sizes, materials, finishes, existing labels you want to match…" className={inputCls} />
                    </Field>
                    <label className="flex cursor-pointer items-center gap-3 text-[15px] text-body sm:col-span-2">
                      <input type="checkbox" name="samples" defaultChecked={params.get('type') === 'samples'} className="size-4 accent-navy" />
                      I’d like physical samples or the sample book
                    </label>
                  </>
                )}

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
                  <button type="submit" className="btn btn-primary">
                    {mode === 'product' ? 'Send product enquiry' : 'Send message'}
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
                Visit the <em>UK office.</em>
              </>
            }
            intro={<p>{company.addressLines.join(', ')}. Visits by appointment: please contact us first.</p>}
          />
          <div className="group relative aspect-[16/10] overflow-hidden border border-gold-soft" data-reveal>
            <iframe
              title="AIDMA UK office on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[0.85] sepia-[0.15] transition-[filter] duration-700 group-hover:grayscale-0 group-hover:sepia-0"
            />
          </div>
        </div>
      </section>

      {/* Business enquiry details */}
      <section className="wrap section">
        <SectionHead
          eyebrow="Business enquiries"
          title={
            <>
              Reach the <em>right person.</em>
            </>
          }
          className="mb-12"
        />
        <ul className="grid gap-px border border-gold-soft bg-gold-soft sm:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {[
            ['New business & quotes', 'New brands, programmes and pricing', '[sales@aidma.co.uk]'],
            ['Existing orders', 'Order status, repeats and delivery', '[orders@aidma.co.uk]'],
            ['Quality & compliance', 'Specifications, testing and certificates', '[quality@aidma.co.uk]'],
            ['Accounts', 'Invoices, payments and supplier set-up', '[accounts@aidma.co.uk]'],
          ].map(([title, text, email]) => (
            <li key={title} className="flex flex-col gap-3 bg-cream p-7">
              <p className="font-serif text-[25px] leading-tight text-navy">{title}</p>
              <p className="text-[15px] text-body">{text}</p>
              <p className="mt-auto pt-3 text-[14px] text-muted">{email}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
