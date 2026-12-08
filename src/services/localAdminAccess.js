const ACCESS_KEY = 'barber-at-home:dashboard-access'

export function hasLocalAdminAccess() {
  return typeof window !== 'undefined' && window.sessionStorage.getItem(ACCESS_KEY) === 'granted'
}

export function grantLocalAdminAccess() {
  if (typeof window !== 'undefined') window.sessionStorage.setItem(ACCESS_KEY, 'granted')
}

export function clearLocalAdminAccess() {
  if (typeof window !== 'undefined') window.sessionStorage.removeItem(ACCESS_KEY)
}
