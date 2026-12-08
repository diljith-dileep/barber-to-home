import { Navigate, Outlet } from 'react-router-dom'
import AuthLoading from '../../components/auth/AuthLoading.jsx'
import useAdminAuth from '../../hooks/useAdminAuth.js'

export default function AdminGuestRoute() {
  const { status } = useAdminAuth()

  if (status === 'checking') {
    return <AuthLoading label="Checking admin session..." brandTo="/admin/login" />
  }

  if (status === 'authenticated') {
    return <Navigate to="/admin/dashboard" replace />
  }

  return <Outlet />
}
