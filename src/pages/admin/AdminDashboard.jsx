import { useCallback, useEffect, useState } from 'react'
import {
  CalendarDays,
  IndianRupee,
  Loader2,
  RefreshCw,
  Scissors,
} from 'lucide-react'
import AuthAlert from '../../components/auth/AuthAlert.jsx'
import { getAdminBookings } from '../../services/api.js'

function field(row, ...keys) {
  for (const key of keys) {
    const value = row?.[key]
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      return String(value).trim()
    }
  }
  return ''
}

function normalizeBooking(row) {
  return {
    id: field(row, 'Booking ID', 'booking_id', 'id'),
    customer: field(row, 'Customer', 'customer', 'customer_name', 'name') || 'Unnamed customer',
    service: field(row, 'Service', 'service', 'service_name') || 'Service',
    amount: field(row, 'Amount', 'amount', 'price'),
  }
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const loadBookings = useCallback(() => {
    let active = true
    setLoading(true)
    getAdminBookings()
      .then((result) => {
        if (!active) return
        const rows = Array.isArray(result.data) ? result.data : []
        setBookings(rows.map(normalizeBooking))
        setError('')
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Unable to load bookings. Please try again.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => loadBookings(), [loadBookings, reloadKey])

  const servicesCount = new Set(bookings.map((booking) => booking.service)).size
  const totalAmount = bookings.reduce((total, booking) => {
    const amount = Number(booking.amount.replace(/[^\d.]/g, ''))
    return total + (Number.isFinite(amount) ? amount : 0)
  }, 0)
  const cards = [
    { label: 'Total bookings', value: bookings.length, icon: CalendarDays },
    { label: 'Services booked', value: servicesCount, icon: Scissors },
    { label: 'Booking value', value: `₹${totalAmount.toLocaleString('en-IN')}`, icon: IndianRupee },
  ]

  return (
    <div className="container-x py-10 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow text-gold-dark">Your bookings</p>
          <h1 className="mt-3 font-display text-4xl leading-none text-ink sm:text-5xl">
            Booking dashboard
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/55">
            Bookings loaded from your Google Sheet.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setReloadKey((value) => value + 1)}
          disabled={loading}
          className="btn btn-outline-ink px-5 py-3 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          )}
          Refresh
        </button>
      </div>

      {error ? <AuthAlert className="mt-8">{error}</AuthAlert> : null}

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="border border-ink/10 bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                {label}
              </p>
              <Icon className="h-4 w-4 text-gold-dark" aria-hidden="true" />
            </div>
            <p className="mt-5 font-display text-4xl leading-none text-ink">
              {loading ? <span className="inline-block h-8 w-16 animate-pulse bg-ink/10" /> : value}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-10 border border-ink/10 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 px-6 py-5 sm:px-8">
          <div>
            <p className="eyebrow text-gold-dark">Order book</p>
            <h2 className="mt-2 font-display text-2xl text-ink">All bookings</h2>
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
            {loading ? 'Loading bookings' : `${bookings.length} total`}
          </span>
        </div>

        {loading ? (
          <div className="space-y-4 p-6 sm:p-8" aria-label="Loading bookings">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-12 animate-pulse bg-ink/5" />
            ))}
          </div>
        ) : bookings.length === 0 && !error ? (
          <div className="px-6 py-14 text-center sm:px-8">
            <p className="font-display text-2xl text-ink">No bookings yet.</p>
            <p className="mt-2 text-sm text-ink/55">New orders will appear here.</p>
          </div>
        ) : bookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-cream/70">
                <tr className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">
                  <th className="px-6 py-4 sm:px-8">Booking ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Service</th>
                  <th className="px-6 py-4">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {bookings.map((booking, index) => {
                  return (
                    <tr key={booking.id || `${booking.customer}-${index}`} className="text-sm text-ink/70">
                      <td className="px-6 py-5 font-medium text-ink sm:px-8">
                        {booking.id || '—'}
                      </td>
                      <td className="px-6 py-5">{booking.customer}</td>
                      <td className="px-6 py-5">{booking.service}</td>
                      <td className="px-6 py-5">{booking.amount || '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>
    </div>
  )
}
