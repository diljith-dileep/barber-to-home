import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Clock3,
  MapPin,
  RefreshCw,
  ShieldCheck,
  WifiOff,
} from 'lucide-react'
import useBarbers from '../hooks/useBarbers.js'
import { initialsFor, titleCase } from '../utils/format.js'

export default function BarberDetail() {
  const { id } = useParams()
  const { barbers, status, error, reload } = useBarbers()
  const [imageFailed, setImageFailed] = useState(false)
  const barber = barbers.find((item) => item.id === id)
  const showImage = Boolean(barber?.imageUrl) && !imageFailed

  return (
    <section className="min-h-screen bg-cream pb-20 pt-32 sm:pt-36 lg:pt-40">
      <div className="container-x">
        <Link
          to="/barbers"
          className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/45 transition-colors hover:text-gold-dark"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          Back to the roster
        </Link>

        {status === 'loading' ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="aspect-[4/5] animate-pulse bg-ink/10" />
            <div className="space-y-4 py-4">
              <div className="h-4 w-32 animate-pulse bg-ink/10" />
              <div className="h-14 w-2/3 animate-pulse bg-ink/10" />
              <div className="h-24 w-full animate-pulse bg-ink/10" />
            </div>
          </div>
        ) : null}

        {status === 'error' ? (
          <div className="mt-10 border border-ink/10 bg-white px-6 py-14 text-center">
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
        ) : null}

        {status === 'success' && !barber ? (
          <div className="mt-10 border border-ink/10 bg-white px-6 py-14 text-center">
            <p className="font-display text-4xl text-ink">Barber not found.</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/55">
              This profile is no longer on the active roster. Browse the current
              team to find your barber.
            </p>
            <Link to="/barbers" className="btn btn-gold mt-7">
              View the roster
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : null}

        {status === 'success' && barber ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink">
              {showImage ? (
                <img
                  src={barber.imageUrl}
                  alt={`${titleCase(barber.name)} profile`}
                  className="h-full w-full object-cover"
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <div className="grid h-full place-items-center bg-gradient-to-br from-ink-soft to-ink">
                  <span className="font-display text-[9rem] italic leading-none text-gold/75">
                    {initialsFor(barber.name)}
                  </span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-6 pt-20">
                <p className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified professional
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center py-2">
              <p className="eyebrow text-gold-dark">Barber profile</p>
              <h1 className="mt-4 font-display text-5xl leading-none text-ink sm:text-6xl">
                {titleCase(barber.name)}
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink/60">
                A verified member of the Barber At Home roster, bringing
                professional grooming to your doorstep across{' '}
                {barber.area || 'Kochi'}.
              </p>

              <div className="mt-8 grid grid-cols-3 divide-x divide-ink/10 border-y border-ink/10 py-5">
                <div className="pr-4">
                  <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Experience
                  </p>
                  <p className="mt-2 font-display text-3xl text-ink">
                    {barber.experience}
                    <span className="ml-1 text-sm italic text-ink/45">yrs</span>
                  </p>
                </div>

                <div className="px-4">
                  <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Service area
                  </p>
                  <p className="mt-2 font-display text-2xl text-ink">
                    {barber.area || 'Kochi'}
                  </p>
                </div>

                <div className="pl-4">
                  <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    Status
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 font-display text-2xl text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                    {barber.status}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/services" className="btn btn-gold">
                  Browse services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/booking/barber" className="btn btn-outline-ink">
                  Continue booking
                </Link>
              </div>

              <p className="mt-5 max-w-lg border-l-2 border-gold/60 pl-3 text-xs leading-relaxed text-ink/50">
                Online scheduling with this barber arrives in the next booking
                phase. Your selected service stays saved for this journey.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
