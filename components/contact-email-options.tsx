'use client'

import { useEffect, useId, useRef, type ReactNode } from 'react'
import { ArrowUpRight, ChevronDown, Copy, Mail } from 'lucide-react'
import type { createEmailDestinations } from '@/lib/contact-draft'

type Destinations = ReturnType<typeof createEmailDestinations>

export function ContactEmailOptions({ label, icon, destinations, open, onOpenChange, onCopyDraft }: {
  label: string
  icon?: ReactNode
  destinations?: Destinations
  open: boolean
  onOpenChange: (open: boolean) => void
  onCopyDraft?: () => void
}) {
  const panelId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    panelRef.current?.scrollIntoView({ block: 'nearest' })

    const dismissOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) onOpenChange(false)
    }
    const dismissWithEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !(event.target instanceof Node) ||
          !rootRef.current?.closest('dialog')?.contains(event.target)) return
      event.preventDefault()
      onOpenChange(false)
      buttonRef.current?.focus({ preventScroll: true })
    }
    document.addEventListener('click', dismissOutside)
    document.addEventListener('keydown', dismissWithEscape)
    return () => {
      document.removeEventListener('click', dismissOutside)
      document.removeEventListener('keydown', dismissWithEscape)
    }
  }, [open, onOpenChange])

  const dismissAndFocusTrigger = () => {
    onOpenChange(false)
    buttonRef.current?.focus({ preventScroll: true })
  }
  const choices = [
    { name: 'Open in Gmail', href: destinations?.gmail, web: true },
    { name: 'Open in Outlook', href: destinations?.outlook, web: true },
    { name: 'Default email application', href: destinations?.mailto, web: false },
  ]

  return <div ref={rootRef} className="contact-email-options" data-open={open || undefined}>
    <button ref={buttonRef} type="button" className="contact-control contact-primary" disabled={!destinations}
      aria-expanded={open} aria-controls={panelId} onClick={() => onOpenChange(!open)}>
      {icon}{label}<ChevronDown size={15} aria-hidden="true" />
    </button>
    <div ref={panelRef} id={panelId} className="contact-email-options-panel" hidden={!open} role="group" aria-label="Email options">
      {open && <>
        <p>{onCopyDraft
          ? 'Continuing to Gmail or Outlook shares this draft with that provider. Sign-in may be required.'
          : 'Gmail and Outlook open in a new tab. Sign-in may be required.'}</p>
        <ul>
          {choices.map(({ name, href, web }) => <li key={name}>
            {href ? <a href={href} target={web ? '_blank' : undefined} rel={web ? 'noopener noreferrer' : undefined}>
              {name}{web ? <ArrowUpRight size={15} aria-hidden="true" /> : <Mail size={15} aria-hidden="true" />}
              {web && <span className="sr-only"> (opens in a new tab)</span>}
            </a> : <button type="button" disabled>{name}</button>}
          </li>)}
          {onCopyDraft && <li><button type="button" onClick={() => {
            onCopyDraft()
            dismissAndFocusTrigger()
          }}>Copy email draft <Copy size={15} aria-hidden="true" /></button></li>}
        </ul>
        {choices.some(({ href }) => !href)
          ? <p>This draft is too long for some email links. Copy the complete draft to paste it into your email application.</p>
          : <p>The default option requires a configured email application or browser handler.</p>}
      </>}
    </div>
  </div>
}
