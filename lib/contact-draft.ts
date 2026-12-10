import { owner } from '@/lib/workspace-data'

export const contactPurposes = ['Job opportunity', 'Freelance project', 'Collaboration', 'Just saying hello'] as const
const maxHandoffLength = 1800

export function createEmailDestinations(draft?: { subject: string; body: string }) {
  const recipient = owner.contact
  const options = draft ? { subject: draft.subject, body: draft.body.replace(/\r?\n/g, '\r\n') } : undefined
  const encode = (params: Record<string, string>) => new URLSearchParams(params).toString().replaceAll('+', '%20')
  const destinations = {
    gmail: `https://mail.google.com/mail/?${encode({
      view: 'cm', fs: '1', to: recipient, ...(options && { su: options.subject, body: options.body }),
    })}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?${encode({ to: recipient, ...options })}`,
    mailto: `mailto:${recipient}${options ? `?${encode(options)}` : ''}`,
  }

  return {
    gmail: destinations.gmail.length <= maxHandoffLength ? destinations.gmail : null,
    outlook: destinations.outlook.length <= maxHandoffLength ? destinations.outlook : null,
    mailto: destinations.mailto.length <= maxHandoffLength ? destinations.mailto : null,
  }
}

export function prepareContactDraft(subject: typeof contactPurposes[number], name: string, message: string) {
  const text = message.trim()
  if (!text) return null

  const signedName = name.trim()
  const body = `Hi Akshat,\n\n${text}${signedName ? `\n\nBest,\n${signedName}` : ''}`
  return {
    plainText: `Subject: ${subject}\n\n${body}`,
    destinations: createEmailDestinations({ subject, body }),
  }
}
