import { MARQUEE_WORDS } from '../../data/siteContent.js'

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/10 bg-ink py-5">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((group) => (
          <div key={group} className="flex items-center" aria-hidden={group === 1}>
            {MARQUEE_WORDS.map((word) => (
              <span
                key={`${group}-${word}`}
                className="flex items-center gap-8 whitespace-nowrap px-8 font-display text-xl italic text-white/40"
              >
                {word}
                <span className="text-sm not-italic text-gold" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
