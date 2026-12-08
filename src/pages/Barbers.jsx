import { RefreshCw, UsersRound, WifiOff } from 'lucide-react'
import BarberCard from '../components/barbers/BarberCard.jsx'
import useBarbers from '../hooks/useBarbers.js'

export default function Barbers() {
  const { barbers, status, error, reload } = useBarbers()

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-14 pt-32 sm:pt-36 lg:pb-20 lg:pt-40">
        <div
          className="gold-glow absolute -right-40 top-0 h-[460px] w-[540px]"
          aria-hidden="true"
        />
        <div className="hero-grid absolute inset-0" aria-hidden="true" />

        <div className="container-x relative">
          <p className="eyebrow text-gold">The Roster</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h1 className="max-w-3xl text-balance font-display text-4xl leading-[1.02] text-white sm:text-5xl lg:text-6xl">
                Meet the hands behind <em className="italic text-gold">the craft.</em>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/55">
                Verified professionals serving Kochi, Ernakulam and Aluva. Choose
                the barber who fits your ritual.
              </p>
            </div>

            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status === 'error'
                    ? 'bg-red-500'
                    : status === 'success'
                      ? 'bg-emerald-500'
                      : 'animate-pulse bg-gold'
                }`}
                aria-hidden="true"
              />
              {status === 'success'
                ? `${barbers.length} barbers on the roster`
                : status === 'error'
                  ? 'Roster unavailable'
                  : 'Syncing the roster'}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream pb-20 pt-14 lg:pt-20">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {status === 'loading' &&
              [0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-[360px] animate-pulse border border-ink/10 bg-white"
                />
              ))}

            {status === 'error' && (
              <div className="border border-ink/10 bg-white px-6 py-12 text-center sm:col-span-2 lg:col-span-3">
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

            {status === 'success' && barbers.length === 0 && (
              <div className="border border-ink/10 bg-white px-6 py-12 text-center sm:col-span-2 lg:col-span-3">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-ink/10 text-ink/40">
                  <UsersRound className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-2xl text-ink">
                  No barbers available right now.
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/55">
                  The roster is being refreshed. Please check back shortly.
                </p>
              </div>
            )}

            {status === 'success' &&
              barbers.map((barber) => <BarberCard key={barber.id} barber={barber} />)}
          </div>
        </div>
      </section>
    </>
  )
}
