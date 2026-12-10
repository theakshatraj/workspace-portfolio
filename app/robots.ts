import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'
import { createRobotsPolicy } from '@/lib/seo-routes'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return createRobotsPolicy(siteConfig)
}
