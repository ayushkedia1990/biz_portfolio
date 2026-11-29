import type { BrandTokens } from './tokens'

declare module '@mui/material/styles' {
  interface Theme {
    brand: BrandTokens
  }

  interface ThemeOptions {
    brand?: BrandTokens
  }
}
