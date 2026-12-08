import { useContext } from 'react'
import { BookingContext } from '../context/BookingContext.js'

export default function useBooking() {
  const context = useContext(BookingContext)

  if (!context) {
    throw new Error('useBooking must be used inside a BookingProvider')
  }

  return context
}
