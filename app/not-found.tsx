import Link from 'next/link'
import { WorkspaceShell } from '@/components/workspace-shell'
import { createPageMetadata } from '@/lib/site-metadata'

export const metadata = createPageMetadata({
  title: 'Page not found | Akshat Raj',
  description: 'The requested page could not be found.',
  pathname: '/404',
  imagePath: null,
  indexable: false,
})

export default function NotFound() {
  return <WorkspaceShell>
    <main className="content-wrap">
      <p className="section-kicker">Not found</p>
      <h1>Page not found</h1>
      <p className="route-description">This page couldn&apos;t be found.</p>
      <Link href="/">Return to overview</Link>
    </main>
  </WorkspaceShell>
}
