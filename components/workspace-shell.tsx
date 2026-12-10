'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BriefcaseBusiness, FolderKanban, Home, Mail, Menu, Moon, Search, Sun, UserRound, X } from 'lucide-react'
import { CommandPalette } from '@/components/command-palette'
import { focusCurrentAnchor } from '@/lib/anchor-navigation'
import { ContactDrawer } from '@/components/contact-drawer'
import { ContactLink, OpenContactContext } from '@/components/contact-link'
import { navigation, owner } from '@/lib/workspace-data'

type IconName = (typeof navigation)[number]['icon']
const navIcons = { overview: Home, projects: FolderKanban, experience: BriefcaseBusiness, about: UserRound }
type Theme = 'light' | 'dark' | 'system'

function GitHubMark() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
}

export function WorkspaceShell({ children, projectTitle }: { children: React.ReactNode; projectTitle?: string }) {
  const pathname = usePathname()
  const [theme, setTheme] = useState<Theme>('system')
  const [themeReady, setThemeReady] = useState(false)
  const [isMac, setIsMac] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const sidebarSearchRef = useRef<HTMLButtonElement>(null)
  const topbarSearchRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const restoreDrawerFocus = useRef(false)
  const paletteOpener = useRef<HTMLElement | null>(null)
  const contactOpener = useRef<HTMLElement | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('workspace-theme')
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Rehydrate localStorage after mount to avoid server/client theme markup mismatch.
      if (saved === 'light' || saved === 'dark' || saved === 'system') setTheme(saved)
    } catch {
      // Keep the default appearance when browser storage is unavailable.
    }
    setIsMac(navigator.platform.toLowerCase().includes('mac'))
    setThemeReady(true)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    if (!themeReady) return
    try {
      window.localStorage.setItem('workspace-theme', theme)
    } catch {
      // Appearance remains available for this page without persistent storage.
    }
  }, [theme, themeReady])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false)
        return
      }
      const target = event.target
      const isEditable = target instanceof HTMLElement && (
        target.isContentEditable || target.matches('input, textarea, select, [role="textbox"]')
      )
      const anotherDialogIsOpen = Array.from(document.querySelectorAll('[role="dialog"][aria-modal="true"], dialog[open]')).some((dialog) => !dialog.classList.contains('command-dialog'))
      if (event.defaultPrevented || event.isComposing || isEditable || anotherDialogIsOpen) return
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (document.activeElement instanceof HTMLElement) paletteOpener.current = document.activeElement
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])
  useEffect(() => {
    if (mobileOpen) drawerRef.current?.querySelector<HTMLButtonElement>('.mobile-close')?.focus()
    else if (restoreDrawerFocus.current) {
      triggerRef.current?.focus()
      restoreDrawerFocus.current = false
    }
  }, [mobileOpen])

  useEffect(() => {
    focusCurrentAnchor()
  }, [pathname])

  const isProjectCaseStudy = pathname.startsWith('/projects/') && pathname !== '/projects'
  const activeLabel = navigation.find((item) => item.href === pathname)?.label ?? 'Overview'
  const shortcutLabel = isMac ? '⌘ K' : 'Ctrl K'
  const openMobileNavigation = () => {
    restoreDrawerFocus.current = true
    setMobileOpen(true)
  }
  const openPalette = (event: React.MouseEvent<HTMLButtonElement>) => {
    paletteOpener.current = mobileOpen ? topbarSearchRef.current : event.currentTarget
    if (mobileOpen) restoreDrawerFocus.current = false
    setMobileOpen(false)
    setPaletteOpen(true)
  }
  const restorePaletteFocus = () => {
    const opener = paletteOpener.current
    if (opener?.isConnected && opener !== document.body && opener.getClientRects().length) {
      opener.focus({ preventScroll: true })
    }
  }
  const openContact = (opener: HTMLElement | null) => {
    contactOpener.current = mobileOpen ? triggerRef.current : opener
    restoreDrawerFocus.current = false
    setMobileOpen(false)
    setContactOpen(true)
  }
  const dismissContact = () => {
    setContactOpen(false)
    const opener = contactOpener.current
    const focusTarget = opener?.isConnected && opener !== document.body && opener.getClientRects().length
      ? opener
      : [sidebarSearchRef.current, topbarSearchRef.current].find((trigger) => trigger?.getClientRects().length)
    focusTarget?.focus({ preventScroll: true })
  }
  const handleDrawerKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab' || !drawerRef.current) return
    const focusable = Array.from(drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }
  const renderSidebarContent = (mobile = false) => (
    <>
      <Link href="/" className="identity" onClick={() => setMobileOpen(false)}>
        <span className="identity-mark">AR</span>
        <span className="identity-copy"><strong>Akshat Raj</strong><small>Personal workspace</small></span>
      </Link>
      <button ref={mobile ? undefined : sidebarSearchRef} className="search-trigger" onClick={openPalette} aria-label={`Search anything... ${shortcutLabel}`}>
        <Search size={15} aria-hidden="true" /><span>Search anything...</span><kbd>{shortcutLabel}</kbd>
      </button>
      <nav aria-label="Workspace navigation" className="nav-group">
        <p className="nav-label">Workspace</p>
        {navigation.map((item) => {
          const Icon = navIcons[item.icon as IconName]
          const active = pathname === item.href || (item.href === '/projects' && isProjectCaseStudy)
          return <Link key={item.href} href={item.href} prefetch={item.href !== '/projects'} onClick={() => setMobileOpen(false)} className={`nav-link${active ? ' active' : ''}`} aria-current={active ? 'page' : undefined}><Icon size={16} strokeWidth={1.8} aria-hidden="true" />{item.label}</Link>
        })}
      </nav>
      {(owner.github || owner.linkedin || owner.contact) && <div className="nav-group resource-group">
        <p className="nav-label">Elsewhere</p>
        {owner.github && <a className="nav-link" href={owner.github} target="_blank" rel="noopener noreferrer"><GitHubMark />GitHub<ArrowUpRight className="external-icon" size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
        {owner.linkedin && <a className="nav-link" href={owner.linkedin} target="_blank" rel="noopener noreferrer"><UserRound size={16} aria-hidden="true" />LinkedIn<ArrowUpRight className="external-icon" size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
        {owner.contact && <ContactLink className="nav-link" aria-haspopup="dialog"><Mail size={16} aria-hidden="true" />Contact</ContactLink>}
      </div>}
      <div className="sidebar-bottom">
        <div className="appearance-row"><span>Appearance</span><div className="theme-switch" role="group" aria-label="Appearance preference">
          <button aria-label="Use light theme" aria-pressed={theme === 'light'} onClick={() => setTheme('light')}><Sun size={15} /></button>
          <button aria-label="Use system theme" aria-pressed={theme === 'system'} onClick={() => setTheme('system')}><span className="system-icon" aria-hidden="true">◐</span></button>
          <button aria-label="Use dark theme" aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}><Moon size={15} /></button>
        </div></div>
        <p className="sidebar-note">A place for the work<br />and the thinking behind it.</p>
      </div>
      {mobile && <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={18} /></button>}
    </>
  )

  return <OpenContactContext.Provider value={openContact}><div className="workspace">
    <aside className="sidebar">{renderSidebarContent()}</aside>
    {mobileOpen && <><button className="drawer-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} /><aside id="mobile-navigation" ref={drawerRef} className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Workspace navigation" onKeyDown={handleDrawerKeyDown}>{renderSidebarContent(true)}</aside></>}
    <div className="workspace-main">
      <header className="topbar">
        <button ref={triggerRef} className="mobile-menu-button" onClick={openMobileNavigation} aria-label="Open navigation" aria-expanded={mobileOpen} aria-controls="mobile-navigation"><Menu size={19} /></button>
        <nav className="breadcrumb" aria-label="Breadcrumb"><span>Workspace</span><span className="breadcrumb-slash" aria-hidden="true">/</span>{isProjectCaseStudy ? <><Link href="/projects" prefetch={false}>Projects</Link><span className="breadcrumb-slash" aria-hidden="true">/</span><strong>{projectTitle ?? 'Project'}</strong></> : <strong>{activeLabel}</strong>}</nav>
        <button ref={topbarSearchRef} className="topbar-search" onClick={openPalette} aria-label="Search anything"><Search size={16} /></button>
      </header>
      {children}
    </div>
    <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} theme={theme} onThemeChange={setTheme} onDismiss={restorePaletteFocus} onContact={() => openContact(paletteOpener.current)} />
    <ContactDrawer open={contactOpen} onDismiss={dismissContact} />
  </div></OpenContactContext.Provider>
}
