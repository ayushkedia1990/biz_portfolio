import { ServicesProvider } from '@/context/ServicesContext'
import { SiteLayout } from '@/components/layout/SiteLayout'

export default function App() {
  return (
    <ServicesProvider>
      <SiteLayout />
    </ServicesProvider>
  )
}
