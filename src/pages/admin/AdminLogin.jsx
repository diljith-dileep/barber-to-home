import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LockKeyhole } from 'lucide-react'
import AuthAlert from '../../components/auth/AuthAlert.jsx'
import AuthField from '../../components/auth/AuthField.jsx'
import AuthShell from '../../components/auth/AuthShell.jsx'
import SubmitButton from '../../components/auth/SubmitButton.jsx'
import { grantLocalAdminAccess, hasLocalAdminAccess } from '../../services/localAdminAccess.js'

export default function AdminLogin() {
  const navigate = useNavigate()
  const location = useLocation()

  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (hasLocalAdminAccess()) navigate('/admin/dashboard', { replace: true })
  }, [navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const nextErrors = { password: password ? '' : 'Enter the admin password.' }
    setFieldErrors(nextErrors)

    if (nextErrors.password) return

    setLoading(true)
    const configuredPassword = import.meta.env.VITE_ADMIN_PASSWORD || ''
    if (!configuredPassword) {
      setError('Admin password is not configured. Add VITE_ADMIN_PASSWORD to .env.local and restart Vite.')
      setLoading(false)
      return
    }

    if (password !== configuredPassword) {
      setError('Incorrect password. Please try again.')
      setPassword('')
      setLoading(false)
      return
    }

    grantLocalAdminAccess()
    navigate(location.state?.from?.pathname || '/admin/dashboard', { replace: true })
    setLoading(false)
  }

  return (
    <AuthShell
      eyebrow="Administration"
      brandTo="/admin/login"
      title="ADMIN ACCESS"
      subtitle="Enter the administrator password to open the booking dashboard."
      footer={
        <>
          Looking for a haircut?{' '}
          <Link
            to="/home"
            className="font-semibold text-gold transition-colors hover:text-white lg:text-gold-dark lg:hover:text-ink"
          >
            Return to the website
          </Link>
        </>
      }
    >
      {error ? (
        <AuthAlert className="mb-5">{error}</AuthAlert>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-4">
          <AuthField
            label="Password"
            icon={LockKeyhole}
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter the admin password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setFieldErrors((current) => ({ ...current, password: '' }))
            }}
            error={fieldErrors.password}
          />
        </div>

        <SubmitButton
          className="mt-6"
          loading={loading}
          loadingLabel="Checking access"
        >
          Enter Dashboard
        </SubmitButton>
      </form>

      <p className="mt-6 border-t border-ink/10 pt-6 text-center text-[11px] leading-relaxed text-ink/45">
        Customers do not need an account. Orders are placed directly from the website.
      </p>
    </AuthShell>
  )
}
