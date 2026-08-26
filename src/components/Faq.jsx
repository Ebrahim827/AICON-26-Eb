import { useState } from 'react'
import { Plus } from 'lucide-react'
import Reveal from './Reveal'
import { FAQS } from '../data/siteData'

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-ink/10">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 py-6 text-left"
      >
        <span className="font-display font-medium text-lg text-ink">{item.q}</span>
        <Plus
          size={20}
          className={`shrink-0 text-deep-red transition-transform duration-300 ${
            isOpen ? 'rotate-45' : ''
          }`}
        />
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-in-out"
        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="pb-6 text-ink/65 leading-relaxed max-w-2xl">{item.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-bone">
      <div className="max-w-4xl mx-auto px-6 py-24">
        <Reveal>
          <p className="eyebrow text-deep-red text-xs mb-4">05 — FAQ</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display font-semibold text-3xl md:text-5xl text-ink mb-10">
            Good questions.
          </h2>
        </Reveal>

        <div>
          {FAQS.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
