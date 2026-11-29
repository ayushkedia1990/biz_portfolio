import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type PropsWithChildren,
} from 'react'
import { scrollToSection, waitForScrollEnd } from '@/utils/scroll'

type ServicesContextValue = {
  activeServiceId: string | null
  open: (id: string, opener?: HTMLElement | null) => void
  close: () => void
  openFromElsewhere: (id: string, opener?: HTMLElement | null) => Promise<void>
  openerRef: MutableRefObject<HTMLElement | null>
}

const ServicesContext = createContext<ServicesContextValue | null>(null)

export function ServicesProvider({ children }: PropsWithChildren) {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const open = useCallback((id: string, opener?: HTMLElement | null) => {
    openerRef.current = opener ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    setActiveServiceId(id)
  }, [])
  const close = useCallback(() => setActiveServiceId(null), [])
  const openFromElsewhere = useCallback(
    async (id: string, opener?: HTMLElement | null) => {
      scrollToSection('services')
      await waitForScrollEnd()
      const card = Array.from(document.querySelectorAll<HTMLElement>('[data-service-card]')).find(
        (element) => element.dataset.serviceCard === id,
      )
      open(id, opener ?? card)
    },
    [open],
  )

  const value = useMemo(
    () => ({ activeServiceId, open, close, openFromElsewhere, openerRef }),
    [activeServiceId, open, close, openFromElsewhere],
  )
  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>
}

export function useServices() {
  const context = useContext(ServicesContext)
  if (!context) throw new Error('useServices must be used within ServicesProvider')
  return context
}
