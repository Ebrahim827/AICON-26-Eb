import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import Reveal from './Reveal'
import { EVENT } from '../data/siteData'

const TRACKS = ['General Attendee', 'Hackathon Participant', 'Speaker / Mentor', 'Sponsor']

const initialForm = { name: '', email: '', org: '', track: TRACKS[0] }

export default function Registration() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.org.trim()) next.org = 'Enter your student ID or organization.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setStatus('submitting')
    // TODO: wire this up to your form backend of choice (Formspree, Google
    // Forms, EmailJS, a Sheets webhook, etc). This simulates a request so the
    // UI has a real submit -> success flow out of the box.
    setTimeout(() => setStatus('success'), 900)
  }

  if (status === 'success') {
    return (
      <section id="register" className="bg-aicon-blue">
        <div className="max-w-2xl mx-auto px-6 py-28 text-center">
          <Reveal>
            <CheckCircle2 size={48} className="mx-auto text-signal-yellow" />
            <h2 className="font-display font-semibold text-3xl text-bone mt-6">
              You're on the list, {form.name.split(' ')[0]}.
            </h2>
            <p className="mt-3 text-bone/75">
              A confirmation is on its way to {form.email}. Keep an eye out for logistics
              closer to {EVENT.dateLabel}.
            </p>
          </Reveal>
        </div>
      </section>
    )
  }

  return (
    <section id="register" className="bg-aicon-blue">
      <div className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <Reveal>
            <p className="eyebrow text-signal-yellow text-xs mb-4">06 — Registration</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display font-semibold text-3xl md:text-5xl text-bone leading-tight">
              Seats are limited. Claim yours.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 text-bone/75 max-w-md leading-relaxed">
              Registration takes under a minute. Hackathon and speaker applicants will hear
              back within 72 hours with next steps.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <ul className="mt-8 space-y-3 text-sm text-bone/80">
              <li>· Free general admission with student ID</li>
              <li>· Meals included on both days</li>
              <li>· Certificate of participation</li>
              <li>· Priority access to mentor office hours</li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <form onSubmit={handleSubmit} noValidate className="bg-bone p-8 space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-ink mb-1.5">
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                className="w-full border border-ink/15 px-4 py-3 bg-white focus:border-aicon-blue outline-none"
                placeholder="Muhammad ..."
              />
              {errors.name && <p className="text-deep-red text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className="w-full border border-ink/15 px-4 py-3 bg-white focus:border-aicon-blue outline-none"
                placeholder="name@department.edu.pk"
              />
              {errors.email && <p className="text-deep-red text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="org" className="block text-sm font-medium text-ink mb-1.5">
                CMS ID / Organization
              </label>
              <input
                id="org"
                type="text"
                value={form.org}
                onChange={(e) => update('org', e.target.value)}
                className="w-full border border-ink/15 px-4 py-3 bg-white focus:border-aicon-blue outline-none"
                placeholder="555555 / University of XYZ"
              />
              {errors.org && <p className="text-deep-red text-xs mt-1">{errors.org}</p>}
            </div>

            <div>
              <label htmlFor="track" className="block text-sm font-medium text-ink mb-1.5">
                I'm registering as
              </label>
              <select
                id="track"
                value={form.track}
                onChange={(e) => update('track', e.target.value)}
                className="w-full border border-ink/15 px-4 py-3 bg-white focus:border-aicon-blue outline-none"
              >
                {TRACKS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-deep-red text-bone font-semibold hover:bg-ink transition-colors disabled:opacity-70"
            >
              {status === 'submitting' && <Loader2 size={18} className="animate-spin" />}
              {status === 'submitting' ? 'Submitting…' : 'Confirm Registration'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
