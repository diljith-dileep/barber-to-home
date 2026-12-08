import { ArrowRight, Check, Clock, Scissors } from 'lucide-react'
import { serviceDescription, serviceImage } from '../../data/serviceMeta.js'
import { formatPrice } from '../../utils/format.js'

export default function ServiceCard({ service, selected, onSelect }) {
  return (
    <article
      data-service-id={service.id}
      className={`group relative flex h-full flex-col overflow-hidden border transition-all duration-300 focus-within:border-gold ${
        selected
          ? 'border-gold bg-gold/[0.08] shadow-[0_18px_45px_-30px_rgba(201,164,92,0.65)]'
          : 'border-ink/10 bg-white hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_45px_-30px_rgba(17,17,17,0.35)]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(service)}
        aria-pressed={selected}
        aria-label={selected ? `Deselect ${service.name}` : `Select ${service.name}`}
        className="absolute inset-0 z-10 h-full w-full cursor-pointer"
      />

      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <img
          src={serviceImage(service)}
          alt=""
          className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
            selected ? 'brightness-[0.92]' : ''
          }`}
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 border border-white/20 bg-ink/60 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
          <Clock className="h-3 w-3 text-gold" strokeWidth={1.5} aria-hidden="true" />
          {service.duration ? `${service.duration} min` : 'At your door'}
        </span>
        {selected ? (
          <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-gold text-ink shadow-lg">
            <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </span>
        ) : null}
        <p className="absolute bottom-4 left-5 font-display text-3xl text-white">
          {formatPrice(service.price)}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight text-ink">{service.name}</h3>
          <Scissors
            className={`mt-1 h-4 w-4 shrink-0 ${
              selected ? 'text-gold-dark' : 'text-ink/20 group-hover:text-gold-dark'
            }`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/55">
          {serviceDescription(service)}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/40">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            {service.duration ? `${service.duration} min` : 'Doorstep'}
          </span>
          <span
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors ${
              selected
                ? 'bg-gold text-ink'
                : 'border border-ink/20 text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-white'
            }`}
          >
            {selected ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                Selected
              </>
            ) : (
              <>
                Select Service
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </>
            )}
          </span>
        </div>
      </div>
    </article>
  )
}
