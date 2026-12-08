import { ArrowRight, Check, Clock, Pencil, Scissors, Trash2 } from 'lucide-react'
import { serviceImage } from '../../data/serviceMeta.js'
import { formatPrice } from '../../utils/format.js'

export default function ServiceSummary({
  service,
  onChange,
  onRemove,
  onContinue,
  continueLabel = 'Continue to Booking',
}) {
  if (!service) {
    return (
      <div className="border border-ink/10 bg-white">
        <div className="flex items-center gap-3 border-b border-ink/10 px-6 py-5">
          <span className="grid h-10 w-10 place-items-center border border-gold/40 text-gold-dark">
            <Scissors className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <div>
            <p className="eyebrow text-gold-dark">Your selection</p>
            <h2 className="mt-1 font-display text-xl text-ink">Booking summary</h2>
          </div>
        </div>
        <div className="px-6 py-7">
          <p className="text-sm leading-relaxed text-ink/55">
            No service selected yet. Choose a service from the menu to continue.
          </p>
          <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
              Total
            </span>
            <span className="font-display text-2xl text-ink/35">₹0</span>
          </div>
          <button
            type="button"
            disabled
            className="btn mt-5 w-full cursor-not-allowed bg-ink/10 text-ink/30"
          >
            {continueLabel}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="border border-gold/60 bg-white shadow-[0_24px_60px_-40px_rgba(17,17,17,0.5)]">
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center border border-gold/40 bg-gold/10 text-gold-dark">
            <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <div>
            <p className="eyebrow text-gold-dark">Your selection</p>
            <h2 className="mt-1 font-display text-xl text-ink">Booking summary</h2>
          </div>
        </div>
        <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/35">
          1 Service
        </span>
      </div>

      <div className="px-6 py-6">
        <div className="flex items-start gap-4">
          <img
            src={serviceImage(service)}
            alt=""
            className="h-20 w-20 shrink-0 border border-ink/10 object-cover"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-xl leading-tight text-ink">{service.name}</h3>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/55">
              <span className="font-semibold text-ink/75">{formatPrice(service.price)}</span>
              {service.duration ? (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {service.duration} min
                </span>
              ) : null}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={onChange}
                className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/55 transition-colors hover:text-ink"
              >
                <Pencil className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                Change
              </button>
              <span className="text-ink/20" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={onRemove}
                className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45 transition-colors hover:text-red-600"
              >
                <Trash2 className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                Remove
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-end justify-between border-t border-ink/10 pt-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
            Total
          </span>
          <span className="font-display text-3xl text-ink">{formatPrice(service.price)}</span>
        </div>

        {onContinue ? (
          <>
            <button type="button" onClick={onContinue} className="btn btn-gold mt-5 w-full">
              {continueLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <p className="mt-3 text-center text-[10px] tracking-wide text-ink/40">
              Price shown is for the selected service.
            </p>
          </>
        ) : null}
      </div>
    </div>
  )
}
