export type CaseStudyKey =
  | 'memegif-studio'
  | 'ecommerce-product-recommender'
  | 'gridbricks'
  | 'coldstart'
  | 'thinkbox'
  | 'starwave'
  | 'github-repository-searcher'
  | 'fintrack'
  | 'learning-based-uav-navigation'

export type CaseStudyApprovalStatus = 'provisional' | 'approved'
export type ProjectCategory =
  | 'Applied AI'
  | 'Data Engineering'
  | 'Reliability Engineering'
  | 'Full-stack Development'
  | 'Backend Engineering'
  | 'Frontend Engineering'
  | 'Research & ML'

export type Project = {
  id: string
  slug: CaseStudyKey
  title: string
  shortDescription: string
  description: string
  primaryCategory: ProjectCategory
  secondaryCategories: string[]
  technologies: string[]
  thumbnail: string
  thumbnailAlt: string
  thumbnailCaption: string
  thumbnailWidth: number
  thumbnailHeight: number
  secondaryImages?: { src: string; alt: string; caption: string; width: number; height: number }[]
  repositoryUrl?: string
  liveDemoUrl?: string
  videoUrl?: string
  researchUrl?: string
  context: string
  role?: string
  projectDate?: string
  projectStatus?: string
  publicationStatus: 'provisional' | 'approved'
  caseStudyAvailable: true
  caseStudyKey: CaseStudyKey
  caseStudyApprovalStatus: CaseStudyApprovalStatus
}

export function isCaseStudyAvailable(project: Project) {
  return project.caseStudyAvailable && project.publicationStatus === 'approved' && project.caseStudyApprovalStatus === 'approved'
}

export function caseStudyHref(project: Project) {
  return isCaseStudyAvailable(project) ? `/projects/${project.slug}` : undefined
}

export const projectInventory: Project[] = [
  {
    id: 'memegif-studio', slug: 'memegif-studio', title: 'MemeGIF Studio',
    shortDescription: "An AI-assisted tool that uses a prompt and video transcript to select moments and render them as captioned GIFs.",
    description: "Turn a video into captioned, downloadable GIFs with a prompt.",
    primaryCategory: 'Applied AI', secondaryCategories: ['Full-stack Development', 'Media Engineering'],
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'FFmpeg', 'OpenRouter API'],
    thumbnail: '/projects/memegif-studio/cover.webp', thumbnailAlt: 'MemeGIF Studio results interface showing three generated captioned GIFs', thumbnailCaption: 'Generated GIF results with captions and download actions.', thumbnailWidth: 1765, thumbnailHeight: 901,
    repositoryUrl: 'https://github.com/theakshatraj/ai-gif-generator', liveDemoUrl: 'https://ai-gif-generator.vercel.app/', videoUrl: 'https://www.youtube.com/watch?v=gUuDciOe4u0&t=3s',
    context: 'Personal project', projectDate: 'July 2025', publicationStatus: 'approved', caseStudyAvailable: true, caseStudyKey: 'memegif-studio', caseStudyApprovalStatus: 'approved',
  },
  {
    id: 'ecommerce-product-recommender', slug: 'ecommerce-product-recommender', title: 'E-commerce Product Recommender',
    shortDescription: "This hybrid recommender combines similar products with patterns in user interactions and falls back to popular items when history is sparse.",
    description: "Discover products ranked by catalog similarity and shopper activity.",
    primaryCategory: 'Applied AI', secondaryCategories: ['Machine Learning', 'Full-stack Development'],
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'SQLAlchemy', 'Scikit-learn', 'OpenAI API', 'Alembic', 'Docker'],
    thumbnail: '/projects/ecommerce-product-recommender/cover.webp', thumbnailAlt: 'Personalized product recommendations interface', thumbnailCaption: 'Personalized recommendations from the sample product catalog.', thumbnailWidth: 2048, thumbnailHeight: 1152,
    secondaryImages: [{ src: '/projects/ecommerce-product-recommender/catalog.webp', alt: 'Product catalog interface used to browse the recommender system inventory', caption: 'The product catalog used as the starting point for discovery.', width: 2048, height: 1152 }],
    repositoryUrl: 'https://github.com/theakshatraj/product-recommender', context: 'Recommendation-system project using sample product and interaction data.', publicationStatus: 'approved', caseStudyAvailable: true, caseStudyKey: 'ecommerce-product-recommender', caseStudyApprovalStatus: 'approved',
  },
  {
    id: 'gridbricks', slug: 'gridbricks', title: 'Gridbricks',
    shortDescription: "A historical analysis tool that compares forecasts available at a day-ahead cutoff with actual wind generation.",
    description: "Compare historical forecasts with actual wind generation.",
    primaryCategory: 'Data Engineering', secondaryCategories: ['Analytics', 'Backend Engineering'],
    technologies: ['Python', 'FastAPI', 'React', 'Vite', 'Recharts', 'Parquet', 'Docker'],
    thumbnail: '/projects/gridbricks/cover.webp', thumbnailAlt: 'Gridbricks historical wind forecast decision dashboard', thumbnailCaption: 'Historical wind forecast and generation decision-support dashboard.', thumbnailWidth: 1902, thumbnailHeight: 907,
    repositoryUrl: 'https://github.com/theakshatraj/kjhwr', liveDemoUrl: 'https://gridbricks-three.vercel.app/', videoUrl: 'https://www.youtube.com/watch?v=1Q9Vn3ZTlQM',
    context: 'Analysis of historical wind-generation decisions.', publicationStatus: 'approved', caseStudyAvailable: true, caseStudyKey: 'gridbricks', caseStudyApprovalStatus: 'approved',
  },
  {
    id: 'coldstart', slug: 'coldstart', title: 'ColdStart',
    shortDescription: "A reliability dashboard that compares error rates, failed requests and latency with a historical baseline.",
    description: "See which services deteriorated across two historical reporting periods.",
    primaryCategory: 'Reliability Engineering', secondaryCategories: ['Analytics', 'Full-stack Development'],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'Lucide React', 'Express', 'Node.js'],
    thumbnail: '/projects/coldstart/cover.webp', thumbnailAlt: 'ColdStart operations overview showing historical service reliability indicators', thumbnailCaption: 'Historical service reliability overview with comparative indicators.', thumbnailWidth: 1901, thumbnailHeight: 905,
    repositoryUrl: 'https://github.com/theakshatraj/coldstart', liveDemoUrl: 'https://coldstart-048d.onrender.com/',
    context: 'Historical reliability analysis using two seven-day comparison windows.', publicationStatus: 'approved', caseStudyAvailable: true, caseStudyKey: 'coldstart', caseStudyApprovalStatus: 'approved',
  },
  {
    id: 'thinkbox', slug: 'thinkbox', title: 'Thinkbox',
    shortDescription: "A personal cloud storage app for uploading, finding, organizing and sharing files.",
    description: "Store, find and share personal files from one dashboard.",
    primaryCategory: 'Full-stack Development', secondaryCategories: ['Backend Engineering'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Appwrite', 'Tailwind CSS'],
    thumbnail: '/projects/thinkbox/cover.webp', thumbnailAlt: 'Thinkbox dashboard showing storage usage by file category', thumbnailCaption: 'Storage usage by category and recently uploaded files.', thumbnailWidth: 1843, thumbnailHeight: 917,
    repositoryUrl: 'https://github.com/theakshatraj/thinkbox', liveDemoUrl: 'https://thinkbox-drive.vercel.app/',
    context: 'Personal cloud storage and file management.', publicationStatus: 'approved', caseStudyAvailable: true, caseStudyKey: 'thinkbox', caseStudyApprovalStatus: 'approved',
  },
  {
    id: 'starwave', slug: 'starwave', title: 'StarWave',
    shortDescription: "A platform for brands to discover creators, save profiles and manage events and bookings.",
    description: "Browse creator profiles and manage brand collaborations.",
    primaryCategory: 'Full-stack Development', secondaryCategories: ['Web Development'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap 5', 'Node.js', 'Express', 'MySQL', 'Cloudinary', 'Nodemailer'],
    thumbnail: '/projects/starwave/cover.webp', thumbnailAlt: 'StarWave landing page for brands and influencers', thumbnailCaption: 'The landing page for brands and creators.', thumbnailWidth: 1917, thumbnailHeight: 912,
    liveDemoUrl: 'https://starwave-48dr.onrender.com/', videoUrl: 'https://www.youtube.com/watch?v=raAGs1JHG-0&t=279s',
    context: 'My first full-stack project.', projectStatus: 'Early demo', publicationStatus: 'approved', caseStudyAvailable: true, caseStudyKey: 'starwave', caseStudyApprovalStatus: 'approved',
  },
  {
    id: 'github-repository-searcher', slug: 'github-repository-searcher', title: 'GitHub Repository Searcher',
    shortDescription: "A Java backend stores GitHub search results without duplicates and supports filtered, sorted and paginated queries.",
    description: "Search GitHub and query saved repository records through a REST API.",
    primaryCategory: 'Backend Engineering', secondaryCategories: ['API Development'],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring Data JPA', 'Flyway', 'OpenAPI / Swagger', 'JUnit', 'Mockito', 'Testcontainers'],
    thumbnail: '/projects/github-repository-searcher/cover.webp', thumbnailAlt: 'Swagger API interface for GitHub Repository Searcher', thumbnailCaption: 'Swagger interface for the backend-focused repository search API.', thumbnailWidth: 1901, thumbnailHeight: 906,
    repositoryUrl: 'https://github.com/theakshatraj/github-repository-searcher', context: 'Backend project with a REST API.', publicationStatus: 'approved', caseStudyAvailable: true, caseStudyKey: 'github-repository-searcher', caseStudyApprovalStatus: 'approved',
  },
  {
    id: 'fintrack', slug: 'fintrack', title: 'Fintrack',
    shortDescription: "A personal finance demo with monthly summaries, category breakdowns and searchable sample transactions.",
    description: "Explore income, expenses and transactions in a sample finance dashboard.",
    primaryCategory: 'Frontend Engineering', secondaryCategories: ['Data Visualization'],
    technologies: ['React', 'TypeScript', 'Vite', 'Zustand', 'Recharts', 'Tailwind CSS'],
    thumbnail: '/projects/fintrack/cover.webp', thumbnailAlt: 'Fintrack financial overview dashboard in dark appearance', thumbnailCaption: 'Financial overview dashboard shown in dark appearance.', thumbnailWidth: 1901, thumbnailHeight: 910,
    repositoryUrl: 'https://github.com/theakshatraj/fintrack', liveDemoUrl: 'https://fintrack-aksh.vercel.app/',
    context: 'Frontend demo with sample financial data and simulated user roles.', publicationStatus: 'approved', caseStudyAvailable: true, caseStudyKey: 'fintrack', caseStudyApprovalStatus: 'approved',
  },
  {
    id: 'learning-based-uav-navigation', slug: 'learning-based-uav-navigation', title: 'Learning-Based UAV Navigation',
    shortDescription: "Our research uses synthetic scenarios to study learned direction prediction and obstacle avoidance in simulation.",
    description: "Explore how a neural network predicts travel direction in simulated UAV scenarios.",
    primaryCategory: 'Research & ML', secondaryCategories: ['Simulation', 'Applied AI'],
    technologies: ['Python', 'PyBullet', 'NumPy'],
    thumbnail: '/projects/learning-based-uav-navigation/cover.webp', thumbnailAlt: 'Simulated UAV navigation environment with plotted trajectories', thumbnailCaption: 'Navigation environment and simulated trajectories.', thumbnailWidth: 734, thumbnailHeight: 675,
    secondaryImages: [{ src: '/projects/learning-based-uav-navigation/simulation.webp', alt: 'PyBullet simulation interface showing synthetic camera outputs', caption: 'A view of the PyBullet simulation environment and synthetic camera outputs.', width: 1387, height: 747 }],
    repositoryUrl: 'https://github.com/theakshatraj/uav-snn-navigation',
    context: 'Collaborative academic research evaluated in simulation.', publicationStatus: 'approved', caseStudyAvailable: true, caseStudyKey: 'learning-based-uav-navigation', caseStudyApprovalStatus: 'approved',
  },
]

const categoryOrder: ProjectCategory[] = [
  'Applied AI', 'Data Engineering', 'Reliability Engineering', 'Full-stack Development',
  'Backend Engineering', 'Frontend Engineering', 'Research & ML',
]

export const projects = [...projectInventory].sort((a, b) =>
  categoryOrder.indexOf(a.primaryCategory) - categoryOrder.indexOf(b.primaryCategory) || a.title.localeCompare(b.title),
)

export const projectCategories = categoryOrder
