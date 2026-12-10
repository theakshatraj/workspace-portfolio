import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CaseStudyPage } from '@/components/case-study-page'
import { JsonLd } from '@/components/json-ld'
import { WorkspaceShell } from '@/components/workspace-shell'
import { caseStudyContent } from '@/lib/case-study-content'
import { isCaseStudyAvailable, projectInventory, type Project } from '@/lib/portfolio-data'
import { createPageMetadata } from '@/lib/site-metadata'
import { createCaseStudyStructuredData } from '@/lib/structured-data'
import type { CaseStudyContent } from '@/lib/case-study-content'

export const dynamicParams = false

type RouteParams = { slug: string }

function resolveCaseStudy(slug: string): { project: Project; content: CaseStudyContent } | undefined {
  const project = projectInventory.find((candidate) => candidate.slug === slug)
  if (!project?.caseStudyKey || !isCaseStudyAvailable(project)) return undefined

  const content = caseStudyContent[project.caseStudyKey]
  if (!content || content.approvalStatus !== project.caseStudyApprovalStatus) return undefined
  return { project, content }
}

export function generateStaticParams(): RouteParams[] {
  const approvedOrPreviewRoutes = projectInventory.flatMap((project) => {
    if (!project.caseStudyKey || !isCaseStudyAvailable(project)) return []
    const content = caseStudyContent[project.caseStudyKey]
    if (!content || content.approvalStatus !== project.caseStudyApprovalStatus) return []
    return [{ slug: project.slug }]
  })

  // Next static export requires one generated param; this reserved non-project slug renders notFound().
  return approvedOrPreviewRoutes.length ? approvedOrPreviewRoutes : [{ slug: '__no-approved-case-studies__' }]
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { slug } = await params
  const resolved = resolveCaseStudy(slug)
  if (!resolved) {
    return createPageMetadata({
      title: 'Project not found | Akshat Raj',
      description: 'The requested project could not be found.',
      pathname: `/projects/${slug}`,
      imagePath: null,
      indexable: false,
    })
  }

  return createPageMetadata({
    title: `${resolved.content.title} — Case Study | Akshat Raj`,
    description: resolved.content.summary,
    pathname: `/projects/${resolved.project.slug}`,
    imagePath: `/og/projects/${resolved.project.slug}.png`,
    imageAlt: `${resolved.project.title} project case study preview`,
    openGraphType: 'article',
    indexable: resolved.content.approvalStatus === 'approved',
  })
}

export default async function ProjectCaseStudyRoute({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params
  const resolved = resolveCaseStudy(slug)
  if (!resolved) notFound()

  return <>
    <JsonLd data={createCaseStudyStructuredData(resolved.project, resolved.content)} />
    <WorkspaceShell projectTitle={resolved.project.title}>
      <CaseStudyPage project={resolved.project} content={resolved.content} />
    </WorkspaceShell>
  </>
}
