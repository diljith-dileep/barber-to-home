export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
}) {
  const light = tone === 'light'

  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow ${light ? 'text-gold' : 'text-gold-dark'}`}>{eyebrow}</p>
      <h2
        className={`mt-4 font-display text-4xl leading-[1.04] tracking-tight sm:text-5xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-relaxed ${
            light ? 'text-white/60' : 'text-ink/60'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
