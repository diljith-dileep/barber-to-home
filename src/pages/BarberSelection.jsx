import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  Scissors,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import AuthAlert from '../components/auth/AuthAlert.jsx'
import AuthField from '../components/auth/AuthField.jsx'
import BookingStepper from '../components/booking/BookingStepper.jsx'
import ServiceSummary from '../components/booking/ServiceSummary.jsx'
import useBooking from '../hooks/useBooking.js'
import { createBooking } from '../services/api.js'
import { validateLocation, validateName, validatePhone } from '../utils/validation.js'

const today = new Date()
const localDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
const EMPTY_FORM = {
  name: '',
  phone: '',
  location: '',
  bookingDate: localDate,
  bookingTime: '',
  notes: '',
}

export default function BarberSelection() {
  const { selectedService, clearService } = useBooking()
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY_FORM)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = () => navigate('/services')

  const handleRemove = () => {
    clearService()
    navigate('/services')
  }

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setFieldErrors((current) => ({ ...current, [field]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')

    const nextErrors = {
      name: validateName(form.name),
      phone: validatePhone(form.phone),
      location: validateLocation(form.location),
      bookingDate: form.bookingDate ? '' : 'Choose an appointment date.',
      bookingTime: form.bookingTime ? '' : 'Choose an appointment time.',
    }
    setFieldErrors(nextErrors)

    if (nextErrors.name || nextErrors.phone || nextErrors.location) return

    setSubmitting(true)
    try {
      const result = await createBooking({
        name: form.name.trim(),
        phone: form.phone.trim(),
        location: form.location.trim(),
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        amount: selectedService.price,
        bookingDate: form.bookingDate,
        bookingTime: form.bookingTime,
        paymentMethod: 'Cash',
        notes: form.notes.trim(),
      })

      clearService()
      navigate('/booking-confirmation', {
        replace: true,
        state: { booking: result.booking },
      })
    } catch (err) {
      setSubmitError(err.message || 'Unable to place your order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!selectedService) {
    return (
      <section className="relative min-h-screen overflow-hidden bg-ink pb-24 pt-36">
        <div
          className="gold-glow absolute left-1/2 top-10 h-[440px] w-[540px] -translate-x-1/2"
          aria-hidden="true"
        />
        <div className="hero-grid absolute inset-0" aria-hidden="true" />

        <div className="container-x relative">
          <BookingStepper current={2} />
          <div className="mx-auto mt-14 max-w-xl border border-white/10 bg-white/[0.03] px-6 py-12 text-center sm:px-10">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 text-gold">
              <Scissors className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h1 className="mt-6 text-balance font-display text-4xl text-white sm:text-5xl">
              Choose a service <em className="italic text-gold">first.</em>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/55">
              Pick the grooming ritual you want. Then add your doorstep details and we will call to
              confirm the visit.
            </p>
            <Link to="/services" className="btn btn-gold mt-8">
              Choose a Service
            </Link>
          </div>
        </div>
      </section>
    )
  }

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
            to="/services"
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            Change service
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow text-gold">Step 2 of 3 · Doorstep Details</p>
              <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl leading-[1.02] text-white sm:text-5xl lg:text-6xl">
                Where should the <em className="italic text-gold">barber come?</em>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/55">
                Add your contact details and preferred appointment time. No customer account is
                needed.
              </p>
            </div>
            <BookingStepper current={2} />
          </div>
        </div>
      </section>

      <section data-service-id={selectedService.id} className="bg-cream pb-20 pt-14 lg:pt-20">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-14">
          <div>
            <form
              id="doorstep-form"
              onSubmit={handleSubmit}
              noValidate
              className="mt-10 border border-ink/10 bg-white p-6 sm:p-8"
            >
              <div className="flex items-start gap-3 border-b border-ink/10 pb-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/40 bg-gold/10 text-gold-dark">
                  <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="eyebrow text-gold-dark">Doorstep details</p>
                  <h2 className="mt-1 font-display text-2xl text-ink">
                    Name, number and location
                  </h2>
                  <p className="mt-2 max-w-lg text-xs leading-relaxed text-ink/50">
                    We use these details only to confirm and deliver your appointment.
                  </p>
                </div>
              </div>

              {submitError ? <AuthAlert className="mt-6">{submitError}</AuthAlert> : null}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <AuthField
                  label="Your name"
                  icon={UserRound}
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  error={fieldErrors.name}
                />

                <AuthField
                  label="Phone number"
                  icon={Phone}
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Mobile number"
                  value={form.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                  error={fieldErrors.phone}
                />
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-date" className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55">
                    Appointment date
                  </label>
                  <input
                    id="booking-date"
                    name="bookingDate"
                    type="date"
                    min={localDate}
                    value={form.bookingDate}
                    onChange={(event) => updateField('bookingDate', event.target.value)}
                    aria-invalid={Boolean(fieldErrors.bookingDate)}
                    className="mt-2 w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink focus:border-gold"
                  />
                  {fieldErrors.bookingDate ? <p className="mt-2 text-xs text-red-700">{fieldErrors.bookingDate}</p> : null}
                </div>
                <div>
                  <label htmlFor="booking-time" className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55">
                    Appointment time
                  </label>
                  <input
                    id="booking-time"
                    name="bookingTime"
                    type="time"
                    value={form.bookingTime}
                    onChange={(event) => updateField('bookingTime', event.target.value)}
                    aria-invalid={Boolean(fieldErrors.bookingTime)}
                    className="mt-2 w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink focus:border-gold"
                  />
                  {fieldErrors.bookingTime ? <p className="mt-2 text-xs text-red-700">{fieldErrors.bookingTime}</p> : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="order-location"
                  className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55"
                >
                  Full address / location
                </label>
                <textarea
                  id="order-location"
                  name="location"
                  rows={3}
                  autoComplete="street-address"
                  placeholder="House name, street, area and landmark"
                  value={form.location}
                  onChange={(event) => updateField('location', event.target.value)}
                  aria-invalid={Boolean(fieldErrors.location)}
                  aria-describedby={fieldErrors.location ? 'order-location-error' : undefined}
                  className={`mt-2 w-full border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/30 transition-colors ${
                    fieldErrors.location
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-ink/15 focus:border-gold'
                  }`}
                />
                {fieldErrors.location ? (
                  <p id="order-location-error" className="mt-2 text-xs text-red-700">
                    {fieldErrors.location}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="order-notes"
                  className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55"
                >
                  Notes (optional)
                </label>
                <textarea
                  id="order-notes"
                  name="notes"
                  rows={2}
                  placeholder="Preferred time, gate details or anything we should know"
                  value={form.notes}
                  onChange={(event) => updateField('notes', event.target.value)}
                  className="mt-2 w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/30 transition-colors focus:border-gold"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-gold mt-6 w-full px-6 py-4 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Placing order...' : 'Place order'}
                {submitting ? null : (
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>

              <p className="mt-3 text-center text-[10px] leading-relaxed tracking-wide text-ink/40">
                No payment is collected online. Our team will call to confirm the appointment.
              </p>
            </form>

            <div className="mt-6 border border-gold/30 bg-gold/[0.08] p-5">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-ink/60">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Your name, phone number and address are sent securely to the admin team. Only
                signed-in admins can view customer contact details.
              </p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <ServiceSummary
              service={selectedService}
              onChange={handleChange}
              onRemove={handleRemove}
            />

            <div className="mt-5 border border-ink/10 bg-white/60 p-5">
              <p className="eyebrow text-gold-dark">Ready to book?</p>
              <p className="mt-2 text-xs leading-relaxed text-ink/55">
                Our team will assign a barber for your visit.
              </p>
              <button
                type="submit"
                form="doorstep-form"
                disabled={submitting}
                className="btn btn-gold mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Placing order...' : 'Place order'}
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
