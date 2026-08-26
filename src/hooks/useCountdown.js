import { useEffect, useState } from 'react'

/**
 * Ticks down to a target date and returns { days, hours, minutes, seconds, done }.
 * @param {string} targetISO - ISO date string, e.g. '2026-10-10T09:00:00'
 */
export function useCountdown(targetISO) {
  const target = new Date(targetISO).getTime()
  const [remaining, setRemaining] = useState(() => target - Date.now())

  useEffect(() => {
    const id = setInterval(() => setRemaining(target - Date.now()), 1000)
    return () => clearInterval(id)
  }, [target])

  const clamped = Math.max(remaining, 0)
  const days = Math.floor(clamped / (1000 * 60 * 60 * 24))
  const hours = Math.floor((clamped / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((clamped / (1000 * 60)) % 60)
  const seconds = Math.floor((clamped / 1000) % 60)

  return { days, hours, minutes, seconds, done: remaining <= 0 }
}
