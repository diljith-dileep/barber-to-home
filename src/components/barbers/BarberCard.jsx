import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock3, MapPin } from 'lucide-react'
import { initialsFor, titleCase } from '../../utils/format.js'

export default function BarberCard({ barber }) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = Boolean(barber.imageUrl) && !imageFailed

  return (
    <Link
      to={`/barber/${encodeURIComponent(barber.id)}`}
      className="group block border border-ink/10 bg-white transition-colors hover:border-gold/60"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        {showImage ? (
          <img
            src={barber.imageUrl}
            alt={`${titleCase(barber.name)} profile`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-ink-soft to-ink">
            <span className="font-display text-7xl italic text-gold/80">
              {initialsFor(barber.name)}
            </span>
          </div>
        )}

        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 border border-white/15 bg-ink/70 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/75 backdrop-blur-sm">
          <MapPin className="h-3 w-3 text-gold" aria-hidden="true" />
          {barber.area || 'Kochi'}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display text-2xl leading-none text-ink">
          {titleCase(barber.name)}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/50">
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            {barber.experience} yrs experience
          </span>
          <span className="inline-flex items-center gap-1.5 text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
            {barber.status}
          </span>
        </div>

        <span className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/50 transition-colors group-hover:text-gold-dark">
          View profile
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
