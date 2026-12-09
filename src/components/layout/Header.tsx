import { ChevronDown, Mail, Menu, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import logoLight from '../../assets/images/logo-light.png'
import logo from '../../assets/images/logo.png'
import { menus } from '../../data/menus'
import { company, mainNav, type NavItem } from '../../data/site'
import { ButtonLink } from '../ui/Button'
import { MegaMenu } from './MegaMenu'
import { MobileDrawer } from './MobileDrawer'

type MegaKey = NonNullable<NavItem['mega']>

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
  const [mega, setMega] = useState<MegaKey | null>(null)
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
    setMega(null)
    setDrawer(false)
  }, [pathname])

  // Hover with small delays so the panel does not flicker when the pointer passes by.
  const timer = useRef(0)
  const openMega = (key: MegaKey) => {
    window.clearTimeout(timer.current)
    // Moving from one open menu to the other switches almost at once.
    timer.current = window.setTimeout(() => setMega(key), mega ? 60 : 120)
  }
  const keepMega = () => window.clearTimeout(timer.current)
  const closeMega = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMega(null), 220)
  }
  useEffect(() => {
    if (!mega) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mega])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-navy focus:px-4 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      {/* 1. Brand row */}
      <div
        ref={brandRef}
        className="sticky top-0 z-50 border-b border-gold-soft/60 bg-blush/90 backdrop-blur-md backdrop-saturate-150 xl:static xl:border-b-0 xl:bg-blush xl:backdrop-blur-none"
      >
        <div className="wrap flex h-[76px] items-center justify-between gap-6 xl:grid xl:h-[104px] xl:grid-cols-[1fr_auto_1fr]">
          <div className="hidden flex-col gap-2 text-[14px] text-midnight xl:flex">
            <p className="text-[12px] uppercase tracking-[0.2em]">{company.tagline}</p>
            <div className="flex items-center gap-4">
              <a href={company.emailHref} className="inline-flex items-center gap-2 transition-colors hover:text-crimson">
                <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
                {company.email}
              </a>
              <span aria-hidden="true" className="h-4 w-px bg-gold/70" />
              <a href={company.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-crimson">
                <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
                {company.phone}
              </a>
            </div>
          </div>

          <Link to="/" aria-label="AIDMA UK home" className="shrink-0">
            <img src={logo} alt="AIDMA UK Ltd" className="h-11 w-auto xl:h-[62px]" />
          </Link>

          <div className="flex items-center justify-end gap-7">
            <ButtonLink to="/contact?type=samples#enquiry" variant="line" className="link-accent !hidden !text-midnight xl:!inline-flex">
              Request samples
            </ButtonLink>
            <ButtonLink to="/contact?type=product#enquiry" variant="red" className="!hidden sm:!inline-flex xl:px-8">
              Product enquiry
            </ButtonLink>
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              aria-expanded={drawer}
              className="grid size-12 place-items-center bg-midnight text-cream transition-colors hover:bg-crimson xl:hidden"
            >
              <Menu size={20} strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Navigation row */}
      <header
        className={`sticky top-0 z-50 hidden bg-midnight text-cream transition-shadow duration-300 xl:block ${
          stuck ? 'shadow-[0_14px_34px_-18px_rgb(8_29_75/0.6)]' : ''
        }`}
        onMouseLeave={closeMega}
      >
        <div className="wrap flex items-center">
          <Link
            to="/"
            aria-label="AIDMA UK home"
            tabIndex={stuck ? 0 : -1}
            className={`shrink-0 overflow-hidden transition-all duration-500 ease-silk ${stuck ? 'mr-6 w-[68px] opacity-100' : 'mr-0 w-0 opacity-0'}`}
          >
            <img src={logoLight} alt="" className="h-[27px] w-auto max-w-none" />
          </Link>
          <nav aria-label="Main" className="flex-1">
            <ul className="flex items-center justify-between gap-3">
              {mainNav.map((item) => (
                <li key={item.to} onMouseEnter={() => (item.mega ? openMega(item.mega) : closeMega())}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    aria-expanded={item.mega ? mega === item.mega : undefined}
                    aria-controls={item.mega && mega === item.mega ? `mega-${item.mega}` : undefined}
                    aria-haspopup={item.mega ? 'true' : undefined}
                    onFocus={() => setMega(item.mega ?? null)}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-1 whitespace-nowrap py-[21px] text-[11px] font-normal uppercase tracking-[0.07em] min-[1440px]:text-[12px] min-[1440px]:tracking-[0.08em] transition-colors duration-300 hover:text-white ${
                        isActive ? 'text-white' : 'text-haze'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {item.mega && (
                          <ChevronDown size={14} strokeWidth={1.5} aria-hidden="true" className={`transition-transform duration-300 ${mega === item.mega ? 'rotate-180' : ''}`} />
                        )}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 bottom-[12px] h-[3px] origin-left rounded-full bg-gold-light transition-transform duration-500 ease-silk ${
                            isActive || (item.mega && mega === item.mega) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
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
        {mega && <MegaMenu key={mega} menu={menus[mega]} onEnter={keepMega} onClose={() => setMega(null)} />}
      </header>

      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
    </>
  )
}
