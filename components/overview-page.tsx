'use client'

import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, MoveUpRight, Code2, Database, Gauge, Layers3, SearchCode, Sparkles } from 'lucide-react'
import { projects } from '@/lib/portfolio-data'
import { ContactLink } from '@/components/contact-link'
import { owner } from '@/lib/workspace-data'

const overviewGroups = [
  { label: 'Applied AI', categories: ['Applied AI'], icon: Sparkles },
  { label: 'Data & Reliability', categories: ['Data Engineering', 'Reliability Engineering'], icon: Database },
  { label: 'Full-stack Development', categories: ['Full-stack Development'], icon: Layers3 },
  { label: 'Backend Engineering', categories: ['Backend Engineering'], icon: Code2 },
  { label: 'Frontend Engineering', categories: ['Frontend Engineering'], icon: Gauge },
  { label: 'Research & ML', categories: ['Research & ML'], icon: SearchCode },
]

function categoryHref(categories: string[]) {
  const query = new URLSearchParams()
  categories.forEach((category) => query.append('category', category))
  return `/projects?${query.toString()}`
}

export function OverviewPage() {
  return <main className="content-wrap">
    <section className="intro-section" aria-labelledby="intro-title">
      <p className="eyebrow"><span className="eyebrow-dot" />{owner.role}</p>
      <h1 id="intro-title">Hey, I&apos;m Akshat<span className="accent-period">.</span></h1>
      <p className="intro-lede">{owner.positioning}</p>
      <p className="intro-detail">{owner.introduction}</p>
      <p className="intro-proof">My work includes building access controls and payment flows for HowITrain, a fitness commerce platform.</p>
      <div className="intro-actions"><a className="primary-link" href="#projects">Explore projects <ArrowDownRight size={16} aria-hidden="true" /></a><Link className="text-link" href="/experience">View experience <ArrowRight size={15} aria-hidden="true" /></Link><ContactLink className="text-link intro-contact" aria-haspopup="dialog">Contact</ContactLink><a className="text-link" href={owner.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></div>
    </section>

    <section id="projects" className="work-section overview-projects" aria-labelledby="work-title">
      <div className="section-heading"><div><p className="section-kicker">Applications, data projects and research</p><h2 id="work-title">Projects <span className="project-total">{projects.length}</span></h2></div><Link href="/projects" prefetch={false} className="subtle-link">View all projects <ArrowRight size={15} aria-hidden="true" /></Link></div>
      <nav className="overview-category-list" aria-label="Browse project categories">
        {overviewGroups.map((group) => {
          const matches = projects.filter((project) => group.categories.includes(project.primaryCategory))
          if (!matches.length) return null
          const Icon = group.icon
          return <Link className="overview-category-row" key={group.label} href={categoryHref(group.categories)} prefetch={false}>
            <span className="overview-category-icon"><Icon size={16} aria-hidden="true" /></span>
            <span className="overview-category-name">{group.label}</span>
            <span className="overview-category-projects">{matches.map((project) => project.title).join(', ')}</span>
            <span className="overview-category-count">{matches.length}</span>
            <ArrowRight className="overview-category-arrow" size={15} aria-hidden="true" />
          </Link>
        })}
      </nav>
    </section>

    <section className="working-section" aria-labelledby="working-title">
      <div className="section-heading compact-heading"><div><p className="section-kicker">Engineering approach</p><h2 id="working-title">How I work</h2></div></div>
      <div className="working-notes"><article><span className="note-mark">01</span><div><h3>Build useful products</h3><p>Start with the workflow people need, then design the interface around it.</p></div></article><article><span className="note-mark">02</span><div><h3>Design reliable systems</h3><p>Plan for incomplete data and for individual steps to fail.</p></div></article><article><span className="note-mark">03</span><div><h3>Explore applied AI</h3><p>Use AI for a specific task and plan for outputs the rest of the system can’t use.</p></div></article></div>
    </section>

    <section className="background-section" aria-labelledby="background-title">
      <div className="background-label"><p className="section-kicker">Education</p><h2 id="background-title">Background</h2></div>
      <div className="education-block"><div><h3>{owner.education}</h3><p>{owner.institution}</p></div><span className="education-years">{owner.years}</span><Link href="/experience#education" className="education-link" aria-label="View education details"><MoveUpRight size={16} aria-hidden="true" /></Link></div>
    </section>

    <footer className="site-footer"><span>© {owner.name}</span><a href={owner.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></footer>
  </main>
}
