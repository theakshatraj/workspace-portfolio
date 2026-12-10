import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'
import { createSitemapEntries } from '@/lib/seo-routes'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return createSitemapEntries(siteConfig)
}
