import { ChevronDown, Mail, Menu, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import logo from '../../assets/images/logo.png'
import { company, mainNav } from '../../data/site'
import { ButtonLink } from '../ui/Button'
import { MegaMenu } from './MegaMenu'
import { MobileDrawer } from './MobileDrawer'

/**
 * Two-tier header on wide screens:
 *   1. brand row (scrolls away): tagline and contacts, centred logo, enquiry actions
 *   2. navigation row (sticks): all nine pages; a small logo slides in once the brand row has gone
 * Below 1280px a single sticky bar with the logo and a menu button.
 */
export function Header() {
  const brandRef = useRef<HTMLDivElement>(null)
  const [stuck, setStuck] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [mega, setMega] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const h = brandRef.current?.offsetHeight ?? 0
      setStuck(window.scrollY > h - 2)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // A new page closes any open menu.
  useEffect(() => {
    setMega(false)
    setDrawer(false)
  }, [pathname])

  // Hover with small delays so the panel does not flicker when the pointer passes by.
  const timer = useRef(0)
  const openMega = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMega(true), 120)
  }
  const closeMega = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMega(false), 220)
  }
  useEffect(() => {
    if (!mega) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mega])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-navy focus:px-4 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      <div aria-hidden="true" className="h-[3px] bg-gold" />

      {/* 1. Brand row */}
      <div
        ref={brandRef}
        className="sticky top-0 z-50 border-b border-gold-soft/60 bg-cream/90 backdrop-blur-md backdrop-saturate-150 xl:static xl:border-b-0 xl:bg-cream xl:backdrop-blur-none"
      >
        <div className="wrap flex h-[76px] items-center justify-between gap-6 xl:grid xl:h-[104px] xl:grid-cols-[1fr_auto_1fr]">
          <div className="hidden flex-col gap-1.5 text-[13px] text-muted xl:flex">
            <p className="text-[11px] uppercase tracking-[0.22em]">{company.tagline}</p>
            <div className="flex items-center gap-5">
              <a href={company.emailHref} className="inline-flex items-center gap-2 transition-colors hover:text-navy">
                <Mail size={14} strokeWidth={1.5} aria-hidden="true" />
                {company.email}
              </a>
              <a href={company.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-navy">
                <Phone size={14} strokeWidth={1.5} aria-hidden="true" />
                {company.phone}
              </a>
            </div>
          </div>

          <Link to="/" aria-label="AIDMA UK home" className="shrink-0">
            <img src={logo} alt="AIDMA UK Ltd" className="h-11 w-auto xl:h-[58px]" />
          </Link>

          <div className="flex items-center justify-end gap-6">
            <ButtonLink to="/contact?type=samples#enquiry" variant="line" className="!hidden xl:!inline-flex">
              Request samples
            </ButtonLink>
            <ButtonLink to="/contact?type=product#enquiry" variant="outline" small className="!hidden sm:!inline-flex">
              Product enquiry
            </ButtonLink>
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              aria-expanded={drawer}
              className="grid size-12 place-items-center border border-navy/30 text-navy transition-colors hover:bg-navy hover:text-cream xl:hidden"
            >
              <Menu size={20} strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Navigation row */}
      <header
        className={`sticky top-0 z-50 hidden border-y border-gold-soft/70 bg-cream/90 backdrop-blur-md backdrop-saturate-150 transition-shadow duration-300 xl:block ${
          stuck ? 'shadow-[0_12px_32px_-18px_rgb(7_14_69/0.35)]' : ''
        }`}
        onMouseLeave={closeMega}
      >
        <div className="wrap flex items-center">
          <Link
            to="/"
            aria-label="AIDMA UK home"
            tabIndex={stuck ? 0 : -1}
            className={`shrink-0 overflow-hidden transition-all duration-500 ease-silk ${stuck ? 'mr-6 w-[84px] opacity-100' : 'mr-0 w-0 opacity-0'}`}
          >
            <img src={logo} alt="" className="h-[33px] w-auto max-w-none" />
          </Link>
          <nav aria-label="Main" className="flex-1">
            <ul className="flex items-center justify-between">
              {mainNav.map((item) => (
                <li key={item.to} onMouseEnter={item.mega ? openMega : closeMega}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    aria-expanded={item.mega ? mega : undefined}
                    aria-haspopup={item.mega ? 'true' : undefined}
                    onFocus={item.mega ? () => setMega(true) : undefined}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-1.5 py-[19px] text-[12px] font-normal uppercase tracking-[0.13em] transition-colors duration-300 hover:text-navy ${
                        isActive ? 'text-navy' : 'text-ink'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {item.mega && (
                          <ChevronDown size={13} strokeWidth={1.5} aria-hidden="true" className={`transition-transform duration-300 ${mega ? 'rotate-180' : ''}`} />
                        )}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 bottom-[11px] h-px origin-left bg-gold transition-transform duration-500 ease-silk ${
                            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {mega && <MegaMenu onEnter={openMega} onClose={() => setMega(false)} />}
      </header>

      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
    </>
  )
}
