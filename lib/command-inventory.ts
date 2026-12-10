import type { ComponentType } from 'react'
import { ArrowUpRight, BriefcaseBusiness, FolderKanban, Home, Mail, Monitor, Moon, Sun, UserRound, type LucideProps } from 'lucide-react'
import { experienceInventory } from '@/lib/experience-data'
import { caseStudyHref, projectInventory } from '@/lib/portfolio-data'
import { navigation, owner } from '@/lib/workspace-data'

export type CommandIcon = ComponentType<LucideProps>
export type CommandGroup = 'Navigation' | 'Projects' | 'Experience' | 'Quick actions' | 'Appearance'
export type PortfolioCommand = {
  id: string
  label: string
  group: CommandGroup
  description: string
  keywords: string[]
  icon: CommandIcon
  kind: 'internal' | 'external' | 'copy-email' | 'theme'
  destination?: string
  theme?: 'light' | 'dark' | 'system'
}

const navigationIcons: Record<(typeof navigation)[number]['icon'], CommandIcon> = {
  overview: Home,
  projects: FolderKanban,
  experience: BriefcaseBusiness,
  about: UserRound,
}

const navigationCommands: PortfolioCommand[] = navigation.map((item) => ({
  id: `page-${item.href || 'overview'}`,
  label: item.label,
  group: 'Navigation',
  description: item.href === '/' ? 'Workspace overview' : `${item.label} page`,
  keywords: [item.label, 'page', 'navigation'],
  icon: navigationIcons[item.icon],
  kind: 'internal',
  destination: item.href,
}))

const projectCommands: PortfolioCommand[] = projectInventory.flatMap((project) => {
  const destination = caseStudyHref(project)
  if (!destination) return []
  return [{
    id: `project-${project.slug}`,
    label: project.title,
    group: 'Projects' as const,
    description: `${project.primaryCategory} · ${project.shortDescription}`,
    keywords: [
      project.shortDescription,
      project.description,
      project.primaryCategory,
      ...project.secondaryCategories,
      ...project.technologies,
    ],
    icon: FolderKanban,
    kind: 'internal' as const,
    destination,
  }]
})

const experienceCommands: PortfolioCommand[] = experienceInventory.map((entry) => ({
  id: `experience-${entry.slug}`,
  label: entry.clientProject ?? entry.organization,
  group: 'Experience',
  description: `${entry.role} · ${entry.organization}`,
  keywords: [entry.organization, entry.role, entry.clientProject ?? '', entry.overview, ...entry.contributions, ...entry.technologies, 'experience', 'work'],
  icon: BriefcaseBusiness,
  kind: 'internal',
  destination: `/experience#${entry.slug}`,
}))

const quickActionCommands: PortfolioCommand[] = [
  ...(owner.github ? [{ id: 'action-github', label: 'Open GitHub profile', group: 'Quick actions' as const, description: owner.github, keywords: ['github', 'source code', 'profile'], icon: ArrowUpRight, kind: 'external' as const, destination: owner.github }] : []),
  ...(owner.linkedin ? [{ id: 'action-linkedin', label: 'Open LinkedIn profile', group: 'Quick actions' as const, description: owner.linkedin, keywords: ['linkedin', 'professional network', 'profile'], icon: UserRound, kind: 'external' as const, destination: owner.linkedin }] : []),
  ...(owner.contact ? [
    { id: 'action-contact', label: 'Contact', group: 'Quick actions' as const, description: 'Go to contact details', keywords: ['contact', 'email', 'get in touch'], icon: Mail, kind: 'internal' as const, destination: '/about#contact' },
    { id: 'action-copy-email', label: 'Copy email address', group: 'Quick actions' as const, description: owner.contact, keywords: ['copy', 'email', owner.contact], icon: Mail, kind: 'copy-email' as const },
  ] : []),
]

const appearanceCommands: PortfolioCommand[] = [
  { id: 'theme-light', label: 'Light theme', group: 'Appearance', description: 'Use the light appearance', keywords: ['light', 'theme', 'appearance'], icon: Sun, kind: 'theme', theme: 'light' },
  { id: 'theme-dark', label: 'Dark theme', group: 'Appearance', description: 'Use the dark appearance', keywords: ['dark', 'night', 'theme', 'appearance'], icon: Moon, kind: 'theme', theme: 'dark' },
  { id: 'theme-system', label: 'System theme', group: 'Appearance', description: 'Follow your device appearance', keywords: ['system', 'automatic', 'theme', 'appearance'], icon: Monitor, kind: 'theme', theme: 'system' },
]

export const commandInventory: PortfolioCommand[] = [...navigationCommands, ...projectCommands, ...experienceCommands, ...quickActionCommands, ...appearanceCommands]

const searchableText = (command: PortfolioCommand) => [command.label, command.description, ...command.keywords].join(' ').toLocaleLowerCase()

export function searchCommands(commands: PortfolioCommand[], query: string) {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return commands

  return commands
    .map((command, index) => {
      const label = command.label.toLocaleLowerCase()
      const description = command.description.toLocaleLowerCase()
      const keywords = command.keywords.join(' ').toLocaleLowerCase()
      const allText = searchableText(command)
      if (!terms.every((term) => allText.includes(term))) return null

      let score = 5
      if (label === terms.join(' ')) score = 0
      else if (label.startsWith(terms.join(' '))) score = 1
      else if (label.includes(terms.join(' '))) score = 2
      else if (terms.every((term) => keywords.includes(term) && !description.includes(term))) score = 3
      else if (terms.some((term) => description.includes(term))) score = 4

      return { command, score, index }
    })
    .filter((match): match is { command: PortfolioCommand; score: number; index: number } => match !== null)
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .map(({ command }) => command)
}
