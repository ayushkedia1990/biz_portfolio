export function scrollToSection(id: string): boolean {
  const element = document.getElementById(id)
  if (!element) {
    window.history.replaceState(null, '', `#${id}`)
    window.dispatchEvent(new CustomEvent('site:load-section', { detail: id }))
    return true
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
  window.history.replaceState(null, '', `#${id}`)
  element.focus({ preventScroll: true })
  return true
}

export function waitForScrollEnd(fallbackMs = 700): Promise<void> {
  if (!('onscrollend' in window)) {
    return new Promise((resolve) => window.setTimeout(resolve, fallbackMs))
  }
  return new Promise((resolve) => {
    const timeout = window.setTimeout(finish, fallbackMs)
    function finish() {
      window.removeEventListener('scrollend', finish)
      window.clearTimeout(timeout)
      resolve()
    }
    window.addEventListener('scrollend', finish, { once: true })
  })
}
