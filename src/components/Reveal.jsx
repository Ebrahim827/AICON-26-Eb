import { useReveal } from '../hooks/useReveal'

/**
 * Wraps children and fades them up into view on scroll.
 * `delay` accepts a Tailwind-safe millisecond value applied via inline style.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
