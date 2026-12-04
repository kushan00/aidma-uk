import { Download, Lock, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { ButtonLink } from '../components/ui/Button'
import { CertSeal } from '../components/ui/CertSeal'
import { CtaBand } from '../components/ui/CtaBand'
import { PageHero } from '../components/ui/PageHero'
import { SectionHead } from '../components/ui/SectionHead'
import { certCategories, certificates, type CertCategory } from '../data/certificates'
import { useTitle } from '../lib/useTitle'

export default function Certificates() {
  useTitle('Certificates & Compliance')
  const [filter, setFilter] = useState<'All' | CertCategory>('All')
  const shown = certificates.filter((c) => filter === 'All' || c.category === filter)

  return (
    <>
      <PageHero
        compact
        eyebrow="Certificates & compliance"
        title={
          <>
            Approved, audited, <em>verifiable.</em>
          </>
        }
        intro="Certifications held by AIDMA and our partner factories, with issuing organisations and validity dates. Downloadable copies are provided where we are authorised to share them."
        trail={[{ label: 'Certificates' }]}
      />

      <section className="wrap section">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-6">
          <p className="text-[14px] text-muted" aria-live="polite">
            Showing {shown.length} of {certificates.length} certificates
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
            {(['All', ...certCategories] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`border px-4 py-2 text-[12px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                  filter === f ? 'border-navy bg-navy text-cream' : 'border-gold-soft text-muted hover:border-navy hover:text-navy'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <ul key={filter} className="grid gap-6 md:grid-cols-2">
          {shown.map((c, i) => (
            <li
              key={c.id}
              id={c.id}
              className="group scroll-mt-40 border border-gold-soft bg-cream transition-colors duration-500 hover:border-gold target:border-gold target:bg-sand"
              style={{ animation: `rise 0.7s var(--ease-silk) ${i * 0.06}s both` }}
            >
              <div className="flex flex-col gap-6 p-8 sm:flex-row sm:items-start md:p-10">
                <span className="transition-transform duration-700 ease-silk group-hover:rotate-[10deg]">
                  <CertSeal short={c.short} name={c.name} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted">{c.category}</p>
                  <h2 className="mt-1 font-serif text-[30px] leading-tight text-navy">{c.name}</h2>
                  <p className="mt-3 text-body">{c.summary}</p>
                </div>
              </div>
              <dl className="grid grid-cols-2 border-t border-gold-soft text-[14px]">
                {[
                  ['Issued by', c.issuer],
                  ['Certificate holder', c.holder],
                  ['Reference', c.number],
                  ['Valid until', c.validUntil],
                ].map(([k, v], j) => (
                  <div key={k} className={`px-8 py-4 md:px-10 ${j % 2 ? 'border-l border-gold-soft' : ''} ${j > 1 ? 'border-t border-gold-soft' : ''}`}>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">{k}</dt>
                    <dd className="mt-1 text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold-soft px-8 py-5 md:px-10">
                {c.file ? (
                  <a href={c.file} download className="btn btn-primary btn-sm">
                    <Download size={15} strokeWidth={1.5} aria-hidden="true" /> Download PDF
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-[13px] text-muted">
                    <Lock size={14} strokeWidth={1.5} aria-hidden="true" /> Copy available on request
                  </span>
                )}
                <ButtonLink to={`/contact?type=general&subject=${encodeURIComponent(`Certificate request: ${c.name}`)}#enquiry`} variant="line">
                  Request a copy
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Sedex / SMETA */}
      <section className="bg-navy text-cream">
        <div className="wrap section grid gap-14 lg:grid-cols-2">
          <SectionHead
            light
            eyebrow="Sedex / SMETA"
            title={
              <>
                Ethical trade, <em>independently audited.</em>
              </>
            }
          />
          <div className="flex flex-col gap-6 text-mist" data-reveal>
            <p className="lead !text-mist">
              Sedex is a membership organisation for sharing responsible sourcing data. SMETA (Sedex Members Ethical Trade Audit) is its audit methodology, covering four pillars.
            </p>
            <ul className="grid grid-cols-2 gap-px border border-navy-line bg-navy-line">
              {['Labour standards', 'Health & safety', 'Environment', 'Business ethics'].map((p) => (
                <li key={p} className="bg-navy p-5 font-serif text-[22px] text-cream">
                  {p}
                </li>
              ))}
            </ul>
            <p className="text-[15px]">
              Sedex membership: [ZC reference]. Buyers who are Sedex members can view shared audit reports on the Sedex platform; contact us to request access.
            </p>
          </div>
        </div>
      </section>

      {/* Issuing organisations and verification */}
      <section className="wrap section grid gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-7">
          <SectionHead
            eyebrow="Certificate issuing organisations"
            title={
              <>
                Who checks <em>the checkers.</em>
              </>
            }
            intro="Certificates are issued by accredited certification bodies and audit firms. Each can be verified directly with the issuer or the standard owner."
          />
          <ul className="border-t border-gold-soft" data-reveal>
            {[
              ['Textile Exchange', 'Standard owner: GRS, RCS'],
              ['Forest Stewardship Council', 'Standard owner: FSC® Chain of Custody'],
              ['OEKO-TEX® Association', 'Standard owner: STANDARD 100'],
              ['Sedex', 'Platform: SMETA audits'],
              ['amfori', 'Standard owner: BSCI'],
              ['[Accredited certification body]', 'ISO 9001:2015'],
            ].map(([org, role]) => (
              <li key={org} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gold-soft py-4">
                <span className="font-serif text-[22px] text-navy">{org}</span>
                <span className="text-[14px] text-muted">{role}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center gap-6 bg-sand p-10 md:p-14" data-reveal>
          <ShieldCheck size={40} strokeWidth={1} className="text-gold" aria-hidden="true" />
          <p className="font-serif text-[clamp(28px,3vw,38px)] font-light leading-tight text-navy">
            Need a certificate for a <em>buyer or tender?</em>
          </p>
          <p className="text-body">
            We can send current copies, transaction certificates for specific orders and audit summaries. Some documents are shared only with authorised buyers.
          </p>
          <div>
            <ButtonLink to="/contact?type=general&subject=Certificate%20request#enquiry" arrow>
              Request certificates
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Responsible by design, <em>verified by standards.</em>
          </>
        }
      />
    </>
  )
}
