import { ArrowLeft, ArrowRight, RefreshCw, Scissors, ShieldCheck, Sparkles, WifiOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import BookingStepper from '../components/booking/BookingStepper.jsx'
import ServiceSummary from '../components/booking/ServiceSummary.jsx'
import ServiceCard from '../components/services/ServiceCard.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import useBooking from '../hooks/useBooking.js'
import useServices from '../hooks/useServices.js'

function SkeletonCard() {
  return (
    <div className="h-full animate-pulse overflow-hidden border border-ink/10 bg-white">
      <div className="aspect-[16/10] bg-ink/10" />
      <div className="p-6">
        <div className="h-6 w-2/3 bg-ink/10" />
        <div className="mt-3 h-4 w-full bg-ink/10" />
        <div className="mt-2 h-4 w-4/5 bg-ink/10" />
        <div className="mt-6 h-9 w-full bg-ink/10" />
      </div>
    </div>
  )
}

export default function Services() {
  const { services, status, error, reload } = useServices()
  const { selectedService, selectService, clearService } = useBooking()
  const navigate = useNavigate()

  const selectedId = selectedService?.id

  const handleSelect = (service) => {
    if (selectedId === service.id) {
      clearService()
      return
    }
    selectService(service)
  }

  const scrollToMenu = () => {
    document.getElementById('service-menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleContinue = () => {
    if (!selectedService) return
    navigate('/booking/barber', {
      state: { serviceId: selectedService.id, service: selectedService },
    })
  }

  const statusLabel =
    status === 'success'
      ? `${services.length} services available`
      : status === 'error'
        ? 'Menu temporarily unavailable'
        : 'Syncing the live menu'

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-14 pt-32 sm:pt-36 lg:pb-20 lg:pt-40">
        <div
          className="gold-glow absolute -right-40 top-0 h-[460px] w-[540px]"
          aria-hidden="true"
        />
        <div className="hero-grid absolute inset-0" aria-hidden="true" />

        <div className="container-x relative">
          <Link
            to="/home"
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            Back to home
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow text-gold">Step 1 of 3 · Choose Services</p>
              <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl leading-[1.02] text-white sm:text-5xl lg:text-6xl">
                Select your <em className="italic text-gold">grooming ritual.</em>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/55">
                Pick one service to begin. Your choice is saved automatically, so you can refresh
                or return later without starting over.
              </p>
            </div>
            <BookingStepper current={1} />
          </div>
        </div>
      </section>

      <section className="bg-cream pb-28 pt-14 lg:pb-20 lg:pt-20">
        <div className="container-x">
          <div
            id="service-menu"
            className="grid scroll-mt-28 gap-10 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-14"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/45">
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
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/35">
                  Tap a card to select or deselect
                </p>
              </div>

              <p aria-live="polite" className="sr-only">
                {selectedService ? `${selectedService.name} selected` : 'No service selected'}
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {status === 'loading' &&
                  [0, 1, 2, 3].map((item) => (
                    <div key={item} className="h-full">
                      <SkeletonCard />
                    </div>
                  ))}

                {status === 'error' && (
                  <div className="border border-ink/10 bg-white/70 px-6 py-14 text-center sm:col-span-2">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-ink/10 text-ink/40">
                      <WifiOff className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink/60">
                      {error}
                    </p>
                    <button type="button" onClick={reload} className="btn btn-ink mt-7">
                      Try Again
                      <RefreshCw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>
                )}

                {status === 'success' && services.length === 0 && (
                  <div className="border border-ink/10 bg-white/70 px-6 py-14 text-center sm:col-span-2">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-ink/10 text-ink/40">
                      <Scissors className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <p className="mt-5 font-display text-2xl text-ink">
                      The menu is being prepared.
                    </p>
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
                  services.map((service, index) => (
                    <Reveal
                      key={service.id}
                      delay={Math.min(index, 5) * 60}
                      className="h-full"
                    >
                      <ServiceCard
                        service={service}
                        selected={selectedId === service.id}
                        onSelect={handleSelect}
                      />
                    </Reveal>
                  ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <ServiceSummary
                service={selectedService}
                onChange={scrollToMenu}
                onRemove={clearService}
                onContinue={handleContinue}
              />

              <div className="mt-5 border border-ink/10 bg-white/60 p-5">
                <p className="flex items-start gap-2 text-xs leading-relaxed text-ink/55">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  Every service includes a consultation and a sanitised, professional setup at
                  your doorstep.
                </p>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ink/55">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  Prices come directly from our live booking menu — no hidden charges.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {selectedService ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/40 bg-ink/95 px-5 py-4 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                Selected
              </p>
              <p className="truncate font-display text-lg text-white">{selectedService.name}</p>
            </div>
            <button
              type="button"
              onClick={handleContinue}
              className="btn btn-gold shrink-0 px-5 py-3"
            >
              Continue
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
