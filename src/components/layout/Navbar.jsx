import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, LockKeyhole, Menu, X } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { NAV_LINKS, SERVICE_AREAS } from '../../data/siteContent.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const closeMenu = () => setOpen(false)
    window.addEventListener('popstate', closeMenu)
    return () => window.removeEventListener('popstate', closeMenu)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const closeMenu = () => setOpen(false)

  const isActive = (to) => {
    if (to === '/services') return pathname.startsWith('/services')
    if (to === '/barbers') {
      return pathname.startsWith('/barbers') || pathname.startsWith('/barber/')
    }
    return false
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? 'border-b border-white/10 bg-ink/95 py-3 backdrop-blur-md'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container-x flex items-center justify-between gap-5">
          <Logo onClick={closeMenu} />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex xl:gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                aria-current={isActive(link.to) ? 'page' : undefined}
                className={`nav-link ${isActive(link.to) ? 'text-white after:w-full' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 lg:gap-3">
            <Link
              to="/services"
              onClick={closeMenu}
              className="btn btn-gold hidden px-5 py-3.5 xl:inline-flex"
            >
              Book a Barber
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <Link
              to="/admin/login"
              onClick={closeMenu}
              className="hidden h-11 items-center gap-2 border border-white/15 px-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/65 transition-colors hover:border-gold hover:text-gold lg:inline-flex"
            >
              <LockKeyhole className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              Admin
            </Link>

            <Link
              to="/admin/login"
              onClick={closeMenu}
              aria-label="Admin login"
              title="Admin login"
              className="grid h-11 w-11 place-items-center border border-white/15 text-white/65 transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <LockKeyhole className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-11 w-11 place-items-center border border-white/20 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-ink px-6 pb-10 pt-32 transition-all duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto">
          <nav
            aria-label="Mobile"
            className="flex flex-col divide-y divide-white/10 border-y border-white/10"
          >
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                aria-current={isActive(link.to) ? 'page' : undefined}
                className={`group flex items-center justify-between py-6 font-display text-3xl transition-colors hover:text-gold ${
                  isActive(link.to) ? 'text-gold' : 'text-white/85'
                }`}
              >
                <span>
                  <span className="mr-4 align-middle text-[10px] tracking-[0.3em] text-gold/60">
                    0{index + 1}
                  </span>
                  {link.label}
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-white/25 transition-colors group-hover:text-gold"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>

          <Link to="/services" onClick={closeMenu} className="btn btn-gold mt-6 w-full">
            Book a Barber
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>

          <Link
            to="/admin/login"
            onClick={closeMenu}
            className="mt-2 flex w-full items-center justify-center gap-2 border border-white/15 px-3 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-gold hover:text-gold"
          >
            <LockKeyhole className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            Admin login
          </Link>

          <div className="mt-auto pt-10">
            <p className="eyebrow text-white/35">Serving</p>
            <p className="mt-3 font-display text-xl text-white/70">
              {SERVICE_AREAS.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
