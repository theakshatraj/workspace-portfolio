import { owner } from '@/lib/workspace-data'

export const contactPurposes = ['Job opportunity', 'Freelance project', 'Collaboration', 'Just saying hello'] as const

export function prepareContactDraft(subject: typeof contactPurposes[number], name: string, message: string) {
  const text = message.trim()
  if (!text) return null

  const signedName = name.trim()
  const body = `Hi Akshat,\n\n${text}${signedName ? `\n\nBest,\n${signedName}` : ''}`
  const params = new URLSearchParams({ subject, body: body.replace(/\r?\n/g, '\r\n') })
  const href = `mailto:${owner.contact}?${params.toString().replaceAll('+', '%20')}`
  return {
    plainText: `Subject: ${subject}\n\n${body}`,
    href: href.length <= 1800 ? href : null,
  }
}
