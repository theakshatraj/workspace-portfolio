export type CapabilityGroup = {
  name: string
  description: string
  technologies: string[]
}

export type EngineeringPrinciple = {
  title: string
  description: string
}

export type Achievement = {
  name: string
  detail: string
}

export type Profile = {
  title: string
  introduction: string[]
  capabilities: CapabilityGroup[]
  principles: EngineeringPrinciple[]
  achievements: Achievement[]
}

export const profile: Profile = {
  title: 'Akshat Raj',
  introduction: [
    "I'm Akshat Raj, a software engineer with a background in computer science and engineering from VIT Chennai.",
    'I enjoy working across the software stack, from designing APIs and processing data to building interfaces that make complex functionality easy to use.',
    "I'm particularly interested in backend systems, applied AI and building practical software products. I care about understanding how things work beneath the interface, making thoughtful technical decisions and keeping the experience simple for the people using it.",
  ],
  capabilities: [
    {
      name: 'Backend & systems',
      description: 'I build REST APIs and the services that fetch, process and store their data.',
      technologies: ['Node.js', 'Express', 'Python', 'Java', 'REST APIs'],
    },
    {
      name: 'Frontend & product',
      description: 'I build interfaces for browsing, filtering and managing data.',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    {
      name: 'Applied AI',
      description: 'I use models for tasks such as selecting video moments and ranking recommendations.',
      technologies: ['LLM integration', 'Media processing', 'Machine learning', 'Recommendation systems'],
    },
    {
      name: 'Data & infrastructure',
      description: 'I work with relational and document databases, hosted storage and containerized development.',
      technologies: ['PostgreSQL', 'MongoDB', 'MySQL', 'Supabase', 'Appwrite', 'Docker'],
    },
  ],
  principles: [
    {
      title: 'Start with the problem',
      description: 'Start with the task someone needs to finish, then work backward to the data and services it requires.',
    },
    {
      title: 'Build for reliability',
      description: 'Decide what should happen when a step fails, especially when a workflow writes to more than one service.',
    },
    {
      title: 'Keep interfaces simple',
      description: 'Show people what changed and give them a clear next action.',
    },
  ],
  achievements: [
    { name: 'Startupathon 2025', detail: 'Winner' },
    { name: 'Smart India Hackathon 2023', detail: 'Internal round winner' },
    { name: 'IBM Watsonx Generative AI', detail: 'Certification' },
  ],
}
