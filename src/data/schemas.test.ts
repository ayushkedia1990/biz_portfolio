import { describe, expect, it } from 'vitest'
import { serviceMiniSchema, testimonialsSchema } from './schemas'

describe('content schemas', () => {
  it('accepts a registered service icon and rejects unknown icons', () => {
    const service = {
      id: 'ai',
      title: 'AI',
      tagline: 'An AI service',
      icon: 'Psychology',
      link: '#contact',
    }
    expect(serviceMiniSchema.safeParse(service).success).toBe(true)
    expect(serviceMiniSchema.safeParse({ ...service, icon: 'NotRegistered' }).success).toBe(false)
  })

  it('only accepts ratings between zero and five in half-star increments', () => {
    const testimonial = {
      settings: { direction: 'left', secondsPerCard: 6, pauseOnHover: true },
      items: [{ id: 'one', name: 'Client', rating: 4.5, comment: 'A helpful team.' }],
    }
    expect(testimonialsSchema.safeParse(testimonial).success).toBe(true)
    expect(
      testimonialsSchema.safeParse({
        ...testimonial,
        items: [{ ...testimonial.items[0], rating: 4.3 }],
      }).success,
    ).toBe(false)
  })
})
