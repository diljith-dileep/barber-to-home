import { useContext } from 'react'
import { AdminAuthContext } from '../context/AdminAuthContext.js'

export default function useAdminAuth() {
  const context = useContext(AdminAuthContext)

  if (!context) {
    throw new Error('useAdminAuth must be used inside an AdminAuthProvider')
  }

  return context
}
