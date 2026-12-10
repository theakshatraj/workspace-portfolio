import { ExperiencePageContent } from '@/components/experience-page-content'
import { createPageMetadata } from '@/lib/site-metadata'

export const metadata = createPageMetadata({
  title: 'Experience | Akshat Raj',
  description: "Akshat Raj’s engineering work on fitness commerce for HowITrain, media processing at Persist Ventures and educational software at Daira Edtech.",
  pathname: '/experience',
})

export default function ExperiencePage() {
  return <ExperiencePageContent />
}
