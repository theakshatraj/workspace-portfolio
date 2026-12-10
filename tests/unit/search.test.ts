import { describe, expect, it } from 'vitest'
import { commandInventory, searchCommands } from '@/lib/command-inventory'
import { projects } from '@/lib/portfolio-data'
import { searchProjects } from '@/lib/project-search'

describe('project library substring search and category filtering', () => {
  it('returns all projects for an empty or whitespace-only query', () => {
    expect(searchProjects(projects, '')).toEqual(projects)
    expect(searchProjects(projects, '   \t  ')).toEqual(projects)
  })

  it('matches project titles and technologies without case sensitivity', () => {
    expect(searchProjects(projects, 'tHiNkBoX').map(({ slug }) => slug)).toEqual(['thinkbox'])
    expect(searchProjects(projects, 'spring boot').map(({ slug }) => slug)).toEqual(['github-repository-searcher'])
  })

  it('uses the existing trimmed substring behavior across descriptions and categories', () => {
    expect(searchProjects(projects, ' forecast ').map(({ slug }) => slug)).toContain('gridbricks')
    expect(searchProjects(projects, 'wind forecast')).toEqual([])
    expect(searchProjects(projects, '   applied ai   ').length).toBeGreaterThan(0)
    expect(searchProjects(projects, 'coastal renewable energy')).toEqual([])
  })

  it('applies category filtering and combines it with the query', () => {
    expect(searchProjects(projects, '', ['Data Engineering']).map(({ slug }) => slug)).toEqual(['gridbricks'])
    expect(searchProjects(projects, 'forecast', ['Data Engineering']).map(({ slug }) => slug)).toEqual(['gridbricks'])
    expect(searchProjects(projects, 'forecast', ['Frontend Engineering'])).toEqual([])
    expect(searchProjects(projects, 'forecast', ['Data Engineering', 'Frontend Engineering']).map(({ slug }) => slug)).toEqual(['gridbricks'])
  })

  it('supports reset by clearing both query and selected categories', () => {
    expect(searchProjects(projects, '', [])).toEqual(projects)
  })
})

describe('command palette inventory search', () => {
  it('returns the original ordered inventory for empty and whitespace queries', () => {
    expect(searchCommands(commandInventory, '')).toEqual(commandInventory)
    expect(searchCommands(commandInventory, '  \n  ')).toEqual(commandInventory)
  })

  it.each([
    ['React', 'MemeGIF Studio'],
    ['Python', 'E-commerce Product Recommender'],
    ['Spring Boot', 'GitHub Repository Searcher'],
    ['Wind forecast', 'Gridbricks'],
    ['Cloud storage', 'Thinkbox'],
    ['HowITrain', 'HowITrain'],
    ['GitHub', 'Open GitHub profile'],
    ['Dark', 'Dark theme'],
  ])('finds the expected inventory entry for %s', (query, expectedLabel) => {
    expect(searchCommands(commandInventory, query).map(({ label }) => label)).toContain(expectedLabel)
  })

  it('requires every term, ranks exact titles first, and preserves stable tie ordering', () => {
    expect(searchCommands(commandInventory, 'dark theme')[0]?.label).toBe('Dark theme')
    expect(searchCommands(commandInventory, 'spring boot')).toHaveLength(1)
    const first = searchCommands(commandInventory, 'React').map(({ id }) => id)
    const second = searchCommands(commandInventory, 'React').map(({ id }) => id)
    expect(second).toEqual(first)
    expect(new Set(first).size).toBe(first.length)
  })

  it('handles category, quick-action keywords, no matches, and long queries', () => {
    expect(searchCommands(commandInventory, 'appearance')).toHaveLength(3)
    expect(searchCommands(commandInventory, 'contact email').map(({ id }) => id)).toContain('action-contact')
    expect(searchCommands(commandInventory, 'nothing matches this phrase')).toEqual([])
    expect(searchCommands(commandInventory, 'x'.repeat(1000))).toEqual([])
  })
})
