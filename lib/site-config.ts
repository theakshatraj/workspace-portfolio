export type SiteConfiguration = Readonly<{
  origin?: URL
  indexable: boolean
}>

type SiteConfigurationInput = {
  siteUrl?: string
  siteIndexable?: string | boolean
  vercelEnv?: string
}

export function parseProductionOrigin(value?: string): URL | undefined {
  if (value === undefined || value === '') return undefined
  if (value !== value.trim()) {
    throw new Error('NEXT_PUBLIC_SITE_URL must not contain leading or trailing whitespace.')
  }

  let parsed: URL
  try {
    parsed = new URL(value)
  } catch {
    throw new Error('NEXT_PUBLIC_SITE_URL must be a valid absolute HTTPS origin.')
  }

  if (parsed.protocol !== 'https:') {
    throw new Error('NEXT_PUBLIC_SITE_URL must use HTTPS.')
  }
  if (parsed.username || parsed.password) {
    throw new Error('NEXT_PUBLIC_SITE_URL must not contain credentials.')
  }
  if (parsed.pathname !== '/' || parsed.search || parsed.hash) {
    throw new Error('NEXT_PUBLIC_SITE_URL must contain only an origin, with no path, query, or fragment.')
  }
  if (parsed.port) {
    throw new Error('NEXT_PUBLIC_SITE_URL must use the standard HTTPS port.')
  }

  return new URL(parsed.origin)
}

function parseIndexingPolicy(value: string | boolean | undefined): boolean {
  if (value === undefined || value === '' || value === false || value === 'false') return false
  if (value === true || value === 'true') return true
  throw new Error('SITE_INDEXABLE must be either true or false.')
}

export function createSiteConfiguration(input: SiteConfigurationInput): SiteConfiguration {
  const origin = parseProductionOrigin(input.siteUrl)
  const requestedIndexing = parseIndexingPolicy(input.siteIndexable)
  const isPreviewBuild = input.vercelEnv === 'preview' || input.vercelEnv === 'development'

  if (requestedIndexing && !origin && !isPreviewBuild) {
    throw new Error('SITE_INDEXABLE=true requires a valid NEXT_PUBLIC_SITE_URL production origin.')
  }

  return Object.freeze({ origin, indexable: requestedIndexing && Boolean(origin) && !isPreviewBuild })
}

export const siteConfig = createSiteConfiguration({
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  siteIndexable: process.env.SITE_INDEXABLE,
  vercelEnv: process.env.VERCEL_ENV,
})

export function buildSiteUrl(pathname: string, config: SiteConfiguration = siteConfig): string | undefined {
  if (!config.origin) return undefined
  if (!pathname.startsWith('/') || pathname.includes('?') || pathname.includes('#')) {
    throw new Error('Site URL paths must be absolute paths without query strings or fragments.')
  }

  const resolved = new URL(pathname, config.origin)
  if (resolved.origin !== config.origin.origin) {
    throw new Error('Site URL paths must stay within the configured production origin.')
  }

  const normalizedPath = resolved.pathname === '/' ? '' : resolved.pathname.replace(/\/+$/, '')
  return `${config.origin.origin}${normalizedPath}`
}
