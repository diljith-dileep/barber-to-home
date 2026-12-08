import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarCheck, Home, Scissors } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const STEPS = [
  {
    number: '01',
    title: 'Choose your ritual',
    description:
      'Browse the live grooming menu and pick the service that fits your look and occasion.',
    Icon: Scissors,
  },
  {
    number: '02',
    title: 'Book your barber',
    description:
      'Select a verified barber, a date and a time that suits you — all in a few simple steps.',
    Icon: CalendarCheck,
  },
  {
    number: '03',
    title: 'Relax at home',
    description:
      'We arrive with sanitised, professional tools and leave you looking sharp. No traffic, no waiting.',
    Icon: Home,
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-24 lg:py-32"
    >
      <div
        className="gold-glow absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <SectionHeading
          align="center"
          tone="light"
          eyebrow="The Ritual"
          title={
            <>
              Three steps to a <em className="italic text-gold">sharper</em> you.
            </>
          }
          description="A calm, considered booking experience from the first click to the final mirror check."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {STEPS.map(({ number, title, description, Icon }, index) => (
            <Reveal key={number} delay={index * 120}>
              <article className="group relative h-full border border-white/10 bg-white/[0.035] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-white/[0.06] lg:p-9">
                <span className="absolute right-7 top-5 font-display text-5xl italic text-white/10 transition-colors duration-500 group-hover:text-gold/25">
                  {number}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-8 font-display text-2xl text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-14 text-center">
          <Link to="/services" className="btn btn-outline-light">
            Explore the Menu
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
