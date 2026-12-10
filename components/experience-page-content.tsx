import { access } from 'node:fs/promises'
import path from 'node:path'
import { ArrowUpRight } from 'lucide-react'
import { experienceInventory } from '@/lib/experience-data'
import { WorkspaceShell } from '@/components/workspace-shell'
import { CaseStudyLightbox } from '@/components/case-study-lightbox'
import { owner } from '@/lib/workspace-data'

async function hasPublicImage(src?: string) {
  if (!src || !src.startsWith('/')) return false
  try {
    await access(path.join(process.cwd(), 'public', src.slice(1)))
    return true
  } catch {
    return false
  }
}

export async function ExperiencePageContent() {
  const freelanceEntry = experienceInventory.find((entry) => entry.slug === 'freelance-developer')
  const publicImageAvailable = await hasPublicImage(freelanceEntry?.image)
  const entries = experienceInventory.filter((entry) => entry.status === 'published').sort((a, b) => a.order - b.order)

  return <WorkspaceShell><main className="content-wrap profile-page experience-page">
    <header className="page-intro"><p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />Professional background</p><h1>Experience</h1><p className="route-description">My work on fitness commerce, media processing and educational software.</p></header>
    <section className="experience-list" aria-label="Professional experience">
      {entries.map((entry) => <article id={entry.slug} tabIndex={-1} aria-labelledby={`${entry.slug}-title`} className={`experience-entry${entry.slug === 'freelance-developer' && publicImageAvailable ? ' has-preview' : ''}`} key={entry.slug}>
        <div className="experience-meta"><p className="experience-period">{entry.period}</p><p>{entry.location}</p></div>
        <div className="experience-body"><div className="experience-details"><div className="experience-heading"><div><h2 id={`${entry.slug}-title`}>{entry.organization}</h2><p className="experience-role">{entry.role}</p></div>{entry.slug === 'freelance-developer' && <span className="experience-status">In development</span>}</div>
          {entry.clientProject && <p className="client-project-label">Client project · {entry.clientProject}</p>}
          <p className="experience-overview">{entry.overview}</p>
          <ul className="contribution-list">{entry.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
          {entry.technologies.length > 0 && <p className="experience-tech"><span className="sr-only">Technologies: </span>{entry.technologies.join(' · ')}</p>}
          {entry.website && <a className="text-link experience-website" href={entry.website} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
        </div>{entry.slug === 'freelance-developer' && publicImageAvailable && entry.image && <figure className="client-preview"><CaseStudyLightbox image={{ src: entry.image, alt: entry.imageAlt ?? 'HowITrain mobile landing page.', caption: 'HowITrain mobile landing page.', width: 363, height: 793 }} /><figcaption>HowITrain · In development</figcaption></figure>}</div>
      </article>)}
    </section>
    <section className="education-section" id="education" tabIndex={-1} aria-labelledby="education-title"><div><p className="section-kicker">Education</p><h2 id="education-title">{owner.institution.split(',')[0]}</h2><p>{owner.education} · Chennai, India</p></div><span className="education-years">{owner.years}</span></section>
  </main></WorkspaceShell>
}
