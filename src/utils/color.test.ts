import { describe, expect, it } from 'vitest'
import { BRAND } from '@/theme/colors'
import { tokens } from '@/theme/tokens'
import { contrastRatio, mix } from './color'

describe('brand color utilities', () => {
  it('mixes brand colors by the requested proportion', () => {
    expect(mix(BRAND.base, BRAND.highlight, 0.5)).toBe('rgb(133 133 133)')
  })

  it('keeps derived text colors above WCAG AA on the default surface', () => {
    expect(contrastRatio(BRAND.highlight, BRAND.base)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(tokens.text.secondary, tokens.bg.default)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(tokens.text.muted, tokens.bg.subtle)).toBeGreaterThanOrEqual(4.5)
  })
})
