import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Baby,
  Brush,
  Droplets,
  RefreshCw,
  Scissors,
  Sparkles,
  WifiOff,
} from 'lucide-react'
import useServices from '../../hooks/useServices.js'
import { serviceDescription } from '../../data/serviceMeta.js'
import { formatPrice } from '../../utils/format.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

function ServiceGlyph({ name }) {
  const normalized = name.toLowerCase()
  const className = 'h-5 w-5'

  if (normalized.includes('kid') || normalized.includes('child')) {
    return <Baby className={className} strokeWidth={1.5} aria-hidden="true" />
  }
  if (normalized.includes('beard')) {
    return <Brush className={className} strokeWidth={1.5} aria-hidden="true" />
  }
  if (normalized.includes('facial') || normalized.includes('clean')) {
    return <Sparkles className={className} strokeWidth={1.5} aria-hidden="true" />
  }
  if (normalized.includes('styl') || normalized.includes('wash')) {
    return <Droplets className={className} strokeWidth={1.5} aria-hidden="true" />
  }
  return <Scissors className={className} strokeWidth={1.5} aria-hidden="true" />
}

function SkeletonCard() {
  return (
    <div className="h-full animate-pulse border border-ink/10 bg-white p-7">
      <div className="h-12 w-12 bg-ink/10" />
      <div className="mt-8 h-6 w-2/3 bg-ink/10" />
      <div className="mt-3 h-4 w-full bg-ink/10" />
      <div className="mt-2 h-4 w-4/5 bg-ink/10" />
      <div className="mt-10 h-10 w-1/2 bg-ink/10" />
    </div>
  )
}

export default function ServicesPreview() {
  const { services, status, error, reload } = useServices()
  const preview = services.slice(0, 4)

  const statusLabel =
    status === 'success'
      ? `${services.length} services on the live menu`
      : status === 'error'
        ? 'Menu temporarily unavailable'
        : 'Syncing the live menu'

  return (
    <section id="services" className="scroll-mt-24 bg-cream py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionHeading
              eyebrow="The Grooming Menu"
              title={
                <>
                  Rituals of <em className="italic text-gold-dark">refinement.</em>
                </>
              }
              description="A considered menu of haircuts, beard work and grooming treatments — prepared for the home, finished to salon standard."
            />
            <p className="mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/40">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status === 'error'
                    ? 'bg-red-500'
                    : status === 'success'
                      ? 'bg-emerald-600'
                      : 'animate-pulse bg-gold'
                }`}
                aria-hidden="true"
              />
              {statusLabel}
            </p>
          </div>

          <a
            href="#how-it-works"
            className="group inline-flex items-center gap-3 self-start text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/60 transition-colors hover:text-ink lg:self-auto"
          >
            How it works
            <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {status === 'loading' &&
            [0, 1, 2, 3].map((item) => (
              <div key={item} className="h-full">
                <SkeletonCard />
              </div>
            ))}

          {status === 'error' && (
            <div className="border border-ink/10 bg-white/70 px-6 py-14 text-center sm:col-span-2 xl:col-span-4">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-ink/10 text-ink/40">
                <WifiOff className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink/60">{error}</p>
              <button type="button" onClick={reload} className="btn btn-ink mt-7">
                Try Again
                <RefreshCw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          )}

          {status === 'success' && preview.length === 0 && (
            <div className="border border-ink/10 bg-white/70 px-6 py-14 text-center sm:col-span-2 xl:col-span-4">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-ink/10 text-ink/40">
                <Scissors className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="mt-5 font-display text-2xl text-ink">The menu is being prepared.</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/55">
                Our barbers are curating the service list. Please check back shortly.
              </p>
              <button type="button" onClick={reload} className="btn btn-ink mt-7">
                Refresh Menu
                <RefreshCw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          )}

          {status === 'success' &&
            preview.map((service, index) => (
              <Reveal key={service.id} delay={index * 80} className="h-full">
                <Link
                  to="/services"
                  aria-label={`View and select ${service.name}`}
                  className="block h-full"
                >
                  <article className="group relative flex h-full flex-col justify-between overflow-hidden border border-ink/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-ink hover:bg-ink">
                  <span
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex items-start justify-between">
                      <span className="grid h-12 w-12 place-items-center border border-gold/40 text-gold-dark transition-colors duration-500 group-hover:border-gold/70 group-hover:text-gold">
                        <ServiceGlyph name={service.name} />
                      </span>
                      <span className="font-display text-3xl italic text-ink/15 transition-colors duration-500 group-hover:text-gold/40">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-7 font-display text-2xl leading-tight text-ink transition-colors duration-500 group-hover:text-white">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/55 transition-colors duration-500 group-hover:text-white/55">
                      {serviceDescription(service)}
                    </p>
                  </div>

                  <div className="mt-8 flex items-end justify-between border-t border-ink/10 pt-5 transition-colors duration-500 group-hover:border-white/15">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-ink/40 transition-colors group-hover:text-white/40">
                        Price
                      </p>
                      <p className="mt-1 font-display text-2xl text-ink transition-colors group-hover:text-gold">
                        {formatPrice(service.price)}
                      </p>
                    </div>
                    {service.duration ? (
                      <span className="text-xs text-ink/45 transition-colors group-hover:text-white/45">
                        {service.duration} min
                      </span>
                    ) : (
                      <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-ink/40 transition-colors group-hover:text-white/40">
                        At home
                      </span>
                    )}
                  </div>
                  </article>
                </Link>
              </Reveal>
            ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-ink/40">
            <Sparkles
              className="h-3.5 w-3.5 text-gold-dark"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Every appointment includes a consultation, precision finish and a sanitised workspace.
          </p>
          <Link to="/services" className="btn btn-ink self-start sm:self-auto">
            View Full Menu
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
