import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'
const mediaQuery = typeof window === 'undefined' ? null : window.matchMedia(query)

function subscribe(onChange: () => void) {
  mediaQuery?.addEventListener('change', onChange)
  return () => mediaQuery?.removeEventListener('change', onChange)
}

export function useReducedMotionPref(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => mediaQuery?.matches ?? false,
    () => false,
  )
}
