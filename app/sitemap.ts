import type { MetadataRoute } from 'next'
import { productFamilies } from '@/lib/products'
import { siteUrl } from '@/lib/site'
import { hasCreations } from '@/lib/creations'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: '', priority: 1 },
    { path: '/produits', priority: 0.9 },
    ...(hasCreations ? [{ path: '/creations', priority: 0.8 }] : []),
    { path: '/contact', priority: 0.9 },
    { path: '/machines', priority: 0.8 },
    { path: '/configurateur', priority: 0.8 },
    { path: '/secteurs', priority: 0.7 },
    { path: '/qui-sommes-nous', priority: 0.6 },
    ...productFamilies.map((p) => ({ path: `/produits/${p.slug}`, priority: 0.8 })),
    ...productFamilies.flatMap((p) =>
      p.variants.map((t) => ({ path: `/produits/${p.slug}/${t.slug}`, priority: 0.7 })),
    ),
    { path: '/mentions-legales', priority: 0.2 },
    { path: '/confidentialite', priority: 0.2 },
  ]
  return pages.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: 'monthly',
    priority,
  }))
}
