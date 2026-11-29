import { alpha, darken, lighten } from '@mui/material/styles'
import { BRAND } from './colors'
import { mix } from '@/utils/color'

export const tokens = {
  bg: {
    default: BRAND.base,
    subtle: mix(BRAND.base, BRAND.highlight, 0.03),
    glass: alpha(BRAND.base, 0.78),
  },
  text: {
    primary: BRAND.highlight,
    secondary: alpha(BRAND.highlight, 0.70),
    muted: alpha(BRAND.highlight, 0.60),
  },
  border: {
    subtle: alpha(BRAND.highlight, 0.08),
    strong: alpha(BRAND.highlight, 0.16),
  },
  action: {
    fill: BRAND.highlight,
    onFill: BRAND.base,
  },
  accent: {
    main: BRAND.accent,
    light: lighten(BRAND.accent, 0.4),
    dark: darken(BRAND.accent, 0.25),
  },
  gradient: {
    brand: `linear-gradient(135deg, ${darken(BRAND.accent, 0.25)} 0%, ${BRAND.accent} 52%, ${lighten(BRAND.accent, 0.4)} 100%)`,
    glow: `radial-gradient(circle, ${alpha(BRAND.accent, 0.18)} 0%, transparent 72%)`,
  },
  shadow: {
    card: `0 12px 32px -16px ${alpha(BRAND.highlight, 0.22)}`,
    cardHover: `0 24px 48px -20px ${alpha(BRAND.highlight, 0.3)}`,
  },
} as const

export type BrandTokens = typeof tokens
