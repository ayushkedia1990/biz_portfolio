import { Box } from '@mui/material'
import { SECTIONS } from '@/config/sections'
import { Header } from '@/components/header/Header'
import { ServiceOverlayMount } from '@/components/services/ServiceOverlayMount'
import { Footer } from '@/components/footer/Footer'
import { SectionErrorBoundary } from './SectionErrorBoundary'
import { StyleGuide } from '@/components/dev/StyleGuide'
import { DeferredSection } from './DeferredSection'

export function SiteLayout() {
  return (
    <>
      <Box
        component="a"
        href="#main"
        sx={{
          position: 'fixed',
          zIndex: (theme) => theme.zIndex.tooltip,
          top: 8,
          left: 8,
          p: 1.5,
          borderRadius: 2,
          color: 'primary.contrastText',
          backgroundColor: 'primary.main',
          transform: 'translateY(-160%)',
          '&:focus': { transform: 'translateY(0)' },
        }}
      >
        Skip to content
      </Box>
      <Header />
      <Box component="main" id="main" tabIndex={-1}>
        {SECTIONS.map(({ id, Component }) =>
          id === 'home' ? (
            <SectionErrorBoundary key={id}>
              <Component />
            </SectionErrorBoundary>
          ) : (
            <SectionErrorBoundary key={id}>
              <DeferredSection id={id} Component={Component} />
            </SectionErrorBoundary>
          ),
        )}
      </Box>
      <Footer />
      <ServiceOverlayMount />
      {import.meta.env.DEV && new URLSearchParams(window.location.search).has('styleguide') && (
        <StyleGuide />
      )}
    </>
  )
}
