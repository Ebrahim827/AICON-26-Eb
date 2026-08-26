import Reveal from './Reveal'
import { EVENTS } from '../data/siteData'

export default function Events() {
  return (
    <section id="events" className="bg-bone">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-14">
          <div>
            <Reveal>
              <p className="eyebrow text-deep-red text-xs mb-4">02 — Events</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display font-semibold text-3xl md:text-5xl text-ink">
                Six formats. One weekend.
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EVENTS.map((e, i) => (
            <Reveal key={e.title} delay={i * 70}>
              <div className="group relative bg-ink p-8 h-full overflow-hidden card-hover">
                <div
                  className="absolute top-0 right-0 w-24 h-24 opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{
                    background: '#FCDC58',
                    clipPath: 'polygon(100% 0, 100% 100%, 0 0)',
                  }}
                />
                <span className="eyebrow text-signal-yellow text-[11px]">{e.tag}</span>
                <h3 className="font-display font-semibold text-xl text-bone mt-4">{e.title}</h3>
                <p className="mt-3 text-sm text-bone/65 leading-relaxed relative z-10">{e.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
