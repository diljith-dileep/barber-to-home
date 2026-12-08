const CUSTOMER_KEY = 'barber-at-home:customer-session'
const ADMIN_KEY = 'barber-at-home:admin-session'

export const CUSTOMER_SESSION_ENDED = 'barber-at-home:customer-session-ended'
export const ADMIN_SESSION_ENDED = 'barber-at-home:admin-session-ended'

function safeGet(storage, key) {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

function safeSet(storage, key, value) {
  try {
    storage.setItem(key, value)
  } catch {
    return false
  }
  return true
}

function safeRemove(storage, key) {
  try {
    storage.removeItem(key)
  } catch {
    return
  }
}

function parseSession(raw) {
  if (!raw) return null

  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed.token !== 'string' || !parsed.token) return null

    const expiresAt = Date.parse(parsed.expiresAt)
    if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return null

    return { token: parsed.token, expiresAt: new Date(expiresAt).toISOString() }
  } catch {
    return null
  }
}

export function getStoredSession(type = 'customer') {
  if (typeof window === 'undefined') return null

  if (type === 'admin') {
    const raw = safeGet(window.sessionStorage, ADMIN_KEY)
    const session = parseSession(raw)
    if (!session && raw) safeRemove(window.sessionStorage, ADMIN_KEY)
    return session
  }

  const rememberedRaw = safeGet(window.localStorage, CUSTOMER_KEY)
  const remembered = parseSession(rememberedRaw)
  if (remembered) return remembered
  if (rememberedRaw) safeRemove(window.localStorage, CUSTOMER_KEY)

  const sessionRaw = safeGet(window.sessionStorage, CUSTOMER_KEY)
  const session = parseSession(sessionRaw)
  if (session) return session
  if (sessionRaw) safeRemove(window.sessionStorage, CUSTOMER_KEY)

  return null
}

export function getToken(type = 'customer') {
  return getStoredSession(type)?.token ?? null
}

export function saveSession(type, token, expiresAt, remember = false) {
  if (typeof window === 'undefined') return

  const serialized = JSON.stringify({ token, expiresAt })

  if (type === 'admin') {
    safeRemove(window.localStorage, ADMIN_KEY)
    safeSet(window.sessionStorage, ADMIN_KEY, serialized)
    return
  }

  safeRemove(window.localStorage, CUSTOMER_KEY)
  safeRemove(window.sessionStorage, CUSTOMER_KEY)

  if (remember) {
    safeSet(window.localStorage, CUSTOMER_KEY, serialized)
  } else {
    safeSet(window.sessionStorage, CUSTOMER_KEY, serialized)
  }
}

export function clearSession(type = 'customer') {
  if (typeof window === 'undefined') return

  if (type === 'admin') {
    safeRemove(window.sessionStorage, ADMIN_KEY)
    safeRemove(window.localStorage, ADMIN_KEY)
    return
  }

  safeRemove(window.localStorage, CUSTOMER_KEY)
  safeRemove(window.sessionStorage, CUSTOMER_KEY)
}
