import Reveal from './Reveal'
import { SPONSOR_TIERS } from '../data/siteData'

export default function Sponsors() {
  return (
    <section className="bg-ink">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <Reveal>
          <p className="eyebrow text-signal-yellow text-xs mb-10 text-center">
            Backed by teams building the tools we talk about
          </p>
        </Reveal>

        <div className="space-y-10">
          {SPONSOR_TIERS.map((tier, i) => (
            <Reveal key={tier.tier} delay={i * 90}>
              <div className="text-center">
                <p className="font-mono text-[11px] text-bone/40 mb-4 tracking-widest uppercase">
                  {tier.tier}
                </p>
                <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
                  {tier.names.map((n) => (
                    <span
                      key={n}
                      className="font-display text-lg md:text-xl text-bone/60 hover:text-bone transition-colors"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
