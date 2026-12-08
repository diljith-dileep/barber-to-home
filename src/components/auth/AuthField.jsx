import { useId, useState } from 'react'
import { CircleAlert, Eye, EyeOff } from 'lucide-react'

export default function AuthField({
  label,
  id,
  type = 'text',
  icon: Icon,
  error = '',
  hint = '',
  className = '',
  ...inputProps
}) {
  const generatedId = useId()
  const fieldId = id || generatedId
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const resolvedType = isPassword && showPassword ? 'text' : type
  const describedBy = error
    ? `${fieldId}-error`
    : hint
      ? `${fieldId}-hint`
      : undefined

  return (
    <div className={className}>
      <label
        htmlFor={fieldId}
        className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55"
      >
        {label}
      </label>

      <div className="relative mt-2">
        {Icon ? (
          <Icon
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
            aria-hidden="true"
          />
        ) : null}

        <input
          id={fieldId}
          type={resolvedType}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`h-12 w-full border bg-white text-sm text-ink placeholder:text-ink/30 transition-colors disabled:bg-ink/5 disabled:text-ink/40 ${
            Icon ? 'pl-11' : 'pl-4'
          } ${isPassword ? 'pr-12' : 'pr-4'} ${
            error
              ? 'border-red-400 focus:border-red-500'
              : 'border-ink/15 focus:border-gold'
          }`}
          {...inputProps}
        />

        {isPassword ? (
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center text-ink/40 transition-colors hover:text-ink"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>

      {error ? (
        <p
          id={`${fieldId}-error`}
          className="mt-2 flex items-start gap-1.5 text-xs text-red-700"
        >
          <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="mt-2 text-xs text-ink/45">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
