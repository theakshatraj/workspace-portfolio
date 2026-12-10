import { AboutPageContent } from '@/components/about-page-content'
import { createPageMetadata } from '@/lib/site-metadata'

export const metadata = createPageMetadata({
  title: 'About | Akshat Raj',
  description: "Meet Akshat Raj, a software engineer working across backend development, full-stack applications and applied AI.",
  pathname: '/about',
})

export default function AboutPage() {
  return <AboutPageContent />
}
