import { Suspense, lazy } from 'react'
import { useServices } from '@/context/ServicesContext'

const ServiceOverlay = lazy(() =>
  import('./ServiceOverlay').then((module) => ({ default: module.ServiceOverlay })),
)

export function ServiceOverlayMount() {
  const { activeServiceId } = useServices()
  if (!activeServiceId) return null
  return (
    <Suspense fallback={null}>
      <ServiceOverlay />
    </Suspense>
  )
}
