import { CssBaseline, GlobalStyles, ThemeProvider } from '@mui/material'
import { alpha } from '@mui/material/styles'
import type { PropsWithChildren } from 'react'
import { BRAND } from './colors'
import { theme } from './theme'

export function AppThemeProvider({ children }: PropsWithChildren) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={(currentTheme) => ({
          'html, body, #root': { minHeight: '100%' },
          html: {
            scrollBehavior: 'smooth',
            scrollbarGutter: 'stable',
            '@media (prefers-reduced-motion: reduce)': { scrollBehavior: 'auto' },
          },
          body: { backgroundColor: currentTheme.brand.bg.default },
          '*:focus-visible': {
            outline: `2px solid ${currentTheme.brand.accent.main}`,
            outlineOffset: 3,
          },
          '::selection': {
            background: alpha(currentTheme.brand.accent.main, 0.18),
            color: currentTheme.brand.text.primary,
          },
          '@supports not (backdrop-filter: blur(1px))': {
            '.site-header-glass': { backgroundColor: alpha(BRAND.base, 0.94) },
          },
        })}
      />
      {children}
    </ThemeProvider>
  )
}
