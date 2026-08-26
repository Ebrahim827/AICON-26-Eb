import Reveal from './Reveal'
import { PILLARS } from '../data/siteData'

export default function About() {
  return (
    <section id="about" className="bg-bone">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <Reveal>
          <p className="eyebrow text-deep-red text-xs mb-4">01 — About</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-ink max-w-2xl leading-tight">
            A conference built by builders, for builders.
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-6 max-w-2xl text-ink/70 text-base md:text-lg leading-relaxed">
            AICON started as a hallway conversation between three students and a shared Google
            Doc. It's now a two-day summit — but the goal hasn't changed: get people who build
            with AI into the same room as people who are still deciding whether to start.
          </p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <div className="bg-bone p-8 h-full card-hover border border-transparent hover:border-aicon-blue/30">
                <span className="font-mono text-xs text-deep-red">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display font-semibold text-xl text-ink mt-3">{p.title}</h3>
                <p className="mt-3 text-sm text-ink/65 leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
