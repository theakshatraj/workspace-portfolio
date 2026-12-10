'use client'

import { createContext, useContext, type ComponentPropsWithoutRef } from 'react'

export const OpenContactContext = createContext<((opener: HTMLAnchorElement) => void) | null>(null)

export function ContactLink(props: Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'onClick'>) {
  const openContact = useContext(OpenContactContext)

  return <a {...props} href="/about#contact" onClick={(event) => {
    if (!openContact || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    openContact(event.currentTarget)
  }} />
}
