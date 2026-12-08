import { Check } from 'lucide-react'

const STEPS = ['Service', 'Details', 'Confirm']

export default function BookingStepper({ current = 1 }) {
  return (
    <ol aria-label="Booking progress" className="flex flex-wrap items-center gap-3 sm:gap-5">
      {STEPS.map((label, index) => {
        const step = index + 1
        const complete = step < current
        const active = step === current

        return (
          <li key={label} className="flex items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-2.5">
              <span
                aria-current={active ? 'step' : undefined}
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[11px] font-semibold transition-colors ${
                  complete
                    ? 'border-gold bg-gold text-ink'
                    : active
                      ? 'border-gold text-gold'
                      : 'border-white/20 text-white/35'
                }`}
              >
                {complete ? (
                  <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  step
                )}
              </span>
              <span
                className={`text-[9px] font-semibold uppercase tracking-[0.2em] sm:text-[10px] ${
                  active ? 'text-white' : complete ? 'text-gold' : 'text-white/35'
                }`}
              >
                {label}
              </span>
            </div>
            {step < STEPS.length ? (
              <span
                aria-hidden="true"
                className={`h-px w-6 sm:w-10 ${complete ? 'bg-gold/60' : 'bg-white/15'}`}
              />
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}
