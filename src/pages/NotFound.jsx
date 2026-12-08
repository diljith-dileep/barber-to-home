import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-5 pb-20 pt-32 text-center">
      <div
        className="gold-glow absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
      <div className="relative max-w-xl">
        <p className="eyebrow text-gold">404 — Page not found</p>
        <h1 className="mt-5 text-balance font-display text-5xl leading-none text-white sm:text-6xl">
          This page stepped out for a <em className="italic text-gold">trim.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-white/55 sm:text-base">
          The page you are looking for is not here. Let us take you back to the grooming menu.
        </p>
        <Link to="/home" className="btn btn-gold mt-9">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  )
}
