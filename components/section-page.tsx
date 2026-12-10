import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export function SectionPage({ title, description }: { title: string; description: string }) {
  return <main className="content-wrap route-shell"><p className="section-kicker">Personal workspace</p><h1>{title}</h1><p className="route-description">{description}</p><p className="route-note">This section is taking shape. Check back as the workspace grows.</p><Link className="text-link back-link" href="/"><ArrowLeft size={15} /> Back to overview</Link></main>
}
