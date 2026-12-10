import type { Project, ProjectCategory } from '@/lib/portfolio-data'

function searchableText(project: Project) {
  return [
    project.title,
    project.shortDescription,
    project.description,
    project.primaryCategory,
    ...project.secondaryCategories,
    ...project.technologies,
  ].join(' ').toLocaleLowerCase()
}

export function searchProjects(
  projects: Project[],
  query: string,
  selectedCategories: readonly ProjectCategory[] = [],
) {
  const normalizedQuery = query.trim().toLocaleLowerCase()

  return projects.filter((project) => {
    const categoryMatches = selectedCategories.length === 0 || selectedCategories.includes(project.primaryCategory)
    return categoryMatches && (!normalizedQuery || searchableText(project).includes(normalizedQuery))
  })
}
