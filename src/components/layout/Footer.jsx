import { Link } from 'react-router-dom'
import { ArrowUp, Clock, MapPin } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { NAV_LINKS, SERVICE_AREAS } from '../../data/siteContent.js'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-white/10 bg-ink text-white/60">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            A premium grooming service that brings the craft of the barber&apos;s chair to your
            doorstep.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Doorstep only
          </p>
        </div>

        <div>
          <p className="eyebrow text-white/35">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-white/35">Service Areas</p>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICE_AREAS.map((area) => (
              <li key={area} className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-gold/70" strokeWidth={1.5} aria-hidden="true" />
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-white/35">Availability</p>
          <p className="mt-5 flex items-start gap-2 text-sm">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-gold/70"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            By appointment, seven days a week.
          </p>
          <p className="mt-3 text-sm">
            Grooming rituals delivered across Kochi, Ernakulam and Aluva.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-[10px] uppercase tracking-[0.18em] sm:flex-row">
          <p>© {CURRENT_YEAR} Barber At Home. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hidden text-white/35 sm:inline">Kochi · Ernakulam · Aluva</span>
            <Link
              to="/home#top"
              className="inline-flex items-center gap-2 transition-colors hover:text-gold"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
