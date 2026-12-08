import {
  ADMIN_SESSION_ENDED,
  CUSTOMER_SESSION_ENDED,
  clearSession,
  getToken,
} from './session.js'

const API_URL = (import.meta.env.VITE_API_URL || '').trim()
const SESSION_ERROR_CODES = new Set([
  'SESSION_INVALID',
  'SESSION_EXPIRED',
  'SESSION_REVOKED',
  'ADMIN_SESSION_INVALID',
  'ADMIN_SESSION_EXPIRED',
])

export class ApiError extends Error {
  constructor(message, { status = 0, code = '', details = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

function ensureConfigured() {
  if (!API_URL) {
    throw new ApiError(
      'The booking service is not configured. Add VITE_API_URL to your .env file and restart the dev server.',
    )
  }
}

function endSession(type) {
  clearSession(type)

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new Event(type === 'admin' ? ADMIN_SESSION_ENDED : CUSTOMER_SESSION_ENDED),
    )
  }
}

function improveMessage(message, code) {
  const text = String(message || '').trim()

  if (text.startsWith('Invalid action:')) {
    return 'The authentication service is not deployed yet. Deploy the updated Apps Script backend, then try again.'
  }

  if (text) return text

  if (code === 'TOO_MANY_ATTEMPTS') {
    return 'Too many attempts. Please wait 15 minutes and try again.'
  }

  return 'The request could not be completed. Please try again.'
}

async function request(
  action,
  { method = 'GET', body = null, auth = null, timeout = 30000 } = {},
) {
  ensureConfigured()

  const url = new URL(API_URL)
  url.searchParams.set('action', action)

  let payloadBody = body && typeof body === 'object' ? { ...body } : {}

  if (auth) {
    const token = getToken(auth)

    if (!token) {
      endSession(auth)
      throw new ApiError('Your session has ended. Please sign in again.', {
        code: auth === 'admin' ? 'ADMIN_SESSION_INVALID' : 'SESSION_INVALID',
      })
    }

    if (method === 'GET') {
      url.searchParams.set('token', token)
    } else {
      payloadBody = { ...payloadBody, token }
    }
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  const options = {
    method,
    headers: { Accept: 'application/json' },
    signal: controller.signal,
  }

  if (method === 'POST') {
    options.headers['Content-Type'] = 'text/plain;charset=utf-8'
    options.body = JSON.stringify({ action, ...payloadBody })
  }

  let response
  try {
    response = await fetch(url.toString(), options)
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new ApiError('The service took too long to respond. Please try again.')
    }
    throw new ApiError(
      'We could not reach the service. Check your internet connection and try again.',
    )
  } finally {
    clearTimeout(timer)
  }

  if (!response.ok) {
    throw new ApiError(
      `The service responded with an error (${response.status}). Please try again.`,
      { status: response.status },
    )
  }

  const raw = await response.text()
  if (!raw) {
    throw new ApiError('The service returned an empty response. Please try again.')
  }

  let payload
  try {
    payload = JSON.parse(raw)
  } catch {
    throw new ApiError('The service returned an unexpected response. Please try again.')
  }

  if (payload.success === false) {
    const code = payload.code || ''

    if (auth && SESSION_ERROR_CODES.has(code)) {
      endSession(auth)
    }

    throw new ApiError(improveMessage(payload.message || payload.error, code), {
      status: response.status,
      code,
      details: payload,
    })
  }

  return payload
}

function resolveDuration(raw = {}) {
  const explicit = Number(raw.duration)
  if (Number.isFinite(explicit) && explicit > 0) return explicit

  const fallback = raw.image_url ?? raw.imageUrl ?? raw['image url']
  const numeric = Number(fallback)
  const hasNumericFallback =
    fallback !== '' &&
    fallback !== null &&
    fallback !== undefined &&
    Number.isFinite(numeric) &&
    numeric > 0

  return hasNumericFallback ? numeric : null
}

export function toService(raw = {}) {
  const rawImage = raw.image_url ?? raw.imageUrl ?? raw['image url']
  const imageUrl =
    typeof rawImage === 'string' && !/^\s*\d+(\.\d+)?\s*$/.test(rawImage)
      ? rawImage.trim()
      : ''

  return {
    id: String(raw.service_id ?? raw['service id'] ?? raw.id ?? ''),
    name: raw.service_name ?? raw['service name'] ?? raw['sevice name'] ?? raw.name ?? 'Service',
    description: raw.description ?? '',
    price: Number(raw.price) || 0,
    duration: resolveDuration(raw),
    imageUrl,
    status: raw.status ?? 'Active',
  }
}

export function toBarber(raw = {}) {
  return {
    id: String(raw.barber_id ?? raw.id ?? ''),
    name: String(raw.name ?? 'Barber'),
    experience: Number(raw.experience) || 0,
    area: raw.area ?? '',
    imageUrl: typeof raw.image_url === 'string' ? raw.image_url : '',
    status: raw.status ?? 'Active',
  }
}

export function getServices() {
  return request('services')
}

export function getBarbers() {
  return request('barbers')
}

export function ping() {
  return request('ping')
}

export function loginCustomer({ email, password, remember = false }) {
  return request('login', {
    method: 'POST',
    body: { email, password, remember: Boolean(remember) },
  })
}

export function registerCustomer({ name, email, phone, password, confirmPassword }) {
  return request('register', {
    method: 'POST',
    body: { name, email, phone, password, confirmPassword },
  })
}

export function logoutCustomer() {
  return request('logout', { method: 'POST', auth: 'customer' })
}

export function verifyCustomerSession() {
  return request('verifySession', { method: 'POST', auth: 'customer' })
}

export function requestPasswordReset({ email }) {
  return request('forgotPassword', {
    method: 'POST',
    body: { email },
  })
}

export function resetCustomerPassword({ token, password, confirmPassword }) {
  return request('resetPassword', {
    method: 'POST',
    body: { token, password, confirmPassword },
  })
}

export function getMyBookings() {
  return request('myBookings', { method: 'POST', auth: 'customer' })
}

export function loginAdmin({ adminId, password }) {
  return request('adminlogin', {
    method: 'POST',
    body: { adminId, password },
  })
}

export function logoutAdmin() {
  return request('adminlogout', { method: 'POST', auth: 'admin' })
}

export function verifyAdminSession() {
  return request('adminverifysession', { method: 'POST', auth: 'admin' })
}

export function getAdminDashboard() {
  return request('admindashboard', { method: 'POST', auth: 'admin' })
}

export function getAdminBookings() {
  return request('bookings')
}

export function createBooking({
  name,
  phone,
  location,
  serviceId,
  serviceName,
  amount,
  bookingDate,
  bookingTime,
  paymentMethod = 'Cash',
  notes,
}) {
  const [hours, minutes] = String(bookingTime || '').split(':').map(Number)
  const bookingTime12h = Number.isFinite(hours)
    ? `${String(hours % 12 || 12).padStart(2, '0')}:${String(minutes || 0).padStart(2, '0')} ${hours >= 12 ? 'PM' : 'AM'}`
    : bookingTime

  return request('createBooking', {
    method: 'POST',
    body: {
      customer: name,
      service: serviceName,
      amount,
      phone,
      address: location,
      service_id: serviceId,
      booking_date: bookingDate,
      booking_time: bookingTime12h,
      payment_method: paymentMethod,
      notes,
    },
  })
}
