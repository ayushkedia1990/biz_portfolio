import { useEffect } from 'react'
import { Dialog, useTheme } from '@mui/material'
import { alpha } from '@mui/material/styles'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { services } from '@/data'
import { useScrollLock } from '@/hooks/useScrollLock'
import { useServices } from '@/context/ServicesContext'
import { BRAND } from '@/theme/colors'
import { ServiceCardExpanded } from './ServiceCardExpanded'

export function ServiceOverlay() {
  const { activeServiceId, close, openerRef } = useServices()
  const activeService = services.find((service) => service.mini.id === activeServiceId)
  const reducedMotion = useReducedMotion()
  const theme = useTheme()
  useScrollLock(Boolean(activeService))

  useEffect(() => {
    if (activeService) return
    openerRef.current?.focus({ preventScroll: true })
  }, [activeService, openerRef])

  return (
    <Dialog
      open={Boolean(activeService)}
      onClose={close}
      maxWidth={false}
      aria-labelledby={activeService ? `service-title-${activeService.mini.id}` : undefined}
      aria-modal="true"
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: alpha(BRAND.highlight, 0.42),
            backdropFilter: 'blur(6px)',
          },
        },
        paper: {
          sx: {
            m: 0,
            maxWidth: 'none',
            overflow: 'visible',
            background: 'transparent',
            boxShadow: 'none',
          },
        },
      }}
      sx={{ zIndex: theme.zIndex.modal }}
      disableScrollLock
      keepMounted
    >
      <AnimatePresence mode="wait">
        {activeService && (
          <m.div
            key={activeService.mini.id}
            {...(reducedMotion ? { initial: { opacity: 0 } } : {})}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.2 }}
          >
            <ServiceCardExpanded service={activeService} />
          </m.div>
        )}
      </AnimatePresence>
    </Dialog>
  )
}
