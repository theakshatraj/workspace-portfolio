import { describe, expect, it } from 'vitest'
import { createEmailDestinations, prepareContactDraft } from '@/lib/contact-draft'
import { owner } from '@/lib/workspace-data'

describe('contact drafts', () => {
  it('requires a nonblank message', () => {
    expect(prepareContactDraft('Collaboration', 'Someone', '  \n  ')).toBeNull()
  })

  it('encodes UTF-8, reserved characters and multiline text inside the body', () => {
    const draft = prepareContactDraft('Freelance project', '  Jo é  ', 'Hello + world!\nTry &subject=oops #1?')!
    const url = new URL(draft.destinations.mailto!)
    expect(url.pathname).toBe(owner.contact)
    expect([...url.searchParams.keys()]).toEqual(['subject', 'body'])
    expect(url.searchParams.get('subject')).toBe('Freelance project')
    expect(url.searchParams.get('body')).toBe('Hi Akshat,\r\n\r\nHello + world!\r\nTry &subject=oops #1?\r\n\r\nBest,\r\nJo é')
    const gmail = new URL(draft.destinations.gmail!)
    expect([gmail.origin, gmail.pathname]).toEqual(['https://mail.google.com', '/mail/'])
    expect(Object.fromEntries(gmail.searchParams)).toEqual({
      view: 'cm', fs: '1', to: owner.contact, su: 'Freelance project', body: url.searchParams.get('body'),
    })
    const outlook = new URL(draft.destinations.outlook!)
    expect([outlook.origin, outlook.pathname]).toEqual(['https://outlook.live.com', '/mail/0/deeplink/compose'])
    expect(Object.fromEntries(outlook.searchParams)).toEqual({
      to: owner.contact, subject: 'Freelance project', body: url.searchParams.get('body'),
    })
    expect(draft.plainText).toContain('Best,\nJo é')
  })

  it('omits the signature for anonymous drafts and preserves complete oversized drafts for copying', () => {
    const message = 'é & '.repeat(480) + 'End'
    const draft = prepareContactDraft('Just saying hello', ' ', message)!
    expect(draft.destinations).toEqual({ gmail: null, outlook: null, mailto: null })
    expect(draft.plainText).toBe(`Subject: Just saying hello\n\nHi Akshat,\n\n${message}`)
  })

  it('prefills only the recipient without a composed draft', () => {
    const destinations = createEmailDestinations()
    expect(destinations.mailto).toBe(`mailto:${owner.contact}`)
    expect(Object.fromEntries(new URL(destinations.gmail!).searchParams)).toEqual({ view: 'cm', fs: '1', to: owner.contact })
    expect(Object.fromEntries(new URL(destinations.outlook!).searchParams)).toEqual({ to: owner.contact })
  })
})
