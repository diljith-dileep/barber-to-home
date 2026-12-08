import { Loader2 } from 'lucide-react'
import Logo from '../ui/Logo.jsx'

export default function AuthLoading({
  label = 'Checking your session...',
  brandTo = '/login',
}) {
  return (
    <div className="grid min-h-screen place-items-center bg-ink px-6">
      <div className="text-center">
        <div className="mx-auto w-fit">
          <Logo to={brandTo} />
        </div>
        <div className="mt-8 flex items-center justify-center gap-3 text-white/60">
          <Loader2 className="h-5 w-5 animate-spin text-gold" aria-hidden="true" />
          <p className="text-sm">{label}</p>
        </div>
      </div>
    </div>
  )
}
