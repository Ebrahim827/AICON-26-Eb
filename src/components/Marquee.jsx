const ITEMS = ['KEYNOTES', 'WORKSHOPS', 'HACKATHON', 'NETWORKING', 'PANELS', "AICON'26"]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="bg-ink overflow-hidden border-y border-white/10 py-3" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {row.map((item, i) => (
          <span
            key={i}
            className="eyebrow text-sm md:text-base text-bone/90 px-6 flex items-center gap-6 shrink-0"
          >
            {item}
            <span className="w-1.5 h-1.5 bg-signal-yellow rounded-full" />
          </span>
        ))}
      </div>
    </div>
  )
}
