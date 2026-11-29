import { useEffect, useState } from 'react'
import { HEADER_ATTACH_AT, HEADER_DETACH_AT } from '@/config/constants'

function getScrollY() {
  return Math.max(0, window.scrollY)
}

export function useHeaderDetached(): boolean {
  const [detached, setDetached] = useState(() =>
    typeof window !== 'undefined' ? getScrollY() > HEADER_ATTACH_AT : false,
  )

  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const scrollY = getScrollY()
        setDetached((current) =>
          current ? scrollY > HEADER_ATTACH_AT : scrollY > HEADER_DETACH_AT,
        )
        frame = 0
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('pageshow', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('pageshow', update)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return detached
}
