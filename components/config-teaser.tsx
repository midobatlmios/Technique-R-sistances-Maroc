'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ConfigDrawing } from '@/components/config-drawing'
import { defaultConfig, withModel, type Config } from '@/lib/configurator'

// Home page preview of the configurator: the plan cycles through a few configurations on its own
// (only while visible, and not at all with "reduce motion").
const demo = [
  { ...defaultConfig('cartouche'), values: { d: 12.5, l: 150 }, power: 400 },
  { ...defaultConfig('cartouche'), values: { d: 16, l: 420 }, choice: 'coudee', power: 1400 },
  { ...defaultConfig('collier'), values: { d: 90, w: 60 }, power: 900 },
  { ...withModel(defaultConfig('thermoplongeur'), 'a-bride'), values: { l: 600, n: 3 }, power: 6000 },
  { ...defaultConfig('blindee'), values: { d: 8.5, l: 1600 }, choice: 'w', power: 2500 },
  { ...withModel(defaultConfig('chauffante'), 'resistances-silicone'), values: { l: 500, w: 250 }, power: 800 },
] satisfies Config[] as Config[]

export function ConfigTeaser() {
  const [i, setI] = useState(0)
  const ref = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer: ReturnType<typeof setInterval> | undefined
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer)
      if (entry.isIntersecting) timer = setInterval(() => setI((n) => (n + 1) % demo.length), 2400)
    })
    if (ref.current) observer.observe(ref.current)
    return () => { observer.disconnect(); clearInterval(timer) }
  }, [])

  return (
    <Link ref={ref} href="/configurateur" className="cfg-teaser-plan" aria-label="Ouvrir le configurateur en ligne">
      <div className="cfg-plan">
        <ConfigDrawing config={demo[i]} />
      </div>
      <span className="cfg-teaser-cta">Essayer le configurateur <ArrowRight size={16} /></span>
    </Link>
  )
}
