import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Scissors, ShieldCheck, Star } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import { IMAGES, SERVICE_AREAS } from '../../data/siteContent.js'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ink pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44"
    >
      <div className="gold-glow absolute -left-40 top-10 h-[520px] w-[520px]" aria-hidden="true" />
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <Reveal>
              <p className="eyebrow flex flex-wrap items-center gap-3 text-gold">
                <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
                Doorstep grooming · {SERVICE_AREAS.join(' · ')}
              </p>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-7 text-balance font-display text-[clamp(2.7rem,9vw,5rem)] leading-[0.94] tracking-tight text-white">
                The barber&apos;s chair,
                <br />
                brought <em className="italic text-gold">home.</em>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
                Precision haircuts, beard sculpting and grooming rituals performed by verified
                master barbers — in the comfort of your own space.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/services" className="btn btn-gold">
                  Explore the Menu
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <a href="#how-it-works" className="btn btn-outline-light">
                  How It Works
                </a>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
                <span className="flex items-center gap-2 text-xs text-white/50">
                  <span className="flex items-center gap-0.5 text-gold" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-3.5 w-3.5 fill-gold" strokeWidth={0} />
                    ))}
                  </span>
                  A five-star standard
                </span>
                <span className="flex items-center gap-2 text-xs text-white/50">
                  <ShieldCheck
                    className="h-4 w-4 text-gold/80"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  Verified professionals
                </span>
                <span className="flex items-center gap-2 text-xs text-white/50">
                  <Clock className="h-4 w-4 text-gold/80" strokeWidth={1.5} aria-hidden="true" />
                  Seven days a week
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="absolute -inset-5 rounded-t-[15rem] border border-gold/20"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-1 rounded-t-[15rem] bg-gradient-to-b from-gold/25 via-transparent to-transparent"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-t-[15rem] border border-white/10 bg-ink-soft">
              <img
                src={IMAGES.hero}
                alt="A barber shaping a client's haircut with precision scissors"
                className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[600px]"
                loading="eager"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <Link
                  to="/services"
                  className="group flex items-center justify-between gap-4 border border-white/15 bg-ink/70 px-5 py-4 backdrop-blur-md transition-colors hover:border-gold/50"
                >
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-gold">
                      The experience
                    </p>
                    <p className="mt-1.5 font-display text-lg text-white">
                      Salon craft, at your door
                    </p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                    <Scissors className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="absolute -right-3 top-16 hidden border border-gold/30 bg-ink px-5 py-4 text-center sm:block">
              <p className="font-display text-2xl italic text-gold">B</p>
              <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.3em] text-white/45">
                Est. Kochi
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
