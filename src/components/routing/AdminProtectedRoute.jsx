import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { hasLocalAdminAccess } from '../../services/localAdminAccess.js'

export default function AdminProtectedRoute() {
  const location = useLocation()

  if (!hasLocalAdminAccess()) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
