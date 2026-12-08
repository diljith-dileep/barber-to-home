import { Link } from 'react-router-dom'

export default function Logo({ className = '', onClick, to = '/home', tone = 'light' }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      aria-label="Barber At Home – home"
      className={`group flex items-center gap-3 ${className}`}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/60 bg-gold/10 font-display text-2xl italic text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
        B
      </span>
      <span className="leading-none">
        <span className="block text-[9px] font-semibold uppercase tracking-[0.42em] text-gold">
          Barber
        </span>
        <span
          className={`mt-1 block font-display text-xl tracking-wide ${
            tone === 'dark' ? 'text-ink' : 'text-white'
          }`}
        >
          At Home
        </span>
      </span>
    </Link>
  )
}
