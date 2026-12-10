import type { MetadataRoute } from 'next'
import { projectInventory } from '@/lib/portfolio-data'
import { buildSiteUrl, type SiteConfiguration } from '@/lib/site-config'
import { navigation } from '@/lib/workspace-data'

export function createRobotsPolicy(config: SiteConfiguration): MetadataRoute.Robots {
  const sitemap = config.indexable ? buildSiteUrl('/sitemap.xml', config) : undefined

  return {
    rules: {
      userAgent: '*',
      allow: config.indexable ? '/' : undefined,
      disallow: config.indexable ? undefined : '/',
    },
    sitemap,
  }
}

export function createSitemapEntries(config: SiteConfiguration): MetadataRoute.Sitemap {
  if (!config.indexable || !config.origin) return []

  const paths = [
    ...navigation.map(({ href }) => href),
    ...projectInventory.map(({ slug }) => `/projects/${slug}`),
  ]

  return paths.map((pathname) => ({ url: buildSiteUrl(pathname, config)! }))
}
