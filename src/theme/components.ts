import { alpha, type ThemeOptions } from '@mui/material/styles'
import { BRAND } from './colors'

export const componentOverrides: ThemeOptions['components'] = {
  MuiButton: {
    styleOverrides: {
      root: {
        minHeight: 48,
        borderRadius: 999,
        padding: '12px 24px',
        fontWeight: 600,
        textTransform: 'none',
        transition: 'transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease',
        '&:hover': { transform: 'translateY(-1px)' },
        '&:focus-visible': {
          outline: `2px solid ${BRAND.accent}`,
          outlineOffset: 3,
        },
      },
      contained: {
        boxShadow: 'none',
        '&:hover': { boxShadow: 'none' },
      },
      outlined: {
        borderColor: alpha(BRAND.highlight, 0.16),
      },
    },
  },
  MuiAccordion: {
    styleOverrides: {
      root: {
        boxShadow: 'none',
        backgroundImage: 'none',
        '&::before': { display: 'none' },
        '&.Mui-expanded': { margin: 0 },
      },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        border: `1px solid ${alpha(BRAND.highlight, 0.08)}`,
        transition: 'transform 180ms ease, background-color 180ms ease',
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 999,
        border: `1px solid ${alpha(BRAND.highlight, 0.08)}`,
        fontWeight: 550,
      },
    },
  },
  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        borderRadius: 8,
        padding: '8px 12px',
        fontSize: '0.8125rem',
      },
    },
  },
  MuiRating: {
    styleOverrides: {
      iconEmpty: {
        color: alpha(BRAND.highlight, 0.2),
      },
    },
  },
  MuiLink: {
    styleOverrides: {
      root: {
        color: 'inherit',
        textDecoration: 'none',
        '&:hover': { textDecoration: 'underline' },
      },
    },
  },
}
