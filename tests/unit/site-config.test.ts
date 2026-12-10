import { describe, expect, it } from 'vitest'
import { createSiteConfiguration, parseProductionOrigin, buildSiteUrl } from '@/lib/site-config'
import { createPageMetadata } from '@/lib/site-metadata'
import { createRobotsPolicy, createSitemapEntries } from '@/lib/seo-routes'
import { projectInventory } from '@/lib/portfolio-data'

const fixtureOrigin = 'https://portfolio.example.test'

describe('production site configuration', () => {
  it('leaves local and preview builds non-indexable without an origin', () => {
    expect(createSiteConfiguration({}).indexable).toBe(false)
    expect(createSiteConfiguration({ siteUrl: fixtureOrigin, vercelEnv: 'preview' }).indexable).toBe(false)
    expect(createSiteConfiguration({ siteUrl: fixtureOrigin, siteIndexable: 'true', vercelEnv: 'preview' }).indexable).toBe(false)
  })

  it('accepts an explicit release configuration with a normalized HTTPS origin', () => {
    const config = createSiteConfiguration({ siteUrl: 'https://portfolio.example.test/', siteIndexable: 'true' })
    expect(config.indexable).toBe(true)
    expect(config.origin?.origin).toBe(fixtureOrigin)
    expect(buildSiteUrl('/', config)).toBe(fixtureOrigin)
    expect(buildSiteUrl('/projects/sample///', config)).toBe(`${fixtureOrigin}/projects/sample`)
  })

  it.each([
    'http://portfolio.example.test',
    'not-a-url',
    'https://user:pass@portfolio.example.test',
    'https://portfolio.example.test/path',
    'https://portfolio.example.test/?preview=1',
    'https://portfolio.example.test/#section',
    'https://portfolio.example.test:8443',
    ' https://portfolio.example.test',
  ])('rejects an invalid production origin: %s', (siteUrl) => {
    expect(() => parseProductionOrigin(siteUrl)).toThrow(/NEXT_PUBLIC_SITE_URL/)
  })

  it('requires an origin before enabling production indexing', () => {
    expect(() => createSiteConfiguration({ siteIndexable: 'true' })).toThrow(/requires a valid NEXT_PUBLIC_SITE_URL/)
    expect(() => createSiteConfiguration({ siteUrl: fixtureOrigin, siteIndexable: 'enabled' })).toThrow(/SITE_INDEXABLE/)
  })

  it('keeps invalid URL inputs and paths outside the origin from becoming canonical URLs', () => {
    const config = createSiteConfiguration({ siteUrl: fixtureOrigin })
    expect(() => buildSiteUrl('/projects?category=Applied+AI', config)).toThrow(/without query strings/)
    expect(() => buildSiteUrl('//external.example/path', config)).toThrow(/within the configured/)
  })

  it('keeps crawler and sitemap output non-indexable in previews and complete in explicit releases', () => {
    const preview = createSiteConfiguration({ siteUrl: fixtureOrigin, vercelEnv: 'preview' })
    const release = createSiteConfiguration({ siteUrl: fixtureOrigin, siteIndexable: 'true' })
    const previewRobots = createRobotsPolicy(preview)
    const releaseRobots = createRobotsPolicy(release)
    const releaseSitemap = createSitemapEntries(release)

    expect(previewRobots.rules).toMatchObject({ userAgent: '*', disallow: '/' })
    expect(previewRobots.sitemap).toBeUndefined()
    expect(createSitemapEntries(preview)).toEqual([])
    expect(releaseRobots.rules).toMatchObject({ userAgent: '*', allow: '/' })
    expect(releaseRobots.sitemap).toBe(`${fixtureOrigin}/sitemap.xml`)
    expect(releaseSitemap).toHaveLength(13)
    expect(new Set(releaseSitemap.map(({ url }) => url)).size).toBe(13)
    expect(releaseSitemap.map(({ url }) => url)).toContain(`${fixtureOrigin}/projects/${projectInventory[0].slug}`)
    expect(releaseSitemap.map(({ url }) => url)).toContain(`${fixtureOrigin}/projects`)
  })

  it('builds release canonicals and social cards only from configured origins', () => {
    const previewConfig = createSiteConfiguration({})
    const releaseConfig = createSiteConfiguration({ siteUrl: fixtureOrigin, siteIndexable: 'true' })
    const metadataInput = { title: 'Projects | Akshat Raj', description: 'Projects description.', pathname: '/projects' }
    const preview = createPageMetadata({ ...metadataInput, siteConfiguration: previewConfig })
    const previewProject = createPageMetadata({ ...metadataInput, indexable: true, siteConfiguration: previewConfig })
    const release = createPageMetadata({ ...metadataInput, siteConfiguration: releaseConfig })

    expect(preview.alternates?.canonical).toBeUndefined()
    expect(preview.robots).toMatchObject({ index: false, follow: false })
    expect(previewProject.robots).toMatchObject({ index: false, follow: false })
    expect(preview.openGraph?.images).toBeUndefined()
    expect(releaseConfig.indexable).toBe(true)
    expect(release.alternates?.canonical).toBe(`${fixtureOrigin}/projects`)
    expect(release.openGraph?.images).toEqual([{
      url: `${fixtureOrigin}/og/default.png`,
      width: 1200,
      height: 630,
      alt: 'Akshat Raj — Software Engineer',
    }])
    expect(release.robots).toMatchObject({ index: true, follow: true })
  })
})
