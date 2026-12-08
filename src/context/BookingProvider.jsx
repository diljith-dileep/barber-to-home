import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  BookingContext,
  loadStoredService,
  normalizeServiceSelection,
  saveStoredService,
} from './BookingContext.js'

export default function BookingProvider({ children }) {
  const [selectedService, setSelectedService] = useState(loadStoredService)

  const selectService = useCallback((service) => {
    const normalized = normalizeServiceSelection(service)
    if (normalized) setSelectedService(normalized)
  }, [])

  const clearService = useCallback(() => {
    setSelectedService(null)
  }, [])

  useEffect(() => {
    saveStoredService(selectedService)
  }, [selectedService])

  const value = useMemo(
    () => ({ selectedService, selectService, clearService }),
    [selectedService, selectService, clearService],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}
