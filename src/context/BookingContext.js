import { createContext } from 'react'

export const STORAGE_KEY = 'barber-at-home:selected-service'

export const BookingContext = createContext(null)

export function normalizeServiceSelection(value) {
  if (!value || typeof value !== 'object') return null

  const id = value.id ?? value.service_id
  if (!id) return null

  return {
    id: String(id),
    name: String(value.name ?? value.service_name ?? 'Service'),
    description: String(value.description ?? ''),
    price: Number(value.price) || 0,
    duration: Number(value.duration) || null,
    imageUrl: typeof value.imageUrl === 'string' ? value.imageUrl : '',
  }
}

export function loadStoredService() {
  if (typeof window === 'undefined') return null

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return normalizeServiceSelection(JSON.parse(raw))
  } catch {
    return null
  }
}

export function saveStoredService(service) {
  if (typeof window === 'undefined') return

  try {
    if (service) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(service))
    } else {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    return
  }
}
