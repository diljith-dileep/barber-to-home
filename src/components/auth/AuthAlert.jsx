import { CircleAlert, CircleCheck, Info } from 'lucide-react'

const TONES = {
  error: {
    icon: CircleAlert,
    className: 'border-red-200 bg-red-50 text-red-800',
  },
  success: {
    icon: CircleCheck,
    className: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
  info: {
    icon: Info,
    className: 'border-gold/40 bg-gold/10 text-ink/75',
  },
}

export default function AuthAlert({ tone = 'error', children, className = '' }) {
  const config = TONES[tone] || TONES.error
  const Icon = config.icon

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 border px-4 py-3 text-xs leading-relaxed ${config.className} ${className}`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  )
}
