import { BadgeIndianRupee, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import { IMAGES } from '../../data/siteContent.js'

const PROMISES = [
  {
    title: 'Verified barbers',
    description: 'Experienced professionals, vetted for skill and conduct.',
    Icon: ShieldCheck,
  },
  {
    title: 'Sanitised kits',
    description: 'Fresh linens and sterilised tools for every appointment.',
    Icon: Sparkles,
  },
  {
    title: 'Clear pricing',
    description: 'Know the price before you book. No surprises.',
    Icon: BadgeIndianRupee,
  },
  {
    title: 'Across the city',
    description: 'Kochi, Ernakulam and Aluva — right to your door.',
    Icon: MapPin,
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-24 bg-cream py-24 lg:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <div className="grid grid-cols-5 gap-4 sm:gap-5">
            <div className="col-span-3 overflow-hidden rounded-t-[9rem] border border-ink/10">
              <img
                src={IMAGES.studio}
                alt="The warm, detailed interior of a premium barber studio"
                className="h-[380px] w-full object-cover sm:h-[480px]"
                loading="lazy"
              />
            </div>
            <div className="col-span-2 flex flex-col gap-4 sm:gap-5">
              <div className="overflow-hidden border border-ink/10">
                <img
                  src={IMAGES.detail}
                  alt="Close-up of a barber finishing a client's haircut"
                  className="h-[220px] w-full object-cover sm:h-[280px]"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center border border-gold/40 bg-gold/10 p-5 text-center">
                <p className="font-display text-4xl italic text-gold-dark">B</p>
                <p className="mt-2 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.26em] text-ink/50">
                  Doorstep
                  <br />
                  only
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <p className="eyebrow text-gold-dark">The Barber At Home Standard</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.04] tracking-tight text-ink sm:text-5xl">
            Grooming that comes to you — <em className="italic text-gold-dark">properly.</em>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/60">
            We built Barber At Home for gentlemen who value their time and their look equally. The
            craft of a traditional barbershop, delivered with modern care and discretion.
          </p>

          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {PROMISES.map(({ title, description, Icon }) => (
              <div key={title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/40 text-gold-dark">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/55">{description}</p>
                </div>
              </div>
            ))}
          </div>

          <blockquote className="mt-10 border-l-2 border-gold pl-5">
            <p className="font-display text-xl italic leading-relaxed text-ink/75">
              &ldquo;Grooming should come to you, not the other way around.&rdquo;
            </p>
            <footer className="mt-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-ink/40">
              The Barber At Home philosophy
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}
