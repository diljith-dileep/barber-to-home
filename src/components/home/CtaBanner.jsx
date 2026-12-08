import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'

export default function CtaBanner() {
  return (
    <section className="bg-cream pb-24 lg:pb-32">
      <div className="container-x">
        <Reveal className="relative overflow-hidden bg-gold px-6 py-16 text-center sm:px-12 lg:py-20">
          <span
            className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-ink/10"
            aria-hidden="true"
          />
          <span
            className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full border border-ink/10"
            aria-hidden="true"
          />
          <p className="eyebrow relative text-ink/55">Your chair is ready</p>
          <h2 className="relative mt-4 text-balance font-display text-4xl leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
            Sharp looks. <em className="italic">Zero travel.</em>
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">
            Choose a ritual from the live menu and discover grooming that arrives at your door,
            ready to go.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-4">
            <Link to="/services" className="btn btn-ink">
              View the Menu
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <a
              href="#contact"
              className="btn border border-ink/25 text-ink hover:bg-ink hover:text-white"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Service Areas
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
