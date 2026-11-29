import { createTheme, type Shadows } from '@mui/material/styles'
import { BRAND } from './colors'
import { componentOverrides } from './components'
import { tokens } from './tokens'
import { typography } from './typography'

const shadows: Shadows = [
  'none',
  tokens.shadow.card,
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
]

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: BRAND.highlight,
      contrastText: BRAND.base,
    },
    secondary: {
      main: BRAND.accent,
    },
    background: {
      default: tokens.bg.default,
      paper: tokens.bg.default,
    },
    text: {
      primary: tokens.text.primary,
      secondary: tokens.text.secondary,
    },
    divider: tokens.border.subtle,
  },
  typography,
  shape: {
    borderRadius: 4,
  },
  shadows,
  components: componentOverrides,
  brand: tokens,
})
