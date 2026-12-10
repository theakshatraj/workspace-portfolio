function focusAnchor(hash: string, scroll = false) {
  const target = document.getElementById(hash.slice(1))
  if (!target || !target.hasAttribute('tabindex')) return

  target.focus({ preventScroll: true })
  if (scroll) target.scrollIntoView()
}

export function focusCurrentAnchor() {
  focusAnchor(window.location.hash)
}

export function handleAnchorNavigation(destination: string) {
  const [pathname, id] = destination.split('#')
  if (!id || window.location.pathname !== pathname) return false

  const hash = `#${id}`
  const alreadyAtAnchor = window.location.hash === hash
  // Wait for the native dialog or drawer to release focus before moving it.
  requestAnimationFrame(() => focusAnchor(hash, alreadyAtAnchor))
  return alreadyAtAnchor
}
