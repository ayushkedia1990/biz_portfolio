import { z } from 'zod'
import { isContactIconKey, isServiceIconKey, type ContactIconKey, type ServiceIconKey } from '../config/iconKeys'

const serviceIconSchema = z.custom<ServiceIconKey>(
  (value): value is ServiceIconKey => typeof value === 'string' && isServiceIconKey(value),
  'Unknown service icon key',
)
const contactIconSchema = z.custom<ContactIconKey>(
  (value): value is ContactIconKey => typeof value === 'string' && isContactIconKey(value),
  'Unknown contact icon key',
)
const serviceLinkSchema = z.string().refine(
  (value) => value === '' || /^(#[-\w]+|\/(?!\/)|https?:\/\/)/i.test(value),
  'Expected a section hash, site path, or http(s) URL',
)
const hrefSchema = z.string().refine(
  (value) => /^(mailto:|tel:|https?:\/\/)/i.test(value),
  'Expected a mailto, tel, or http(s) URL',
)

const sectionCopySchema = z.object({
  navLabel: z.string().min(1),
  eyebrow: z.string(),
  title: z.string().min(1),
  subtitle: z.string(),
})

export const siteSchema = z.object({
  company: z.object({
    name: z.string().min(1),
    tagline: z.string(),
    logo: z.object({
      src: z.string().min(1),
      alt: z.string().min(1),
      showWordmark: z.boolean(),
    }),
  }),
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  hero: z.object({
    navLabel: z.string().min(1),
    eyebrow: z.string(),
    headline: z.object({
      before: z.string(),
      highlight: z.string(),
      after: z.string(),
    }),
    subheadline: z.string(),
    primaryCta: z.object({ label: z.string().min(1), target: z.string().min(1) }),
    secondaryCta: z.object({ label: z.string().min(1), target: z.string().min(1) }),
    trustLine: z.string().optional(),
    deck: z.object({
      autoplayMs: z.number().int().nonnegative(),
      maxCards: z.number().int().positive(),
    }),
  }),
  sections: z.object({
    services: sectionCopySchema,
    testimonials: sectionCopySchema,
    faq: sectionCopySchema,
    contact: sectionCopySchema,
  }),
  footer: z.object({ text: z.string() }),
})

export const serviceMiniSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  tagline: z.string(),
  icon: serviceIconSchema,
  link: serviceLinkSchema,
})

export const serviceFullSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  headline: z.string().min(1),
  description: z.string().min(1),
  highlights: z.array(z.string()),
  tags: z.array(z.string()).optional(),
  icon: serviceIconSchema,
  link: serviceLinkSchema,
  linkLabel: z.string().optional(),
})

export const testimonialsSchema = z.object({
  settings: z.object({
    direction: z.enum(['left', 'right']),
    secondsPerCard: z.number().positive(),
    pauseOnHover: z.boolean(),
  }),
  items: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      rating: z.number().min(0).max(5).multipleOf(0.5),
      comment: z.string().min(1),
    }),
  ),
})

export const faqSchema = z.object({
  settings: z.object({
    allowMultipleOpen: z.boolean(),
    defaultOpenId: z.string(),
  }),
  items: z.array(
    z.object({
      id: z.string().min(1),
      question: z.string().min(1),
      answer: z.string().min(1),
    }),
  ),
})

export const contactsSchema = z.object({
  items: z.array(
    z.object({
      id: z.string().min(1),
      label: z.string().min(1),
      icon: contactIconSchema,
      href: hrefSchema,
    }),
  ),
})

export const serviceMiniFileSchema = z.object({ services: z.array(serviceMiniSchema) })
export const serviceFullFileSchema = z.object({ services: z.array(serviceFullSchema) })

export type SiteContent = z.infer<typeof siteSchema>
export type ServiceMini = z.infer<typeof serviceMiniSchema>
export type ServiceFull = z.infer<typeof serviceFullSchema>
export type TestimonialContent = z.infer<typeof testimonialsSchema>
export type FaqContent = z.infer<typeof faqSchema>
export type ContactsContent = z.infer<typeof contactsSchema>
