'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, CodeXml, Copy, Mail, MessageSquare, UserRound, X } from 'lucide-react'
import { ContactEmailOptions } from '@/components/contact-email-options'
import { contactPurposes, createEmailDestinations, prepareContactDraft } from '@/lib/contact-draft'
import { owner } from '@/lib/workspace-data'

const defaultPurpose = contactPurposes[0]
const directEmailDestinations = createEmailDestinations()

export function ContactDrawer({ open, onDismiss }: { open: boolean; onDismiss: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const backdropPress = useRef(false)
  const copyAttempt = useRef(0)
  const [expanded, setExpanded] = useState(false)
  const [emailOptions, setEmailOptions] = useState<'direct' | 'draft' | null>(null)
  const [purpose, setPurpose] = useState<typeof contactPurposes[number]>(defaultPurpose)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [emailFeedback, setEmailFeedback] = useState('')
  const [draftFeedback, setDraftFeedback] = useState('')
  const draft = prepareContactDraft(purpose, name, message)
  const toggleDirectOptions = useCallback((open: boolean) => {
    setEmailOptions((active) => open ? 'direct' : active === 'direct' ? null : active)
  }, [])
  const toggleDraftOptions = useCallback((open: boolean) => {
    setEmailOptions((active) => open ? 'draft' : active === 'draft' ? null : active)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return

    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    closeRef.current?.focus({ preventScroll: true })
    const viewport = window.visualViewport
    if (!viewport) return

    const fitViewport = () => {
      if (viewport.scale !== 1) {
        dialog.style.removeProperty('--contact-height')
        dialog.style.removeProperty('--contact-bottom')
        return
      }
      dialog.style.setProperty('--contact-height', `${viewport.height}px`)
      dialog.style.setProperty('--contact-bottom', `${Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px`)
    }

    fitViewport()
    viewport.addEventListener('resize', fitViewport)
    viewport.addEventListener('scroll', fitViewport)
    return () => {
      viewport.removeEventListener('resize', fitViewport)
      viewport.removeEventListener('scroll', fitViewport)
    }
  }, [open])

  const copy = async (text: string, announce: (message: string) => void, success: string, failure: string) => {
    const attempt = ++copyAttempt.current
    announce('')
    let feedback = success
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      feedback = failure
    }
    if (attempt === copyAttempt.current) announce(feedback)
  }
  const copyDraft = () => {
    if (draft) void copy(draft.plainText, setDraftFeedback, 'Email draft copied.', 'Could not copy the draft. Your message is still available above.')
  }

  return <dialog
    id="workspace-contact"
    ref={dialogRef}
    className="contact-drawer"
    aria-labelledby="contact-drawer-title"
    aria-describedby="contact-drawer-description"
    onKeyDown={(event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') event.preventDefault()
    }}
    onClose={() => {
      copyAttempt.current++
      setEmailFeedback('')
      setDraftFeedback('')
      setEmailOptions(null)
      onDismiss()
    }}
    onPointerDown={(event) => { backdropPress.current = event.target === event.currentTarget }}
    onClick={(event) => {
      if (backdropPress.current && event.target === event.currentTarget) event.currentTarget.close()
      backdropPress.current = false
    }}
  >
    <div className="contact-drawer-content">
      <header className="contact-drawer-header">
        <p>Contact / {owner.name}</p>
        <button ref={closeRef} className="contact-close" type="button" aria-label="Close contact" onClick={() => dialogRef.current?.close()}>
          <X size={19} aria-hidden="true" />
        </button>
      </header>

      <div className="contact-intro">
        <h2 id="contact-drawer-title">Let&apos;s connect.</h2>
        <p id="contact-drawer-description">For engineering opportunities, interesting projects, collaborations or just a conversation.</p>
      </div>

      <section className="contact-email" aria-labelledby="contact-email-label">
        <h3 id="contact-email-label">Email address</h3>
        <div className="contact-address">
          <span>{owner.contact}</span>
          <button type="button" className="contact-control" aria-label="Copy email address" onClick={() => void copy(
            owner.contact, setEmailFeedback, 'Email address copied.', 'Could not copy the email address. You can select and copy it above.',
          )}><Copy size={15} aria-hidden="true" /> Copy</button>
        </div>
        <ContactEmailOptions label="Send an email" icon={<Mail size={16} aria-hidden="true" />}
          destinations={directEmailDestinations} open={emailOptions === 'direct'} onOpenChange={toggleDirectOptions} />
        <p className="contact-feedback" role="status">{emailFeedback}</p>
      </section>

      <div className="contact-profiles">
        <a href={owner.linkedin} target="_blank" rel="noopener noreferrer">
          <UserRound size={17} aria-hidden="true" />
          <span><strong>LinkedIn</strong><small>Connect professionally</small></span>
          <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href={owner.github} target="_blank" rel="noopener noreferrer">
          <CodeXml size={17} aria-hidden="true" />
          <span><strong>GitHub</strong><small>Explore my work and code</small></span>
          <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>

      <div className="contact-compose">
        <button className="contact-disclosure" type="button" aria-expanded={expanded} aria-controls="contact-composer" onClick={() => {
          setEmailOptions(null)
          setExpanded(!expanded)
        }}>
          <MessageSquare size={16} aria-hidden="true" /> Start a conversation <ChevronDown size={16} aria-hidden="true" />
        </button>
        <div id="contact-composer" className="contact-composer" hidden={!expanded}>
          <label>What&apos;s on your mind?
            <select value={purpose} onChange={(event) => setPurpose(event.target.value as typeof purpose)}>
              {contactPurposes.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label>Your name (optional)
            <input type="text" maxLength={80} placeholder="Your name" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label>Message
            <textarea required rows={4} maxLength={2000} aria-describedby="contact-draft-help" placeholder="Tell me a little about what you have in mind..." value={message} onChange={(event) => setMessage(event.target.value)} />
          </label>
          <p id="contact-draft-help">Choose where to continue with this draft. Nothing is sent automatically.</p>
          {!draft && <p>Enter a message to prepare a draft.</p>}
          <div className="contact-draft-actions">
            <ContactEmailOptions label="Continue to email" destinations={draft?.destinations}
              open={emailOptions === 'draft'} onOpenChange={toggleDraftOptions} onCopyDraft={copyDraft} />
            <button className="contact-control" type="button" disabled={!draft} onClick={copyDraft}>Copy draft</button>
            {(name || message || purpose !== defaultPurpose) && <button className="contact-clear" type="button" onClick={(event) => {
              event.currentTarget.closest('.contact-composer')?.querySelector('select')?.focus()
              setName('')
              setMessage('')
              setPurpose(defaultPurpose)
              copyAttempt.current++
              setDraftFeedback('')
            }}>Clear draft</button>}
          </div>
          <p className="contact-feedback" role="status">{draftFeedback}</p>
        </div>
      </div>

      <footer className="contact-keyboard"><kbd>Esc</kbd> to close</footer>
    </div>
  </dialog>
}
