import { describe, expect, it } from 'vitest'
import { ensureMinLength } from './array'

describe('ensureMinLength', () => {
  it('repeats a short list to the requested count', () => {
    expect(ensureMinLength(['a', 'b'], 5)).toEqual(['a', 'b', 'a', 'b', 'a'])
  })

  it('leaves long and empty lists safe', () => {
    expect(ensureMinLength(['a', 'b'], 1)).toEqual(['a', 'b'])
    expect(ensureMinLength([], 8)).toEqual([])
  })
})
