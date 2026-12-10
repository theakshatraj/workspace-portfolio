import { caseStudyContent, type CaseStudyContent } from '@/lib/case-study-content'
import { owner } from '@/lib/workspace-data'
import type { Project } from '@/lib/portfolio-data'
import { buildSiteUrl, siteConfig, type SiteConfiguration } from '@/lib/site-config'
import { profile } from '@/lib/profile-data'

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029')
}

export function createPersonStructuredData(config: SiteConfiguration = siteConfig) {
  const url = buildSiteUrl('/', config)

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: owner.name,
    jobTitle: owner.role,
    description: owner.positioning,
    sameAs: [owner.github, owner.linkedin],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: owner.institution,
    },
    knowsAbout: profile.capabilities.map(({ name }) => name),
    ...(url ? { url } : {}),
  }
}

export function createWebsiteStructuredData(config: SiteConfiguration = siteConfig) {
  const url = buildSiteUrl('/', config)
  if (!url) return undefined

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Akshat Raj — Personal Workspace',
    url,
  }
}

export function createOverviewStructuredData(config: SiteConfiguration = siteConfig) {
  const website = createWebsiteStructuredData(config)
  return [createPersonStructuredData(config), ...(website ? [website] : [])]
}

export function createCaseStudyStructuredData(
  project: Project,
  content: CaseStudyContent = caseStudyContent[project.caseStudyKey],
  config: SiteConfiguration = siteConfig,
) {
  const pageUrl = buildSiteUrl(`/projects/${project.slug}`, config)
  const imageUrl = buildSiteUrl(project.thumbnail, config)
  const overviewUrl = buildSiteUrl('/', config)
  const projectsUrl = buildSiteUrl('/projects', config)
  if (!pageUrl || !imageUrl || !overviewUrl || !projectsUrl) return []

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: content.title,
      description: content.summary,
      url: pageUrl,
      image: imageUrl,
      genre: project.primaryCategory,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Overview', item: overviewUrl },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: projectsUrl },
        { '@type': 'ListItem', position: 3, name: project.title, item: pageUrl },
      ],
    },
  ]
}
