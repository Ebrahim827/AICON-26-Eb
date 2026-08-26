import { ArrowRight, CalendarPlus, MapPin } from 'lucide-react'
import { useCountdown } from '../hooks/useCountdown'
import { EVENT } from '../data/siteData'

function CountdownUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-mono text-3xl md:text-5xl font-bold text-bone tabular-nums">
        {String(value).padStart(2, '0')}
      </span>
      <span className="eyebrow text-[10px] md:text-xs text-bone/60 mt-1">{label}</span>
    </div>
  )
}

function buildGoogleCalendarUrl() {
  const start = '20261010T090000'
  const end = '20261011T190000'
  const details = encodeURIComponent(
    "Two days of keynotes, workshops and a hackathon at AICON'26."
  )
  const location = encodeURIComponent(EVENT.venue)
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    EVENT.name
  )}&dates=${start}/${end}&details=${details}&location=${location}`
}

export default function Hero() {
  const { days, hours, minutes, seconds } = useCountdown(EVENT.targetISO)

  return (
    <section id="top" className="relative overflow-hidden bg-ink">
      {/* diagonal color-blocked background, derived directly from the logo mark */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-aicon-blue" />
        <div
          className="absolute inset-0"
          style={{
            background: '#7D0202',
            clipPath: 'polygon(0 0, 46% 0, 20% 100%, 0% 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background: '#FCDC58',
            clipPath: 'polygon(46% 0, 50% 0, 24% 100%, 20% 100%)',
          }}
        />
        <div className="absolute inset-0 noise-grid opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/60" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-36 pb-24 md:pt-48 md:pb-32">
        <p className="eyebrow text-signal-yellow text-xs md:text-sm mb-6">
          {EVENT.dateLabel} · {EVENT.venue}
        </p>

        <h1 className="font-display font-semibold text-bone text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight max-w-3xl">
          {EVENT.tagline}
        </h1>

        <p className="mt-6 max-w-xl text-base md:text-lg text-bone/75 leading-relaxed">
          {EVENT.name} brings builders, researchers and founders together for keynotes,
          hands-on workshops and a 24-hour hackathon. One weekend, one signal: come build
          something real.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href={EVENT.registerUrl}
            className="inline-flex items-center gap-2 px-6 py-3 bg-signal-yellow text-ink font-semibold hover:bg-bone transition-colors"
          >
            Register Now <ArrowRight size={18} />
          </a>
          <a
            href="#schedule"
            className="inline-flex items-center gap-2 px-6 py-3 border border-bone/30 text-bone font-medium hover:border-signal-yellow hover:text-signal-yellow transition-colors"
          >
            View Schedule
          </a>
          <a
            href={buildGoogleCalendarUrl()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3 text-bone/70 hover:text-signal-yellow font-medium transition-colors"
          >
            <CalendarPlus size={18} /> Add to calendar
          </a>
        </div>

        <div className="mt-16 flex items-center gap-6 md:gap-10 flex-wrap">
          <CountdownUnit value={days} label="Days" />
          <span className="text-bone/30 text-2xl font-mono -mt-4">:</span>
          <CountdownUnit value={hours} label="Hours" />
          <span className="text-bone/30 text-2xl font-mono -mt-4">:</span>
          <CountdownUnit value={minutes} label="Minutes" />
          <span className="text-bone/30 text-2xl font-mono -mt-4">:</span>
          <CountdownUnit value={seconds} label="Seconds" />
          <span className="hidden sm:inline-flex items-center gap-2 text-bone/50 text-sm ml-2">
            <MapPin size={16} /> until doors open
          </span>
        </div>
      </div>
    </section>
  )
}
