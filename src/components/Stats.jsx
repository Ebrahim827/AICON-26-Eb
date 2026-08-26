import Reveal from './Reveal'
import { STATS } from '../data/siteData'

export default function Stats() {
  return (
    <section className="bg-aicon-blue">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <div className="text-center md:text-left">
              <p className="font-display font-semibold text-3xl md:text-4xl text-signal-yellow">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-bone/80">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
