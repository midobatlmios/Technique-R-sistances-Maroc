// "Créations TRM": products designed and developed by TRM itself (their own new ideas),
// shown on /creations and in a section of the home page.
//
// How to fill a creation once the client has sent the details:
//   1. Put the photos in public/creations/<slug>/ (1.jpg, 2.jpg…, landscape, same background).
//   2. Fill in the fields below and remove `placeholder: true`.
// Placeholders are only visible in demo mode (NEXT_PUBLIC_DEMO=1); on the live site the page,
// the menu link and the home section only appear once at least one creation is filled in.

import type { ProductPhoto } from '@/lib/product-photos'
import { isDemo } from '@/lib/site'

export type Creation = {
  slug: string
  name: string
  tagline: string // the idea in one sentence
  need: string // the problem it solves
  idea: string // what TRM designed and how it works
  points: string[] // 3–4 key advantages
  sectors: string[]
  photos: ProductPhoto[]
  placeholder?: boolean
}

const todo = (n: number): Creation => ({
  slug: `creation-${n}`,
  name: `Création ${n} [nom à compléter]`,
  tagline: '[L’idée en une phrase, à compléter avec le client]',
  need: '[Le problème que rencontraient les clients]',
  idea: '[Ce que TRM a conçu et comment cela fonctionne]',
  points: ['[Avantage 1]', '[Avantage 2]', '[Avantage 3]'],
  sectors: ['[Secteur]'],
  photos: [],
  placeholder: true,
})

export const creations: Creation[] = [todo(1), todo(2), todo(3)]

export const visibleCreations = isDemo ? creations : creations.filter((c) => !c.placeholder)
export const hasCreations = visibleCreations.length > 0
