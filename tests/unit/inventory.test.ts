import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { caseStudyContent } from '@/lib/case-study-content'
import { experienceInventory } from '@/lib/experience-data'
import { commandInventory } from '@/lib/command-inventory'
import { projectCategories, projectInventory, projects } from '@/lib/portfolio-data'
import { owner, navigation } from '@/lib/workspace-data'
import { profile } from '@/lib/profile-data'

const publicDirectory = path.join(process.cwd(), 'public')
const contentRoutes = new Set([
  ...navigation.map(({ href }) => href),
  ...projectInventory.map(({ slug }) => `/projects/${slug}`),
])
const internalDestinations = new Set([...contentRoutes, '/about#contact', ...experienceInventory.map(({ slug }) => `/experience#${slug}`)])

function localAssetExists(src: string) {
  return src.startsWith('/') && existsSync(path.join(publicDirectory, src.slice(1)))
}

describe('approved portfolio inventories', () => {
  it('keeps exactly nine uniquely identified, approved personal projects', () => {
    expect(projectInventory).toHaveLength(9)
    expect(new Set(projectInventory.map(({ id }) => id)).size).toBe(9)
    expect(new Set(projectInventory.map(({ slug }) => slug)).size).toBe(9)
    expect(projects).toHaveLength(9)
    expect(projectInventory.every((project) => project.publicationStatus === 'approved')).toBe(true)
    expect(projectInventory.every((project) => project.title.trim() && project.shortDescription.trim() && project.description.trim().length > 20)).toBe(true)
    expect(projectInventory.every((project) => projectCategories.includes(project.primaryCategory))).toBe(true)
    expect(projectCategories.every((category) => projectInventory.some((project) => project.primaryCategory === category))).toBe(true)
    expect(projectInventory.every((project) => project.caseStudyAvailable && project.caseStudyApprovalStatus === 'approved')).toBe(true)
    expect(projectInventory.every((project) => contentRoutes.has(`/projects/${project.slug}`))).toBe(true)
    expect(projectInventory.some((project) => String(project.slug) === 'howitrain' || project.title === 'HowITrain')).toBe(false)
    expect(projectInventory.every((project) => !Object.hasOwn(project, 'featured'))).toBe(true)
    for (const project of projectInventory) {
      for (const destination of [project.repositoryUrl, project.liveDemoUrl, project.videoUrl, project.researchUrl].filter(
        (destination): destination is string => Boolean(destination),
      )) {
        expect(new URL(destination).protocol).toBe('https:')
      }
    }
  })

  it('keeps all eleven project images local and readable', () => {
    const images = projectInventory.flatMap((project) => [
      project.thumbnail,
      ...(project.secondaryImages ?? []).map(({ src }) => src),
    ])

    expect(images).toHaveLength(11)
    expect(images.every(localAssetExists)).toBe(true)
    const thinkboxCover = projectInventory.find(({ slug }) => slug === 'thinkbox')!.thumbnail
    const imageBytes = readFileSync(path.join(publicDirectory, thinkboxCover.slice(1)))
    expect(createHash('sha256').update(imageBytes).digest('hex')).toBe(
      '1596885475404d5d3b3a6c372c10f4771c184952561279a32bf75fb7e987a5c3',
    )
  })

  it('keeps every published project linked to its approved case-study content', () => {
    expect(Object.keys(caseStudyContent)).toHaveLength(9)
    for (const project of projectInventory) {
      const content = caseStudyContent[project.caseStudyKey]
      expect(content, `${project.slug} has case-study content`).toBeDefined()
      expect(content.approvalStatus).toBe(project.caseStudyApprovalStatus)
      expect(content.title).toBe(project.title)
      expect(content.summary.trim().length).toBeGreaterThan(20)
    }
  })

  it('keeps all three experience records and referenced experience images valid', () => {
    expect(experienceInventory).toHaveLength(3)
    expect(new Set(experienceInventory.map(({ slug }) => slug)).size).toBe(3)
    expect(experienceInventory.every((entry) => entry.status === 'published')).toBe(true)
    for (const entry of experienceInventory) {
      if (entry.image) expect(localAssetExists(entry.image)).toBe(true)
    }
    expect(experienceInventory.find(({ clientProject }) => clientProject === 'HowITrain')?.image).toBe('/experience/howitrain/mobile.webp')
  })

  it('keeps profile owner details and route destinations consistent', () => {
    expect(profile.title).toBe(owner.name)
    expect(profile.introduction.every((paragraph) => paragraph.trim().length > 20)).toBe(true)
    expect(owner.introduction.trim().length).toBeGreaterThan(20)
    expect(navigation).toHaveLength(4)
    expect(new Set(navigation.map(({ href }) => href)).size).toBe(4)
    expect(contentRoutes.size).toBe(13)
    for (const command of commandInventory) {
      if (command.kind === 'internal' && command.destination) {
        expect(internalDestinations.has(command.destination), `${command.id} points to a known internal route`).toBe(true)
      }
      if (command.kind === 'external' && command.destination) {
        expect(new URL(command.destination).protocol).toBe('https:')
      }
    }
  })

  it('keeps exactly 23 commands in the approved group counts', () => {
    expect(commandInventory).toHaveLength(23)
    expect(new Set(commandInventory.map(({ id }) => id)).size).toBe(23)
    expect(commandInventory.filter(({ group }) => group === 'Navigation')).toHaveLength(4)
    expect(commandInventory.filter(({ group }) => group === 'Projects')).toHaveLength(9)
    expect(commandInventory.filter(({ group }) => group === 'Experience')).toHaveLength(3)
    expect(commandInventory.filter(({ group }) => group === 'Quick actions')).toHaveLength(4)
    expect(commandInventory.filter(({ group }) => group === 'Appearance')).toHaveLength(3)
    expect(commandInventory.some(({ label }) => /resume|résumé/i.test(label))).toBe(false)
    expect(commandInventory.some(({ group, label }) => group === 'Projects' && /howitrain/i.test(label))).toBe(false)
    expect(commandInventory.filter(({ group }) => group === 'Experience').map(({ destination }) => destination)).toEqual(
      experienceInventory.map(({ slug }) => `/experience#${slug}`),
    )
    expect(commandInventory.find(({ id }) => id === 'action-github')?.destination).toBe(owner.github)
    expect(commandInventory.find(({ id }) => id === 'action-linkedin')?.destination).toBe(owner.linkedin)
    expect(commandInventory.find(({ id }) => id === 'action-copy-email')?.description).toBe(owner.contact)
  })

  it('keeps the static route set at four workspace pages and nine case studies', () => {
    expect(contentRoutes).toEqual(new Set([
      '/', '/projects', '/experience', '/about',
      ...projectInventory.map(({ slug }) => `/projects/${slug}`),
    ]))
  })
})
