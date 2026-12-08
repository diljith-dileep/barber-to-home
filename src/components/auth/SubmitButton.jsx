import { ArrowRight, Loader2 } from 'lucide-react'

export default function SubmitButton({
  children,
  loading = false,
  loadingLabel = 'Please wait',
  className = '',
  type = 'submit',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={loading}
      aria-busy={loading}
      className={`btn btn-gold w-full px-6 py-4 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          {loadingLabel}
        </>
      ) : (
        <>
          {children}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </>
      )}
    </button>
  )
}
