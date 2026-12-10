import { describe, expect, it } from 'vitest'
import { prepareContactDraft } from '@/lib/contact-draft'
import { owner } from '@/lib/workspace-data'

describe('contact drafts', () => {
  it('requires a nonblank message', () => {
    expect(prepareContactDraft('Collaboration', 'Someone', '  \n  ')).toBeNull()
  })

  it('encodes UTF-8, reserved characters and multiline text inside the body', () => {
    const draft = prepareContactDraft('Freelance project', '  Jo é  ', 'Hello + world!\nTry &subject=oops #1?')!
    const url = new URL(draft.href!)
    expect(url.pathname).toBe(owner.contact)
    expect([...url.searchParams.keys()]).toEqual(['subject', 'body'])
    expect(url.searchParams.get('subject')).toBe('Freelance project')
    expect(url.searchParams.get('body')).toBe('Hi Akshat,\r\n\r\nHello + world!\r\nTry &subject=oops #1?\r\n\r\nBest,\r\nJo é')
    expect(draft.plainText).toContain('Best,\nJo é')
  })

  it('omits the signature for anonymous drafts and preserves complete oversized drafts for copying', () => {
    const message = 'é & '.repeat(480) + 'End'
    const draft = prepareContactDraft('Just saying hello', ' ', message)!
    expect(draft.href).toBeNull()
    expect(draft.plainText).toBe(`Subject: Just saying hello\n\nHi Akshat,\n\n${message}`)
  })
})
