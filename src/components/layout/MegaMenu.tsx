import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { products } from '../../data/products'
import { Media } from '../ui/Media'

/** Products panel: every category with a thumbnail; the preview card follows the entry under the pointer. */
export function MegaMenu({ onEnter, onClose }: { onEnter: () => void; onClose: () => void }) {
  const [preview, setPreview] = useState(products[0])
  return (
    <div
      className="absolute inset-x-0 top-full border-b border-gold-soft/70 bg-cream shadow-[0_40px_50px_-30px_rgb(7_14_69/0.35)]"
      style={{ animation: 'rise 0.45s var(--ease-silk) both' }}
      onMouseEnter={onEnter}
      data-lenis-prevent
    >
      <div className="wrap grid grid-cols-[minmax(0,1fr)_300px] gap-12 py-10">
        <div>
          <div className="mb-6 flex items-end justify-between gap-6 border-b border-gold-soft pb-5">
            <div>
              <p className="eyebrow">Products</p>
              <p className="mt-2 max-w-[520px] text-[14px] text-muted">Labels, tags, packaging and trims, developed with you and produced across our global network.</p>
            </div>
            <Link to="/products" onClick={onClose} className="link-line shrink-0">
              View all products <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/products/${p.slug}`}
                  onClick={onClose}
                  onMouseEnter={() => setPreview(p)}
                  onFocus={() => setPreview(p)}
                  className="group flex items-center gap-4 p-2 transition-colors duration-200 hover:bg-sand"
                >
                  <Media picture={p.cover} bare className="size-14 shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-serif text-[20px] leading-tight text-ink group-hover:text-navy">{p.name}</span>
                    <span className="block truncate text-[13px] text-muted">{p.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link to={`/products/${preview.slug}`} onClick={onClose} className="group block">
          <div className="aspect-[4/5] overflow-hidden">
            <Media key={preview.slug} picture={preview.cover} compact className="h-full w-full" imgClassName="animate-kenburns" />
          </div>
          <p className="mt-4 font-serif text-[24px] leading-tight text-navy">{preview.name}</p>
          <p className="mt-1 text-[14px] text-muted">{preview.summary}</p>
        </Link>
      </div>
    </div>
  )
}
