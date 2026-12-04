import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Product } from '../../data/products'
import { Media } from './Media'

/** Editorial product card: picture, then name and a one-line promise. The picture zooms gently on hover. */
export function ProductCard({ product, aspect = 'aspect-[4/5]' }: { product: Product; aspect?: string }) {
  return (
    <Link to={`/products/${product.slug}`} className="group block" draggable={false}>
      <div className={`relative overflow-hidden ${aspect}`}>
        <Media
          picture={product.cover}
          compact
          className="h-full w-full"
          imgClassName="transition-transform duration-[900ms] ease-silk group-hover:scale-[1.06]"
        />
        <span className="absolute left-4 top-4 bg-cream/90 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-muted backdrop-blur-sm">{product.group}</span>
      </div>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <h3 className="font-serif text-[28px] font-normal leading-tight text-ink transition-colors duration-300 group-hover:text-navy">{product.name}</h3>
          <p className="mt-1 text-[15px] text-muted">{product.tagline}</p>
        </div>
        <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-gold-soft text-navy transition-all duration-500 ease-silk group-hover:rotate-45 group-hover:border-navy group-hover:bg-navy group-hover:text-cream">
          <ArrowUpRight size={16} strokeWidth={1.25} />
        </span>
      </div>
    </Link>
  )
}
