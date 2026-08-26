// Central place for all editable copy. Change dates, names and links here —
// components read from this file, so most customization never touches JSX.

export const EVENT = {
  name: "AICON'26",
  tagline: 'Where Intelligence Convenes.',
  dateLabel: 'October 10–11, 2026',
  targetISO: '2026-10-10T09:00:00',
  venue: 'Convocation Hall · Innovation Campus',
  registerUrl: '#register',
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'FAQ', href: '#faq' },
]

export const STATS = [
  { value: '1,200+', label: 'Attendees expected' },
  { value: '30+', label: 'Speakers & mentors' },
  { value: '18', label: 'Workshops & tracks' },
  { value: '$5,000', label: 'Hackathon prize pool' },
]

export const PILLARS = [
  {
    title: 'Learn',
    desc: 'Keynotes and deep-dive talks from researchers and engineers building at the frontier of AI.',
  },
  {
    title: 'Build',
    desc: 'Hands-on workshops and a 24-hour hackathon where you ship something real, not just slides.',
  },
  {
    title: 'Connect',
    desc: 'Structured networking, mentor office hours and a community that keeps going after the closing keynote.',
  },
  {
    title: 'Compete',
    desc: 'Pitch, hack and demo tracks with judged prizes and a straight line to recruiters in the room.',
  },
]

export const EVENTS = [
  {
    tag: 'Keynotes',
    title: 'Main Stage Keynotes',
    desc: 'Opening and closing keynotes from industry researchers on where applied AI is headed next.',
  },
  {
    tag: 'Workshops',
    title: 'Hands-On Technical Workshops',
    desc: 'Small-group sessions on LLM fine-tuning, RAG pipelines, computer vision and agentic systems.',
  },
  {
    tag: 'Hackathon',
    title: '24-Hour Build Hackathon',
    desc: 'Form a team, pick a track, and ship a working prototype judged by founders and engineers.',
  },
  {
    tag: 'Panels',
    title: 'Industry Panel Discussions',
    desc: 'Founders, researchers and product leads discuss where AI careers and startups are actually going.',
  },
  {
    tag: 'Pitch',
    title: 'Startup Pitch Arena',
    desc: 'Student and early-stage founders pitch AI products to a live panel for funding leads and feedback.',
  },
  {
    tag: 'Social',
    title: 'Networking Mixer',
    desc: 'An unstructured evening to meet speakers, sponsors and fellow attendees over food and music.',
  },
]

export const SCHEDULE = [
  {
    day: 'Day 1',
    date: 'Sat, Oct 10',
    sessions: [
      { time: '09:00', title: 'Registration & Badge Pickup', location: 'Main Lobby' },
      { time: '10:00', title: 'Opening Keynote', location: 'Main Auditorium', speaker: 'Dr. Amara Chen' },
      { time: '11:15', title: 'Workshop: Fine-Tuning Small Language Models', location: 'Lab A' },
      { time: '12:30', title: 'Lunch & Sponsor Expo', location: 'Atrium' },
      { time: '14:00', title: 'Panel: Building AI Products That Ship', location: 'Main Auditorium' },
      { time: '15:30', title: 'Hackathon Kickoff & Team Formation', location: 'Innovation Hall' },
      { time: '19:00', title: 'Networking Mixer', location: 'Rooftop Terrace' },
    ],
  },
  {
    day: 'Day 2',
    date: 'Sun, Oct 11',
    sessions: [
      { time: '08:00', title: 'Hackathon Continues + Mentor Office Hours', location: 'Innovation Hall' },
      { time: '10:00', title: 'Workshop: Agentic Systems & Tool Use', location: 'Lab B' },
      { time: '12:00', title: 'Hackathon Submissions Close', location: 'Innovation Hall' },
      { time: '13:00', title: 'Lunch', location: 'Atrium' },
      { time: '14:00', title: 'Startup Pitch Arena', location: 'Main Auditorium' },
      { time: '16:00', title: 'Hackathon Demos & Judging', location: 'Innovation Hall' },
      { time: '17:30', title: 'Awards & Closing Keynote', location: 'Main Auditorium' },
    ],
  },
]

export const SPEAKERS = [
  { name: 'Elon Musk', role: 'CEO, Tesla & SpaceX', initials: 'EM', image: '/speakers/elon.jpg' },
  { name: 'Bill Gates', role: 'Co-founder, Microsoft', initials: 'BG', image: '/speakers/bill.jpg' },
  { name: 'Tim Cook', role: 'CEO, Apple', initials: 'TC', image: '/speakers/tim.jpg' },
  { name: 'Steve Jobs', role: 'Co-founder, Apple', initials: 'SJ', image: '/speakers/steve.jpg' },
]

export const SPONSOR_TIERS = [
  { tier: 'Platinum', names: ['NUST', 'Meta'] },
  { tier: 'Gold', names: ['Apple', 'SpaceX', 'Microsoft'] },
  { tier: 'Community', names: ['Developer Student Club', 'Future Tech', 'Data Science Club', 'AI Research Group'] },
]

export const FAQS = [
  {
    q: 'Who can attend AICON\u201926?',
    a: 'Any student, developer or researcher curious about applied AI. No prior ML experience is required for the talks and panels; the workshops list a suggested background so you can pick the right level.',
  },
  {
    q: 'Is there a registration fee?',
    a: 'General admission is free for students with a valid ID.',
  },
  {
    q: 'Do I need a team for the hackathon?',
    a: 'No. You can register solo and form a team at the Day 1 kickoff session, or bring a team of up to four people already formed.',
  },
  {
    q: 'What should I bring?',
    a: 'A laptop and charger if you\u2019re joining the hackathon or workshops, plus your student ID for badge pickup. We provide meals on both days.',
  },
  {
    q: 'Will sessions be recorded?',
    a: 'Main-stage keynotes and panels will be recorded and shared after the event. Workshops are hands-on and are not recorded.',
  },
  {
    q: 'Is there a code of conduct?',
    a: 'Yes \u2014 AICON\u201926 follows a standard conference code of conduct covering respectful behavior, harassment policy and reporting channels, shared with attendees at check-in.',
  },
]
