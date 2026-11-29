import MenuIcon from '@mui/icons-material/Menu'
import { Box, IconButton, Stack, useMediaQuery, useTheme } from '@mui/material'
import { lazy, Suspense, useMemo, useState } from 'react'
import { HEADER_ATTACHED_HEIGHT, HEADER_DETACHED_HEIGHT } from '@/config/constants'
import { SECTIONS } from '@/config/sections'
import { Logo } from '@/components/common/Logo'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useHeaderDetached } from '@/hooks/useHeaderDetached'
import { NavLinks } from './NavLinks'

const MobileDrawer = lazy(() =>
  import('./MobileDrawer').then((module) => ({ default: module.MobileDrawer })),
)

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerLoaded, setDrawerLoaded] = useState(false)
  const detached = useHeaderDetached()
  const theme = useTheme()
  const desktop = useMediaQuery(theme.breakpoints.up('md'))
  const ids = useMemo(() => SECTIONS.map((section) => section.id), [])
  const activeId = useActiveSection(ids)
  const floating = detached || drawerOpen

  return (
    <>
      <Box
        component="header"
        sx={{
          '--nav-active': (currentTheme) => currentTheme.brand.text.primary,
          '--nav-secondary': (currentTheme) => currentTheme.brand.text.secondary,
          '--nav-gradient': (currentTheme) => currentTheme.brand.gradient.brand,
          position: 'fixed',
          zIndex: (currentTheme) => currentTheme.zIndex.appBar,
          top: 0,
          left: 0,
          right: 0,
          px: 0,
          pt: floating ? 1.5 : 0,
          transition: 'padding 320ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          pointerEvents: 'none',
        }}
      >
        <Box
          className={floating ? 'site-header-glass' : undefined}
          sx={{
            pointerEvents: 'auto',
            width: floating ? 'calc(100% - 32px)' : '100%',
            maxWidth: floating ? 1120 : 1440,
            height: floating ? HEADER_DETACHED_HEIGHT : HEADER_ATTACHED_HEIGHT,
            mx: 'auto',
            px: { xs: 2, sm: 3 },
            border: 1,
            borderColor: floating ? 'divider' : 'transparent',
            borderRadius: floating ? 999 : 0,
            backgroundColor: floating ? (currentTheme) => currentTheme.brand.bg.glass : 'transparent',
            backdropFilter: floating ? 'blur(16px) saturate(1.6)' : 'none',
            boxShadow: floating ? (currentTheme) => currentTheme.brand.shadow.card : 'none',
            transition:
              'height 320ms cubic-bezier(0.2, 0.8, 0.2, 1), max-width 320ms cubic-bezier(0.2, 0.8, 0.2, 1), border-radius 320ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 320ms ease, border-color 320ms ease, box-shadow 320ms ease, backdrop-filter 320ms ease',
          }}
        >
          <Stack
            direction="row"
            sx={{ alignItems: 'center', justifyContent: 'space-between', height: '100%' }}
          >
            <Logo compact={floating} />
            {desktop ? (
              <NavLinks activeId={activeId} />
            ) : (
              <IconButton
                onClick={() => {
                  setDrawerLoaded(true)
                  setDrawerOpen(true)
                }}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="mobile-navigation"
                sx={{
                  width: 44,
                  height: 44,
                  backgroundColor: floating ? 'background.paper' : 'transparent',
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Stack>
        </Box>
      </Box>
      {!desktop && drawerLoaded && (
        <Suspense fallback={null}>
          <MobileDrawer activeId={activeId} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
