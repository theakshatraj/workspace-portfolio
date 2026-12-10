export type ExperienceEntry = {
  slug: string
  organization: string
  role: string
  clientProject?: string
  period: string
  location: string
  overview: string
  contributions: string[]
  technologies: string[]
  website?: string
  image?: string
  imageAlt?: string
  status: 'published'
  order: number
}

export const experienceInventory: ExperienceEntry[] = [
  {
    slug: 'freelance-developer',
    organization: 'Freelance Developer | Upwork',
    role: 'Full-Stack Developer',
    clientProject: 'HowITrain',
    period: 'September 2026 – Present',
    location: 'Remote',
    overview: 'I’m building HowITrain, a commerce platform for fitness creators to sell training and nutrition plans and for followers to use their purchases and track progress.',
    contributions: [
      'Built the application foundation with Next.js, TypeScript and Supabase.',
      'Designed the PostgreSQL schema and added row-level policies and server-side checks for paid content.',
      'Implemented OTP and magic-link sign-in, integrated Razorpay payments and webhook verification, and added automated tests.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Razorpay', 'Playwright'],
    website: 'https://www.howitrain.com/',
    image: '/experience/howitrain/mobile.webp',
    imageAlt: 'HowITrain mobile landing page showing creator and follower sign-in options above a runner training outdoors.',
    status: 'published',
    order: 1,
  },
  {
    slug: 'persist-ventures',
    organization: 'Persist Ventures',
    role: 'Full Stack AI Developer',
    period: 'July 2025 – September 2025',
    location: 'Remote — Los Angeles, United States',
    overview: 'I worked on the backend and interface for a video-to-GIF workflow, from transcription and captions through batch export.',
    contributions: [
      'Reworked GIF generation into three interactive steps and automated key rotation for API integrations.',
      'Built and maintained backend pipelines for Whisper transcription, caption generation and batch GIF export.',
      'Tested the full generation flow, fixed production issues and refined how the interface called the backend.',
    ],
    technologies: [],
    status: 'published',
    order: 2,
  },
  {
    slug: 'daira-edtech',
    organization: 'Daira Edtech',
    role: 'Full Stack Developer Intern',
    period: 'March 2025 – July 2025',
    location: 'Chennai, India',
    overview: 'I helped build educational websites and interactive tools for assessments and learning.',
    contributions: [
      'Migrated an assessment platform to Next.js and implemented the Daira Edtech and Jiveesha websites from Framer designs.',
      'Built interactive level maps and characters for cognitive assessments.',
      'Built voice-based activities with browser audio recording and speech synthesis, and contributed to student performance analytics.',
    ],
    technologies: ['Next.js', 'Web Audio API', 'MediaRecorder', 'Speech Synthesis'],
    status: 'published',
    order: 3,
  },
]
