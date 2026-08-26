import Reveal from './Reveal'
import { SPEAKERS } from '../data/siteData'

export default function Speakers() {
  return (
    <section id="speakers" className="bg-bone">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <Reveal>
          <p className="eyebrow text-deep-red text-xs mb-4">04 — Speakers</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-ink mb-14">
            People worth listening to.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {SPEAKERS.map((s, i) => (
            <Reveal key={s.name} delay={i * 60}>
              <div className="group text-center card-hover">
                <div className="relative w-full aspect-square bg-aicon-blue flex items-center justify-center overflow-hidden">
                  {s.image ? (
                    <img src={s.image} alt={s.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="font-display font-semibold text-3xl text-bone/90">
                      {s.initials}
                    </span>
                  )}
                </div>
                <p className="mt-4 font-display font-medium text-ink">{s.name}</p>
                <p className="text-xs text-ink/55 mt-1">{s.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}