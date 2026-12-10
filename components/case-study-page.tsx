import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { CaseStudyLightbox } from '@/components/case-study-lightbox'
import { CaseStudyToc } from '@/components/case-study-toc'
import { ResponsiveProjectImage } from '@/components/responsive-project-image'
import type { CaseStudyContent } from '@/lib/case-study-content'
import type { Project } from '@/lib/portfolio-data'

function ProjectActions({ project }: { project: Project }) {
  const actions = [
    ...(project.slug === 'starwave' ? [{ label: 'Watch demo', href: project.videoUrl }] : []),
    { label: 'View source', href: project.repositoryUrl },
    { label: 'Live demo', href: project.liveDemoUrl },
    ...(project.slug === 'starwave' ? [] : [{ label: 'Watch demo', href: project.videoUrl }]),
    { label: 'API documentation', href: project.researchUrl },
  ].filter((action): action is { label: string; href: string } => Boolean(action.href))

  if (!actions.length) return null

  return <nav className="case-study-actions" aria-label="Project resources">
    {actions.map((action) => <a key={action.label} href={action.href} target="_blank" rel="noopener noreferrer">
      {action.label}<ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
    </a>)}
  </nav>
}

function ProjectMetadata({ project }: { project: Project }) {
  const metadata = [
    { label: 'Context', value: project.context },
    { label: 'Role', value: project.role },
    { label: 'Technical focus', value: [project.primaryCategory, ...project.secondaryCategories].join(' · ') },
    { label: 'Technology', value: project.technologies.join(' · ') || undefined },
    { label: 'Date', value: project.projectDate },
    { label: 'Status', value: project.projectStatus },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value))

  return <dl className="case-study-metadata">
    {metadata.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
  </dl>
}

export function CaseStudyPage({ project, content }: { project: Project; content: CaseStudyContent; previewMode?: boolean }) {
  const hasContents = content.sections.length >= 4
  const gallery = project.secondaryImages ?? []

  return <main className="content-wrap case-study-page">
    <div className="case-study-back-row"><Link href="/projects" prefetch={false} className="case-study-back"><ArrowLeft size={15} aria-hidden="true" />Back to projects</Link></div>

    <header className="case-study-header">
      <p className="section-kicker">{project.primaryCategory}</p>
      <h1>{content.title}</h1>
      <p className="case-study-summary">{content.summary}</p>
      {project.slug === 'starwave' && <p className="case-study-safety-note">This early demo stores passwords in plaintext. Watch the walkthrough to explore it, and avoid creating an account or entering personal information.</p>}
      <ProjectActions project={project} />
      <ProjectMetadata project={project} />
    </header>

    <figure className={`case-study-cover${project.thumbnailHeight / project.thumbnailWidth > 0.85 ? ' case-study-cover-contained' : ''}`}>
      <CaseStudyLightbox image={{ src: project.thumbnail, alt: project.thumbnailAlt, caption: project.thumbnailCaption, width: project.thumbnailWidth, height: project.thumbnailHeight }}>
        <ResponsiveProjectImage src={project.thumbnail} alt={project.thumbnailAlt} width={project.thumbnailWidth} height={project.thumbnailHeight} priority sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1200px) calc(100vw - 290px), 1000px" />
      </CaseStudyLightbox>
      <figcaption>{project.thumbnailCaption}</figcaption>
    </figure>

    <div className={`case-study-layout${hasContents ? ' has-toc' : ''}`}>
      {hasContents && <CaseStudyToc sections={content.sections} />}
      <article className="case-study-article">
        <p className="case-study-introduction">{content.introduction}</p>
        {content.sections.map((section) => <section className="case-study-section" id={section.id} key={section.id} aria-labelledby={`${section.id}-heading`}>
          <p className="case-study-section-kind">{section.kind.replaceAll('-', ' ')}</p>
          <h2 id={`${section.id}-heading`}>{section.heading}</h2>
          {section.paragraphs.filter(Boolean).map((paragraph, index) => <p key={`${section.id}-paragraph-${index}`}>{paragraph}</p>)}
          {section.bullets?.length ? <ul>{section.bullets.filter(Boolean).map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
        </section>)}
        {gallery.length > 0 && <section className="case-study-gallery" aria-labelledby="gallery-heading">
          <h2 id="gallery-heading">Additional screenshots</h2>
          <div className="case-study-gallery-grid">{gallery.map((image) => <figure key={image.src}>
            <CaseStudyLightbox image={image} />
            <figcaption>{image.caption}</figcaption>
          </figure>)}</div>
        </section>}
      </article>
    </div>

    <footer className="case-study-footer">
      <Link href="/projects" prefetch={false} className="case-study-back"><ArrowLeft size={15} aria-hidden="true" />Back to all projects</Link>
      <span>Explore the complete <Link href="/projects" prefetch={false}>project library <ArrowRight size={14} aria-hidden="true" /></Link></span>
    </footer>
  </main>
}
