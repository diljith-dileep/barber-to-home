import { Check } from 'lucide-react'
import { passwordChecks } from '../../utils/validation.js'

export default function PasswordStrength({ password }) {
  const checks = passwordChecks(password)
  const rules = [
    { key: 'length', label: '8-128 characters', met: checks.length },
    { key: 'upper', label: 'One uppercase letter', met: checks.upper },
    { key: 'lower', label: 'One lowercase letter', met: checks.lower },
    { key: 'number', label: 'One number', met: checks.number },
  ]
  const metCount = rules.filter((rule) => rule.met).length

  if (!password) return null

  return (
    <div className="mt-3" aria-live="polite">
      <div className="flex gap-1.5" aria-hidden="true">
        {rules.map((rule) => (
          <span
            key={rule.key}
            className={`h-1 flex-1 transition-colors duration-300 ${
              rule.met ? 'bg-gold' : 'bg-ink/10'
            }`}
          />
        ))}
      </div>

      <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-ink/40">
        Password strength: {metCount}/4
      </p>

      <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
        {rules.map((rule) => (
          <li
            key={rule.key}
            className={`flex items-center gap-2 text-[11px] ${
              rule.met ? 'text-emerald-700' : 'text-ink/45'
            }`}
          >
            <span
              className={`grid h-3.5 w-3.5 place-items-center border ${
                rule.met
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-ink/20'
              }`}
            >
              {rule.met ? (
                <Check className="h-2.5 w-2.5" aria-hidden="true" />
              ) : null}
            </span>
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
