import type { CaseStudySection } from '@/lib/case-study-content'

export function CaseStudyToc({ sections }: { sections: readonly CaseStudySection[] }) {
  return <nav className="case-study-toc" aria-label="On this page">
    <p>On this page</p>
    <ol>{sections.map((section) => <li key={section.id}>
      <a href={`#${section.id}`}>{section.heading}</a>
    </li>)}</ol>
  </nav>
}
