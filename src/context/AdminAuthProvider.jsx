import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  loginAdmin,
  logoutAdmin,
  verifyAdminSession,
} from '../services/api.js'
import {
  ADMIN_SESSION_ENDED,
  clearSession,
  getStoredSession,
  saveSession,
} from '../services/session.js'
import { AdminAuthContext } from './AdminAuthContext.js'

export default function AdminAuthProvider({ children }) {
  const [initialSession] = useState(() => getStoredSession('admin'))
  const [status, setStatus] = useState(initialSession ? 'checking' : 'guest')
  const [admin, setAdmin] = useState(null)
  const [token, setToken] = useState(initialSession?.token ?? null)
  const [expiresAt, setExpiresAt] = useState(initialSession?.expiresAt ?? null)

  const endSession = useCallback(() => {
    clearSession('admin')
    setAdmin(null)
    setToken(null)
    setExpiresAt(null)
    setStatus('guest')
  }, [])

  useEffect(() => {
    if (!initialSession?.token) return undefined

    let active = true

    verifyAdminSession()
      .then((result) => {
        if (!active) return
        setAdmin(result.admin)
        setToken(initialSession.token)
        setExpiresAt(result.expiresAt || initialSession.expiresAt)
        setStatus('authenticated')
      })
      .catch(() => {
        if (!active) return
        endSession()
      })

    return () => {
      active = false
    }
  }, [initialSession, endSession])

  useEffect(() => {
    const handleEnded = () => endSession()
    window.addEventListener(ADMIN_SESSION_ENDED, handleEnded)
    return () => window.removeEventListener(ADMIN_SESSION_ENDED, handleEnded)
  }, [endSession])

  useEffect(() => {
    if (status !== 'authenticated' || !expiresAt) return undefined

    const remaining = Date.parse(expiresAt) - Date.now()
    const delay = Number.isFinite(remaining)
      ? Math.min(Math.max(remaining, 0), 2147483000)
      : 0

    const timer = setTimeout(endSession, delay)
    return () => clearTimeout(timer)
  }, [status, expiresAt, endSession])

  const login = useCallback(async ({ adminId, password }) => {
    const result = await loginAdmin({ adminId, password })

    saveSession('admin', result.token, result.expiresAt, false)
    setAdmin(result.admin)
    setToken(result.token)
    setExpiresAt(result.expiresAt)
    setStatus('authenticated')

    return result.admin
  }, [])

  const logout = useCallback(async () => {
    try {
      if (token) await logoutAdmin()
    } catch {
      clearSession('admin')
    }

    endSession()
  }, [token, endSession])

  const value = useMemo(
    () => ({
      status,
      admin,
      token,
      expiresAt,
      isAuthenticated: status === 'authenticated',
      login,
      logout,
    }),
    [status, admin, token, expiresAt, login, logout],
  )

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}
