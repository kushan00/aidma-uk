import type { Picture, Tone } from '../../data/products'

const tones: Record<Tone, string> = {
  sand: 'bg-sand text-muted',
  oat: 'bg-oat text-muted',
  stone: 'bg-stone text-[#4f483f]',
  taupe: 'bg-taupe text-[#2e2a26]',
  navy: 'bg-navy text-gold-soft',
}

type Props = {
  picture: Picture
  className?: string
  imgClassName?: string
  eager?: boolean
  /** Hide the "what this picture should show" caption on small placeholders. */
  compact?: boolean
  /** No text at all: for thumbnails. */
  bare?: boolean
}

/**
 * A photo, or (while photography is still to come) a woven-texture placeholder in the brand palette
 * that names the picture it is waiting for.
 */
export function Media({ picture, className = '', imgClassName = '', eager, compact, bare }: Props) {
  if (picture.src && picture.fit === 'contain') {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img src={picture.src} alt="" aria-hidden="true" decoding="async" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-2xl" />
        <img
          data-media
          src={picture.src}
          alt={picture.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`relative block h-full w-full object-contain ${imgClassName}`}
          style={picture.position ? { objectPosition: picture.position } : undefined}
        />
      </div>
    )
  }
  if (picture.src) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          data-media
          src={picture.src}
          alt={picture.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`block h-full w-full object-cover ${imgClassName}`}
          style={picture.position ? { objectPosition: picture.position } : undefined}
        />
      </div>
    )
  }
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        data-media
        role="img"
        aria-label={picture.alt}
        className={`weave flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center ${tones[picture.tone ?? 'oat']} ${imgClassName}`}
      >
        {!bare && <span className="text-[11px] font-normal uppercase tracking-[0.2em]">Image to come</span>}
        {!compact && !bare && <span className="max-w-[24ch] font-serif text-[15px] leading-snug opacity-80">{picture.alt}</span>}
      </div>
    </div>
  )
}
