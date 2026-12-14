import type { Certificate } from '../../data/certificates'

/**
 * A certificate's logo on a white round seal with a dotted gold ring.
 * Certificates without artwork (e.g. SMETA, Higg) show their short name instead.
 */
export function CertSeal({ cert, size = 'md', dark }: { cert: Certificate; size?: 'sm' | 'md' | 'lg'; dark?: boolean }) {
  const dims = { sm: 'size-20 text-[18px]', md: 'size-28 text-[24px]', lg: 'size-36 text-[30px]' }[size]
  return (
    <span
      role="img"
      aria-label={`${cert.name} logo`}
      className={`relative grid shrink-0 place-items-center rounded-full font-serif ${dims} ${dark ? 'bg-cream text-navy' : 'bg-white text-navy'} shadow-[0_6px_18px_-10px_rgb(11_22_96/0.35)]`}
    >
      <span aria-hidden="true" className="absolute inset-[4px] rounded-full border-2 border-dotted border-gold-soft" />
      {cert.logo ? (
        <img src={cert.logo} alt="" loading="lazy" draggable={false} className="relative h-auto max-h-[62%] object-contain" style={{ width: `${(cert.fit ?? 0.66) * 100}%` }} />
      ) : (
        <span aria-hidden="true" className="relative leading-none">
          {cert.short}
        </span>
      )}
    </span>
  )
}
