import type { MetadataRoute } from 'next'
import { isIndexable, siteUrl } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    // Crawling stays allowed so Google can read the "noindex" tag on the demo.
    ...(isIndexable && { sitemap: `${siteUrl}/sitemap.xml` }),
  }
}
