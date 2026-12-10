import { ArrowUpRight, Mail, UserRound } from 'lucide-react'
import { profile } from '@/lib/profile-data'
import { WorkspaceShell } from '@/components/workspace-shell'
import { owner } from '@/lib/workspace-data'

export async function AboutPageContent() {
  const data = profile

  return <WorkspaceShell><main className="content-wrap profile-page about-page">
    <header className="page-intro"><p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />Personal background</p><h1>A little about me.</h1></header>
    <section className="about-introduction" aria-label="Introduction">{data.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
    <section className="about-section capability-section" aria-labelledby="capabilities-title"><div className="section-heading"><div><p className="section-kicker">Tools and interests</p><h2 id="capabilities-title">What I work with</h2></div></div><div className="capability-grid">{data.capabilities.map((group) => <article className="capability-group" key={group.name}><h3>{group.name}</h3><p>{group.description}</p><ul>{group.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul></article>)}</div></section>
    <section className="about-section approach-section" aria-labelledby="approach-title"><div className="section-heading"><div><p className="section-kicker">Working principles</p><h2 id="approach-title">How I approach building</h2></div></div><div className="principle-list">{data.principles.map((principle) => <article key={principle.title}><h3>{principle.title}</h3><p>{principle.description}</p></article>)}</div></section>
    <section className="about-section achievement-section" aria-labelledby="achievements-title"><div className="section-heading"><div><p className="section-kicker">A few milestones</p><h2 id="achievements-title">Achievements</h2></div></div><ul className="achievement-list">{data.achievements.map((achievement) => <li key={achievement.name}><span>{achievement.name}</span><span>{achievement.detail}</span></li>)}</ul></section>
    <section className="about-section contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title"><div><p className="section-kicker">Get in touch</p><h2 id="contact-title">Let&apos;s connect.</h2><p>Email me about an engineering role, a freelance project or a collaboration. You can also find me on GitHub and LinkedIn.</p></div><div className="contact-actions"><a className="contact-link" href={`mailto:${owner.contact}`}><Mail size={16} aria-hidden="true" />{owner.contact}</a><a className="contact-link" href={owner.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>{owner.linkedin && <a className="contact-link" href={owner.linkedin} target="_blank" rel="noopener noreferrer"><UserRound size={16} aria-hidden="true" />LinkedIn <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}</div></section>
  </main></WorkspaceShell>
}
