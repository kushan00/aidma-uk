import { ChevronDown, Mail, MapPin, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import logo from '../../assets/images/logo.png'
import { menus } from '../../data/menus'
import { company, mainNav } from '../../data/site'
import { useScrollLock } from '../../motion/SmoothScroll'
import { ButtonLink } from '../ui/Button'

/** Full menu for tablets and phones: slides in from the right; Escape, the cross or the backdrop close it. */
export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  // Which dropdown section is expanded (Products or Solutions).
  const [expanded, setExpanded] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    const onResize = () => window.innerWidth >= 1280 && onClose()
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open, onClose])

  return (
    <div className={`fixed inset-0 z-[100] xl:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open} inert={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-navy-deep/50 transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-lenis-prevent
        className={`absolute inset-y-0 right-0 flex w-[min(440px,100%)] flex-col overflow-y-auto bg-cream transition-transform duration-[600ms] ease-silk ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-gold-soft px-6 py-5">
          <img src={logo} alt="AIDMA UK Ltd" className="h-10 w-auto" />
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="grid size-12 place-items-center border border-navy/30 text-navy">
            <X size={20} strokeWidth={1.25} />
          </button>
        </div>
        <nav aria-label="Main" className="flex-1 px-6 py-4">
          <ul>
            {mainNav.map((item, i) => (
              <li
                key={item.to}
                className="border-b border-gold-soft/60"
                style={open ? { animation: `rise 0.7s var(--ease-silk) ${0.12 + i * 0.04}s both` } : undefined}
              >
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) => `block flex-1 py-3.5 font-serif text-[28px] leading-tight ${isActive ? 'text-navy italic' : 'text-ink'}`}
                  >
                    {item.label}
                  </NavLink>
                  {item.mega && (
                    <button
                      type="button"
                      aria-expanded={expanded === item.mega}
                      aria-label={`Show ${item.label} links`}
                      onClick={() => setExpanded((v) => (v === item.mega ? null : (item.mega ?? null)))}
                      className="grid size-11 place-items-center rounded-full border border-gold-soft text-navy"
                    >
                      <ChevronDown size={18} strokeWidth={1.25} className={`transition-transform duration-300 ${expanded === item.mega ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>
                {item.mega && (
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-silk ${expanded === item.mega ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      {menus[item.mega].columns.map((col) => (
                        <div key={col.title} className="pb-3 pl-4">
                          <p className="pt-2 text-[11px] uppercase tracking-[0.2em] text-crimson">{col.title}</p>
                          <ul>
                            {col.links.map((l) => (
                              <li key={l.label}>
                                <Link to={l.to} onClick={onClose} className="block py-1.5 text-[15px] text-body hover:text-navy">
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link to={menus[item.mega].viewAll} onClick={onClose} className="link-line mb-4 ml-4">
                        View all
                      </Link>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3 border-t border-gold-soft bg-sand px-6 py-7 text-[14px] text-body">
          <a href={company.emailHref} className="flex items-center gap-3">
            <Mail size={16} strokeWidth={1.5} className="text-gold" aria-hidden="true" /> {company.email}
          </a>
          <a href={company.phoneHref} className="flex items-center gap-3">
            <Phone size={16} strokeWidth={1.5} className="text-gold" aria-hidden="true" /> {company.phone}
          </a>
          <p className="flex items-center gap-3">
            <MapPin size={16} strokeWidth={1.5} className="text-gold" aria-hidden="true" /> {company.addressLines.join(', ')}
          </p>
          <div className="pt-3">
            <ButtonLink to="/contact?type=product#enquiry" arrow className="w-full">
              Product enquiry
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  )
}
