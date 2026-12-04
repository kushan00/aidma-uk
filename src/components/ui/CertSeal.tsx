/** A round seal standing in for a certification logo until the official artwork is supplied. */
export function CertSeal({ short, name, size = 'md', dark }: { short: string; name: string; size?: 'sm' | 'md' | 'lg'; dark?: boolean }) {
  const dims = { sm: 'size-20 text-[20px]', md: 'size-28 text-[26px]', lg: 'size-36 text-[32px]' }[size]
  return (
    <span
      role="img"
      aria-label={`${name} (logo to come)`}
      className={`relative grid shrink-0 place-items-center rounded-full border font-serif ${dims} ${
        dark ? 'border-gold/70 bg-navy-soft text-cream' : 'border-gold bg-cream text-navy'
      }`}
    >
      <span aria-hidden="true" className={`absolute inset-[5px] rounded-full border border-dashed ${dark ? 'border-gold-soft/40' : 'border-gold-soft'}`} />
      <span aria-hidden="true" className="relative leading-none">
        {short}
      </span>
    </span>
  )
}
