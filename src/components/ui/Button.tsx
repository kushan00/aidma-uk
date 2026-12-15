import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'outline' | 'light' | 'ghost-light' | 'red' | 'line' | 'gold'

type Props = {
  to: string
  children: ReactNode
  variant?: Variant
  arrow?: boolean
  small?: boolean
  className?: string
}

/** A link styled as a button. External and mailto/tel links render as <a>. */
export function ButtonLink({ to, children, variant = 'primary', arrow, small, className = '' }: Props) {
  const cls =
    variant === 'line'
      ? `link-line ${className}`
      : `btn btn-${variant} ${small ? 'btn-sm' : ''} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />}
    </>
  )
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <a href={to} className={cls} {...(to.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {content}
      </a>
    )
  }
  return (
    <Link to={to} className={cls}>
      {content}
    </Link>
  )
}
