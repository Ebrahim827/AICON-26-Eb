import { NAV_LINKS, EVENT } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-128.png"
              alt="AICON'26 logo"
              className="w-8 h-8 shrink-0 object-contain"
              width={32}
              height={32}
            />
            <span className="font-display font-semibold text-bone">{EVENT.name}</span>
          </div>
          <p className="mt-4 text-sm text-bone/55 max-w-xs leading-relaxed">
            {EVENT.dateLabel} · {EVENT.venue}
          </p>
        </div>

        <div>
          <p className="eyebrow text-bone/40 text-[11px] mb-4">Navigate</p>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-bone/70 hover:text-signal-yellow transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-bone/40 text-[11px] mb-4">Contact</p>
          <ul className="space-y-2 text-sm text-bone/70">
            <li>
              <a href="mailto:hello@aicon26.dev" className="hover:text-signal-yellow transition-colors">
                hello@aicon26.dev
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-signal-yellow transition-colors">Instagram</a>
            </li>
            <li>
              <a href="#" className="hover:text-signal-yellow transition-colors">LinkedIn</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-bone/40">
          <p>&copy; {new Date().getFullYear()} {EVENT.name}. All rights reserved.</p>
          <p>Built with React, Vite &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
