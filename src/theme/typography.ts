export const HEADING_FONT = '"Plus Jakarta Sans", sans-serif'
export const BODY_FONT = '"Inter", sans-serif'

export const typography = {
  fontFamily: BODY_FONT,
  h1: {
    fontFamily: HEADING_FONT,
    fontSize: 'clamp(2.5rem, 5vw + 1rem, 4.75rem)',
    lineHeight: 1.05,
    fontWeight: 800,
    letterSpacing: '-0.055em',
  },
  h2: {
    fontFamily: HEADING_FONT,
    fontSize: 'clamp(2rem, 3vw + 1rem, 3rem)',
    lineHeight: 1.1,
    fontWeight: 700,
    letterSpacing: '-0.045em',
  },
  h3: {
    fontFamily: HEADING_FONT,
    fontSize: 'clamp(1.125rem, 1.2vw + 0.85rem, 1.5rem)',
    lineHeight: 1.3,
    fontWeight: 650,
    letterSpacing: '-0.025em',
  },
  body1: {
    fontSize: '1rem',
    lineHeight: 1.7,
  },
  body2: {
    fontSize: '0.9375rem',
    lineHeight: 1.65,
  },
  overline: {
    fontSize: '0.8125rem',
    lineHeight: 1.5,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.14em',
    fontWeight: 650,
  },
}
