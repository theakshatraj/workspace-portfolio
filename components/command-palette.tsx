'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Check, Search, X } from 'lucide-react'
import { commandInventory, searchCommands } from '@/lib/command-inventory'
import { handleAnchorNavigation } from '@/lib/anchor-navigation'
import type { PortfolioCommand } from '@/lib/command-inventory'

type Theme = 'light' | 'dark' | 'system'
type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  theme: Theme
  onThemeChange: (theme: Theme) => void
  onDismiss: () => void
  onContact: () => void
}

const groupOrder = ['Navigation', 'Projects', 'Experience', 'Quick actions', 'Appearance'] as const

export function CommandPalette({ open, onOpenChange, theme, onThemeChange, onDismiss, onContact }: Props) {
  const router = useRouter()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const optionRefs = useRef<Array<HTMLDivElement | null>>([])
  const closeReasonRef = useRef<'dismiss' | 'navigation' | 'action' | 'contact'>('dismiss')
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const results = useMemo(() => searchCommands(commandInventory, query), [query])
  const updateQuery = (nextQuery: string) => {
    setQuery(nextQuery)
    setActiveIndex(0)
    optionRefs.current = []
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      closeReasonRef.current = 'dismiss'
      dialog.showModal()
      setQuery('')
      setActiveIndex(0)
      setAnnouncement('')
      requestAnimationFrame(() => inputRef.current?.focus())
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, results])

  useEffect(() => {
    if (!announcement) return
    const timeout = window.setTimeout(() => setAnnouncement(''), 3600)
    return () => window.clearTimeout(timeout)
  }, [announcement])

  const execute = async (command: PortfolioCommand) => {
    if (command.kind === 'contact') {
      closeReasonRef.current = 'contact'
      dialogRef.current?.close()
      onOpenChange(false)
      onContact()
      return
    }
    if (command.kind === 'internal' && command.destination) {
      closeReasonRef.current = 'navigation'
      onOpenChange(false)
      if (!handleAnchorNavigation(command.destination)) router.push(command.destination)
      return
    }
    if (command.kind === 'external' && command.destination) {
      window.open(command.destination, '_blank', 'noopener,noreferrer')
      closeReasonRef.current = 'action'
      onOpenChange(false)
      return
    }
    if (command.kind === 'theme' && command.theme) {
      onThemeChange(command.theme)
      closeReasonRef.current = 'action'
      onOpenChange(false)
      return
    }
    if (command.kind === 'copy-email') {
      const email = command.description
      try {
        await navigator.clipboard.writeText(email)
        setAnnouncement(`Copied ${email} to clipboard.`)
        closeReasonRef.current = 'action'
        onOpenChange(false)
      } catch {
        setAnnouncement('Could not copy the email address. You can find it on the About page.')
      }
    }
  }

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) return
    if (event.key === 'ArrowDown' && results.length) {
      event.preventDefault()
      setActiveIndex((index) => (index + 1) % results.length)
    } else if (event.key === 'ArrowUp' && results.length) {
      event.preventDefault()
      setActiveIndex((index) => (index - 1 + results.length) % results.length)
    } else if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault()
      void execute(results[activeIndex])
    }
  }

  const groupedResults = groupOrder
    .map((group) => ({ group, commands: results.filter((command) => command.group === group) }))
    .filter((group) => group.commands.length > 0)

  return <>
  <dialog
    ref={dialogRef}
    className="command-dialog"
    aria-label="Search the workspace"
    onClose={() => {
      if (dialogRef.current?.open) return
      if (closeReasonRef.current !== 'navigation' && closeReasonRef.current !== 'contact') onDismiss()
      closeReasonRef.current = 'dismiss'
      onOpenChange(false)
    }}
    onClick={(event) => { if (event.target === dialogRef.current) onOpenChange(false) }}
  >
    <div className="command-search-row">
      <Search size={18} aria-hidden="true" />
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-label="Search anything"
        aria-autocomplete="list"
        aria-expanded="true"
        aria-controls="command-results"
        aria-activedescendant={results[activeIndex] ? `command-option-${results[activeIndex].id}` : undefined}
        placeholder="Search anything..."
        value={query}
        onChange={(event) => updateQuery(event.target.value.slice(0, 160))}
        onKeyDown={onInputKeyDown}
      />
      {query && <button className="command-clear" type="button" onClick={() => { updateQuery(''); inputRef.current?.focus() }} aria-label="Clear search"><X size={16} /></button>}
      <button className="command-close" type="button" onClick={() => onOpenChange(false)} aria-label="Close search"><X size={17} /></button>
    </div>

    <div className="command-results" id="command-results" role={results.length ? 'listbox' : undefined} aria-label={results.length ? 'Search results' : undefined}>
      {groupedResults.length ? groupedResults.map(({ group, commands }) => <section className="command-group" key={group} role="group" aria-label={group}>
        <h2 role="presentation">{group}</h2>
        {commands.map((command) => {
          const index = results.findIndex((result) => result.id === command.id)
          const Icon = command.icon
          const selected = index === activeIndex
          return <div
            id={`command-option-${command.id}`}
            key={command.id}
            ref={(element) => { optionRefs.current[index] = element }}
            role="option"
            aria-selected={selected}
            className={`command-option${selected ? ' selected' : ''}`}
            onMouseMove={() => setActiveIndex(index)}
            onClick={() => void execute(command)}
          >
            <Icon size={16} aria-hidden="true" />
            <span className="command-option-copy"><strong>{command.label}</strong><small>{command.description}</small></span>
            {command.kind === 'external' ? <ArrowUpRight size={15} aria-label="Opens in a new tab" /> : command.kind === 'theme' && command.theme === theme ? <Check size={15} aria-label="Current appearance" /> : selected ? <kbd className="command-enter" aria-hidden="true">↵</kbd> : null}
          </div>
        })}
      </section>) : <div className="command-empty" role="status"><strong>No matching results.</strong><span>Try a project, technology, page or action.</span><button type="button" onClick={() => { updateQuery(''); inputRef.current?.focus() }}>Clear search</button></div>}
    </div>

    <footer className="command-footer">
      <span className="command-count" aria-live="polite">{results.length ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'No results'}</span>
      <span className="command-keyboard-hints"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Open</span><span><kbd>Esc</kbd> Close</span></span>
      <span className="command-touch-hint">Tap a result to open · Esc to close</span>
    </footer>
  </dialog>
  <div className={`command-toast${announcement ? ' visible' : ''}`} role="status" aria-live="polite" aria-atomic="true">{announcement}</div>
  </>
}
