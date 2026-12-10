'use client'

import Link from 'next/link'
import { useState, useSyncExternalStore } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react'
import { caseStudyHref, projectCategories, projects, type Project, type ProjectCategory } from '@/lib/portfolio-data'
import { searchProjects } from '@/lib/project-search'
import { ResponsiveProjectImage } from '@/components/responsive-project-image'
import { projectLibraryImageSizes } from '@/lib/responsive-images'

function subscribeToLocation(callback: () => void) {
  window.addEventListener('popstate', callback)
  return () => window.removeEventListener('popstate', callback)
}

function getLocationSearch() {
  return window.location.search
}

function getServerSearch() {
  return ''
}

function categoriesFromSearch(search: string) {
  return new URLSearchParams(search).getAll('category').filter(
    (category): category is ProjectCategory => projectCategories.includes(category as ProjectCategory),
  )
}

function ProjectRow({ project, priority }: { project: Project; priority: boolean }) {
  const studyUrl = caseStudyHref(project) ?? `/projects/${project.slug}`
  const destinations = [
    ...(project.slug === 'starwave' ? [{ label: 'Watch demo', href: project.videoUrl }] : []),
    { label: 'Source', href: project.repositoryUrl },
    { label: project.slug === 'starwave' ? 'Live demo · browse only' : 'Live demo', href: project.liveDemoUrl },
    ...(project.slug === 'starwave' ? [] : [{ label: 'Watch demo', href: project.videoUrl }]),
  ].filter((destination): destination is { label: string; href: string } => Boolean(destination.href))

  return <article className="library-project-row">
    <Link className="library-project-main" href={studyUrl}>
      <div className="library-thumbnail"><ResponsiveProjectImage src={project.thumbnail} alt={project.thumbnailAlt} width={project.thumbnailWidth} height={project.thumbnailHeight} priority={priority} sizes={projectLibraryImageSizes} /></div>
      <div className="library-project-copy">
        <div className="library-project-title"><h3>{project.title}</h3><ArrowRight size={15} aria-hidden="true" /></div>
        <p>{project.shortDescription}</p>
        <span className="library-project-category">{project.primaryCategory}</span>
        <ul className="library-capabilities" aria-label={`${project.title} technologies`}>
          {project.technologies.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </Link>
    <div className="library-project-actions">
      <Link className="case-study-availability" href={studyUrl}>Case study</Link>
      {destinations.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>)}
    </div>
  </article>
}

export function ProjectsLibraryPage() {
  const pathname = usePathname()
  const router = useRouter()
  const locationSearch = useSyncExternalStore(subscribeToLocation, getLocationSearch, getServerSearch)
  const [categoryOverride, setCategoryOverride] = useState<ProjectCategory[] | null>(null)
  const [query, setQuery] = useState('')
  const selectedCategories = categoryOverride ?? categoriesFromSearch(locationSearch)

  const filtered = searchProjects(projects, query, selectedCategories)

  function setCategories(next: string[]) {
    const params = new URLSearchParams(window.location.search)
    params.delete('category')
    next.forEach((category) => params.append('category', category))
    const search = params.toString()
    setCategoryOverride(next as ProjectCategory[])
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false })
  }

  return <main className="content-wrap projects-page">
    <header className="projects-intro">
      <p className="section-kicker">A working collection</p>
      <h1>Projects</h1>
      <p className="route-description">Browse my applications, data projects and research by area or technology.</p>
      <p className="projects-total">{projects.length} projects</p>
    </header>

    <section className="project-library" aria-label="Project library">
      <div className="project-library-controls">
        <div className="project-search"><Search size={17} aria-hidden="true" /><label htmlFor="project-search-input" className="sr-only">Search projects</label><input id="project-search-input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects…" /><button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Clear search" disabled={!query}><X size={15} aria-hidden="true" /></button></div>
        <div className="project-filter-group" role="group" aria-label="Filter by primary category">
          <button type="button" className={`project-filter${selectedCategories.length === 0 ? ' active' : ''}`} aria-pressed={selectedCategories.length === 0} onClick={() => setCategories([])}>All projects <span>{projects.length}</span></button>
          {projectCategories.map((category) => {
            const count = projects.filter((project) => project.primaryCategory === category).length
            if (!count) return null
            const active = selectedCategories.includes(category)
            return <button type="button" key={category} className={`project-filter${active ? ' active' : ''}`} aria-pressed={active} onClick={() => setCategories(active ? selectedCategories.filter((item) => item !== category) : [...selectedCategories, category])}>{category} <span>{count}</span></button>
          })}
        </div>
      </div>

      <p className="project-results-count" aria-live="polite">Showing {filtered.length} of {projects.length} projects</p>
      {filtered.length ? <div className="library-project-list">{filtered.map((project, index) => <ProjectRow key={project.id} project={project} priority={index === 0} />)}</div> : <div className="project-empty-state"><p>No projects match those filters.</p><button type="button" onClick={() => { setQuery(''); setCategories([]) }}>Clear search and filters</button></div>}
    </section>
  </main>
}
