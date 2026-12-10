import type { Metadata } from 'next'
import { buildSiteUrl, siteConfig, type SiteConfiguration } from '@/lib/site-config'

export type PageMetadataInput = {
  title: string
  description: string
  pathname: string
  imagePath?: string | null
  imageAlt?: string
  openGraphType?: 'website' | 'article'
  indexable?: boolean
  siteConfiguration?: SiteConfiguration
}

export function createPageMetadata({
  title,
  description,
  pathname,
  imagePath = '/og/default.png',
  imageAlt = 'Akshat Raj — Software Engineer',
  openGraphType = 'website',
  indexable,
  siteConfiguration = siteConfig,
}: PageMetadataInput): Metadata {
  const canonicalUrl = buildSiteUrl(pathname, siteConfiguration)
  const imageUrl = imagePath ? buildSiteUrl(imagePath, siteConfiguration) : undefined
  const pageIndexable = siteConfiguration.indexable && (indexable ?? true)

  return {
    metadataBase: siteConfiguration.origin ? new URL(`${siteConfiguration.origin.origin}/`) : undefined,
    title,
    description,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    robots: {
      index: pageIndexable,
      follow: pageIndexable,
      googleBot: {
        index: pageIndexable,
        follow: pageIndexable,
        'max-image-preview': 'large',
      },
    },
    openGraph: {
      type: openGraphType,
      title,
      description,
      siteName: 'Akshat Raj — Personal Workspace',
      url: canonicalUrl,
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  }
}
