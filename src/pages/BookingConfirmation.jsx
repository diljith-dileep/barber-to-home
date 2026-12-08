import { Link, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Hash,
  IndianRupee,
  MapPin,
  Phone,
  Scissors,
  UserRound,
} from 'lucide-react'
import { formatCurrency } from '../utils/format.js'

export default function BookingConfirmation() {
  const location = useLocation()
  const booking = location.state?.booking

  if (!booking) {
    return (
      <section className="min-h-screen bg-cream pb-20 pt-32 sm:pt-36 lg:pt-40">
        <div className="container-x">
          <div className="mx-auto max-w-2xl border border-ink/10 bg-white px-6 py-14 text-center sm:px-10">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-dark">
              <CalendarDays className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p className="eyebrow mt-6 text-gold-dark">Order confirmation</p>
            <h1 className="mt-3 font-display text-4xl leading-none text-ink sm:text-5xl">
              No order details yet.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/55">
              Place an order from the services page and its confirmation will appear here.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/services" className="btn btn-gold">
                Browse services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/home" className="btn btn-outline-ink">
                Back home
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const contactNumber = booking.phone || 'the number you provided'

  return (
    <section className="min-h-screen bg-cream pb-20 pt-32 sm:pt-36 lg:pt-40">
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p className="eyebrow mt-6 text-gold-dark">Order placed successfully</p>
            <h1 className="mt-3 font-display text-4xl leading-none text-ink sm:text-5xl">
              Thank you for your order!
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/55">
              Our team will call {contactNumber} to confirm your barber and visit time.
            </p>
          </div>

          <div className="mt-9 border border-ink/10 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-6">
              <div>
                <p className="eyebrow flex items-center gap-2 text-gold-dark">
                  <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                  {booking.service || 'Grooming service'}
                </p>
                <h2 className="mt-2 font-display text-3xl leading-none text-ink">
                  {booking.barber || 'Barber to be assigned'}
                </h2>
              </div>

              <span className="border border-gold/40 bg-gold/10 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                {booking.status || 'Pending'}
              </span>
            </div>

            <div className="mt-6 grid gap-5 text-xs sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                  <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                  Customer
                </p>
                <p className="mt-1.5 text-ink/70">{booking.customer || 'Not provided'}</p>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Phone
                </p>
                <p className="mt-1.5 text-ink/70">{booking.phone || 'Not provided'}</p>
              </div>

              <div className="sm:col-span-2">
                <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Location
                </p>
                <p className="mt-1.5 leading-relaxed text-ink/70">
                  {booking.location || 'Not provided'}
                </p>
              </div>

              {booking.notes ? (
                <div className="sm:col-span-2">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                    Notes
                  </p>
                  <p className="mt-1.5 leading-relaxed text-ink/70">{booking.notes}</p>
                </div>
              ) : null}

              <div>
                <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                  <Hash className="h-3.5 w-3.5" aria-hidden="true" />
                  Reference
                </p>
                <p className="mt-1.5 break-all text-ink/70">{booking.id || 'Not provided'}</p>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                  <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                  Amount
                </p>
                <p className="mt-1.5 text-ink/70">
                  {formatCurrency(booking.amount) || 'Not provided'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 border border-gold/30 bg-gold/[0.08] p-5 text-center">
            <p className="text-xs leading-relaxed text-ink/60">
              No payment was collected online. Keep your reference handy and have your phone
              nearby for our confirmation call.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/services" className="btn btn-gold">
              Book another service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/home" className="btn btn-outline-ink">
              Back home
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
