'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Content is never hidden while scrolling: only two small "power on" moments.
// 1. Section titles heat up: the kicker bar warms from grey to red, the title settles in.
// 2. Product drawings switch on: their heating lines go from cold grey to red, card by card.
// Key figures count up once they are on screen.
const WARM = ['.section-head', '.product-card', '.figure'].join(',')

function countUp(el: HTMLElement) {
  const text = el.dataset.final ?? el.textContent ?? ''
  el.dataset.final = text
  const match = text.match(/\d+/)
  if (!match) return
  const target = Number(match[0])
  const [before, after] = [text.slice(0, match.index), text.slice((match.index ?? 0) + match[0].length)]
  const duration = 1400
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = `${before}${Math.round(target * eased)}${after}`
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

export function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    if (reduced || !('IntersectionObserver' in window)) {
      root.classList.remove('motion')
      return
    }
    root.classList.add('motion')

    const items = [...document.querySelectorAll<HTMLElement>(WARM)].filter((el) => !el.classList.contains('is-on'))
    items.forEach((el) => el.classList.add('warm'))

    const observer = new IntersectionObserver(
      (entries) => {
        // Cards that arrive on screen together switch on one after the other.
        entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
          const el = entry.target as HTMLElement
          el.style.setProperty('--warm-delay', `${Math.min(i, 5) * 140}ms`)
          el.classList.add('is-on')
          el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
          observer.unobserve(el)
        })
      },
      { threshold: 0.35 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return null
}
