export function normalizeHref(href: string): string {
  return /^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith('#') || href.startsWith('/')
    ? href
    : `#${href}`
}

export function isExternal(href: string): boolean {
  if (!/^https?:\/\//i.test(href)) return false
  try {
    return new URL(href, window.location.href).origin !== window.location.origin
  } catch {
    return false
  }
}

export function linkProps(href: string): { target?: '_blank'; rel?: 'noopener noreferrer' } {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
