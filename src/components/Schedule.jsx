import { useState } from 'react'
import { MapPin, Clock } from 'lucide-react'
import Reveal from './Reveal'
import { SCHEDULE } from '../data/siteData'

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(0)
  const day = SCHEDULE[activeDay]

  return (
    <section id="schedule" className="bg-ink">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <Reveal>
          <p className="eyebrow text-signal-yellow text-xs mb-4">03 — Schedule</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-bone mb-12">
            Plan your weekend.
          </h2>
        </Reveal>

        <div className="flex gap-2 mb-10" role="tablist" aria-label="Schedule day">
          {SCHEDULE.map((d, i) => (
            <button
              key={d.day}
              role="tab"
              aria-selected={activeDay === i}
              onClick={() => setActiveDay(i)}
              className={`px-5 py-3 font-mono text-sm transition-colors border ${
                activeDay === i
                  ? 'bg-signal-yellow text-ink border-signal-yellow'
                  : 'bg-transparent text-bone/70 border-bone/20 hover:border-signal-yellow hover:text-signal-yellow'
              }`}
            >
              {d.day} <span className="opacity-60">· {d.date}</span>
            </button>
          ))}
        </div>

        <ol className="relative border-l border-bone/15 pl-8 space-y-8">
          {day.sessions.map((s, i) => (
            <Reveal key={`${activeDay}-${i}`} delay={i * 50}>
              <li className="relative">
                <span className="absolute -left-[38px] top-1.5 w-3 h-3 bg-signal-yellow" />
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="font-mono text-sm text-signal-yellow flex items-center gap-2 shrink-0">
                    <Clock size={14} /> {s.time}
                  </span>
                  <div>
                    <p className="font-display font-medium text-bone text-lg">{s.title}</p>
                    <p className="text-bone/55 text-sm mt-1 flex items-center gap-4 flex-wrap">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} /> {s.location}
                      </span>
                      {s.speaker && <span>{s.speaker}</span>}
                    </p>
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
