import { describe, expect, it } from 'vitest'
import { caseStudyContent } from '@/lib/case-study-content'
import { projectInventory } from '@/lib/portfolio-data'
import { createSiteConfiguration } from '@/lib/site-config'
import {
  createCaseStudyStructuredData,
  createOverviewStructuredData,
  serializeJsonLd,
} from '@/lib/structured-data'
import { owner } from '@/lib/workspace-data'

const previewConfig = createSiteConfiguration({})
const releaseConfig = createSiteConfiguration({
  siteUrl: 'https://portfolio.example.test',
  siteIndexable: 'true',
})

describe('portfolio structured data', () => {
  it('keeps owner data accurate and excludes direct contact fields', () => {
    const [person, website] = createOverviewStructuredData(releaseConfig)

    expect(person).toMatchObject({
      '@type': 'Person',
      name: owner.name,
      jobTitle: owner.role,
      url: 'https://portfolio.example.test',
      sameAs: [owner.github, owner.linkedin],
    })
    expect(person).not.toHaveProperty('email')
    expect(person).not.toHaveProperty('telephone')
    expect(person).not.toHaveProperty('worksFor')
    expect(website).toMatchObject({
      '@type': 'WebSite',
      name: 'Akshat Raj — Personal Workspace',
      url: 'https://portfolio.example.test',
    })
    expect(createOverviewStructuredData(previewConfig)).toHaveLength(1)
  })

  it('describes each approved project with its canonical page and actual cover asset', () => {
    expect(projectInventory).toHaveLength(9)
    for (const project of projectInventory) {
      const content = caseStudyContent[project.caseStudyKey]
      const [work, breadcrumbs] = createCaseStudyStructuredData(project, content, releaseConfig)
      const breadcrumbItems = 'itemListElement' in breadcrumbs ? breadcrumbs.itemListElement ?? [] : []
      const route = `/projects/${project.slug}`

      expect(work).toMatchObject({
        '@type': 'CreativeWork',
        name: content.title,
        description: content.summary,
        url: `https://portfolio.example.test${route}`,
        image: `https://portfolio.example.test${project.thumbnail}`,
        genre: project.primaryCategory,
      })
      expect(breadcrumbItems.map(({ name }) => name)).toEqual([
        'Overview',
        'Projects',
        project.title,
      ])
      expect(breadcrumbItems).toHaveLength(3)
    }

    const collaborativeResearch = createCaseStudyStructuredData(
      projectInventory.find(({ slug }) => slug === 'learning-based-uav-navigation')!,
      caseStudyContent['learning-based-uav-navigation'],
      releaseConfig,
    )[0]
    expect(collaborativeResearch).not.toHaveProperty('author')
  })

  it('omits origin-dependent case-study schemas until a production origin is configured', () => {
    expect(createCaseStudyStructuredData(projectInventory[0], caseStudyContent[projectInventory[0].caseStudyKey], previewConfig)).toEqual([])
  })

  it('escapes JSON-LD script delimiters before embedding data', () => {
    expect(serializeJsonLd({ description: '</script><script>alert(1)</script>' })).toBe(
      '{"description":"\\u003c/script\\u003e\\u003cscript\\u003ealert(1)\\u003c/script\\u003e"}',
    )
  })
})
