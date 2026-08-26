import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, EVENT } from '../data/siteData'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-ink/95 backdrop-blur border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 group">
          <img
            src="/logo-128.png"
            alt="AICON'26 logo"
            className="w-9 h-9 shrink-0 object-contain"
            width={36}
            height={36}
          />
          <span className="font-display font-semibold text-lg tracking-tight text-bone">
            {EVENT.name}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-bone/80 hover:text-signal-yellow transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={EVENT.registerUrl}
            className="inline-flex items-center px-5 py-2 text-sm font-semibold bg-signal-yellow text-ink hover:bg-bone transition-colors"
          >
            Register Now
          </a>
        </div>

        <button
          className="md:hidden text-bone p-2"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-bone/90 text-base font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href={EVENT.registerUrl}
            onClick={() => setOpen(false)}
            className="inline-flex justify-center px-5 py-3 text-sm font-semibold bg-signal-yellow text-ink"
          >
            Register Now
          </a>
        </div>
      )}
    </header>
  )
}
