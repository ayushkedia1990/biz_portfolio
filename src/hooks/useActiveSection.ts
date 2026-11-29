import { useEffect, useState } from 'react'

export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? 'home')

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.1, 0.5, 1] },
    )
    const observed = new WeakSet<Element>()
    const observeSections = () => {
      ids.forEach((id) => {
        const element = document.getElementById(id)
        if (element && !observed.has(element)) {
          observed.add(element)
          observer.observe(element)
        }
      })
    }
    observeSections()
    const mutations = new MutationObserver(observeSections)
    mutations.observe(document.getElementById('main') ?? document.body, {
      childList: true,
      subtree: true,
    })
    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [ids])

  return active
}
