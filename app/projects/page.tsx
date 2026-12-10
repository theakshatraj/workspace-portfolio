import { preload } from 'react-dom'
import { ProjectsLibraryPage } from '@/components/projects-library-page'
import { WorkspaceShell } from '@/components/workspace-shell'
import { projectInventory, projects } from '@/lib/portfolio-data'
import { projectLibraryImageSizes, responsiveWebpSrcSet } from '@/lib/responsive-images'
import { createPageMetadata } from '@/lib/site-metadata'

export const metadata = createPageMetadata({
  title: 'Projects | Akshat Raj',
  description: `Browse ${projectInventory.length} projects by Akshat Raj, including a personal cloud drive, a video-to-GIF tool and historical data dashboards.`,
  pathname: '/projects',
})

export default function ProjectsPage() {
  preload(projects[0].thumbnail, {
    as: 'image',
    fetchPriority: 'high',
    imageSrcSet: responsiveWebpSrcSet(projects[0].thumbnail, projects[0].thumbnailWidth),
    imageSizes: projectLibraryImageSizes,
  })
  return <WorkspaceShell><ProjectsLibraryPage /></WorkspaceShell>
}
