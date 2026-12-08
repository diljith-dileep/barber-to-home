import { Clock3, Scissors, ShieldCheck } from 'lucide-react'
import { IMAGES, SERVICE_AREAS } from '../../data/siteContent.js'
import Logo from '../ui/Logo.jsx'

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: 'Verified customer sessions' },
  { icon: Scissors, label: 'Master barbers, at your door' },
  { icon: Clock3, label: 'Seven days a week' },
]

export default function AuthShell({
  eyebrow = 'Customer Portal',
  title,
  subtitle,
  children,
  footer,
  brandTo = '/login',
}) {
  return (
    <div className="min-h-screen bg-ink lg:grid lg:grid-cols-[1.08fr_0.92fr]">
      <aside className="relative hidden min-h-screen overflow-hidden lg:block">
        <img
          src={IMAGES.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink/95" />
        <div className="hero-grid absolute inset-0" aria-hidden="true" />

        <div className="relative flex h-full min-h-screen flex-col justify-between p-10 xl:p-14">
          <Logo to={brandTo} />

          <div className="max-w-xl">
            <p className="eyebrow text-gold">{eyebrow}</p>
            <h2 className="mt-5 font-display text-5xl leading-[0.95] text-white xl:text-6xl">
              The chair comes <em className="italic text-gold">to you.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">
              Sign in to manage bookings, choose your barber and keep your
              grooming ritual in one place.
            </p>

            <ul className="mt-10 grid gap-3 text-xs text-white/60 sm:grid-cols-2">
              {TRUST_ITEMS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-[10px] uppercase tracking-[0.24em] text-white/35">
            {SERVICE_AREAS.join(' / ')}
          </p>
        </div>
      </aside>

      <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-10 sm:px-8 lg:bg-cream lg:py-14">
        <div className="absolute inset-0 lg:hidden">
          <img
            src={IMAGES.hero}
            alt=""
            className="h-full w-full object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-ink/85" />
          <div className="hero-grid absolute inset-0" aria-hidden="true" />
        </div>

        <div className="gold-glow pointer-events-none absolute -right-40 top-0 h-96 w-96 opacity-40" />

        <div className="relative w-full max-w-md">
          <div className="mb-7 flex items-center justify-between lg:hidden">
            <Logo to={brandTo} />
            <span className="text-[9px] uppercase tracking-[0.22em] text-white/45">
              Secure access
            </span>
          </div>

          <div className="border border-ink/10 bg-white p-6 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.55)] sm:p-8">
            <p className="eyebrow text-gold-dark">{eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl leading-none text-ink sm:text-[2.65rem]">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-3 text-sm leading-relaxed text-ink/55">{subtitle}</p>
            ) : null}

            <div className="mt-7">{children}</div>
          </div>

          {footer ? (
            <div className="mt-6 text-center text-xs text-white/55 lg:text-ink/50">
              {footer}
            </div>
          ) : null}

          <p className="mt-8 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[0.2em] text-white/35 lg:text-ink/30">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Secured by Barber At Home
          </p>
        </div>
      </main>
    </div>
  )
}
