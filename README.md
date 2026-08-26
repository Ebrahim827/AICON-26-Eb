# AICON'26 — Landing Page

A modern, responsive landing page for **AICON'26**, built with React, Vite and Tailwind
CSS. The design pulls its palette directly from the official AICON'26 color system and
logo mark.

**Live site:** _add your deployed Vercel URL here after deploying_

---

## Tech stack

| Layer      | Choice                                   |
|------------|-------------------------------------------|
| Framework  | React 18 + Vite 5                         |
| Styling    | Tailwind CSS 3                            |
| Icons      | lucide-react                              |
| Fonts      | Space Grotesk (display), Inter (body), JetBrains Mono (data/labels) |
| Hosting    | Vercel (or Netlify / GitHub Pages)        |

No backend — the registration form is a client-side flow ready to be wired to a
form provider (see [Registration form](#registration-form) below).

## Design system

Colors are defined once in `tailwind.config.js` and used everywhere by name:

| Token           | Hex       | Use                          |
|-----------------|-----------|-------------------------------|
| `aicon-blue`    | `#1532B1` | Primary field, headlines      |
| `signal-yellow` | `#FCDC58` | Accent only, kept under ~10%  |
| `deep-red`      | `#7D0202` | Punctuation, deadlines        |
| `bone`          | `#FDF8E9` | Light informational field     |
| `ink`           | `#14161A` | Cinematic / dark section backgrounds |

The hero's diagonal color-blocked background is built directly from the AICON'26 mark
(red wedge, yellow slash, blue field), and that same diagonal "signal beam" motif
reappears as the section divider between Events and Schedule — it's the one signature
visual idea the whole page is built around, rather than a generic gradient hero.

## Project structure

```
aicon26/
├─ public/
│  ├─ favicon.svg          # vector recreation of the mark, used as favicon
│  ├─ logo-128.png         # AICON'26 logo, used in nav + footer
│  └─ logo-512.png         # larger logo, used for social share preview
├─ src/
│  ├─ components/          # one file per section/UI piece
│  │  ├─ Navbar.jsx
│  │  ├─ ScrollProgress.jsx
│  │  ├─ Marquee.jsx
│  │  ├─ Hero.jsx
│  │  ├─ About.jsx
│  │  ├─ Stats.jsx
│  │  ├─ Events.jsx
│  │  ├─ DiagonalDivider.jsx
│  │  ├─ Schedule.jsx
│  │  ├─ Speakers.jsx
│  │  ├─ Sponsors.jsx
│  │  ├─ Faq.jsx
│  │  ├─ Registration.jsx
│  │  ├─ Footer.jsx
│  │  ├─ BackToTop.jsx
│  │  └─ Reveal.jsx        # scroll-reveal wrapper used across sections
│  ├─ data/
│  │  └─ siteData.js       # ALL editable copy: dates, events, schedule, speakers, FAQ
│  ├─ hooks/
│  │  ├─ useCountdown.js   # live countdown to event date
│  │  └─ useReveal.js      # IntersectionObserver-based fade-up on scroll
│  ├─ App.jsx               # composes every section in order
│  ├─ main.jsx
│  └─ index.css
├─ index.html
├─ tailwind.config.js
├─ vite.config.js
├─ postcss.config.js
└─ package.json
```

Almost every piece of text — dates, venue, event list, schedule, speakers, sponsors,
FAQ — lives in **`src/data/siteData.js`**, so the whole site can be re-content'd
without touching a single component.

## Features

- Fully responsive, mobile-first layout with a real mobile nav
- Live countdown timer to the event date
- "Add to calendar" button that generates a real Google Calendar link
- Sticky nav that changes on scroll + a scroll-progress bar
- Scrolling marquee ticker
- Scroll-triggered fade-up reveals on every section (`prefers-reduced-motion` respected)
- Tabbed, two-day interactive schedule/timeline
- Accordion FAQ
- Registration form with client-side validation and a real submit → success state
- Sponsor tiers, speaker grid, stats band
- Back-to-top control, keyboard-visible focus states, semantic HTML throughout

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the production build locally
```

## Deploying (Vercel)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite — framework preset "Vite", build command
   `npm run build`, output directory `dist`. Click **Deploy**.
4. Copy the generated `*.vercel.app` URL into the submission form and the
   "Live site" line at the top of this file.

(Netlify and GitHub Pages work the same way — build command `npm run build`,
publish directory `dist`.)

## Registration form

The form in `Registration.jsx` validates input and shows a success state, but it
doesn't send data anywhere yet — there's an intentional `TODO` at the submit
handler. Wire it to whichever backend you're using, for example:

- **Formspree / Getform** — point the `fetch` call at your form endpoint.
- **Google Forms** — POST to the form's `formResponse` URL with matching entry IDs.
- **A custom Sheets/Airtable webhook** — POST the form state as JSON.

## Customizing

- **Colors / fonts:** `tailwind.config.js`
- **All copy (dates, events, schedule, speakers, sponsors, FAQ):** `src/data/siteData.js`
- **Logo:** swap `public/logo-128.png` / `public/logo-512.png` for updated art
