import { z } from 'zod'
import {
  contactsSchema,
  faqSchema,
  serviceFullSchema,
  serviceMiniSchema,
  siteSchema,
  testimonialsSchema,
  type ServiceFull,
  type ServiceMini,
} from './schemas'
import type { ServiceViewModel } from './types'
import siteJson from '@/content/site.json'
import miniJson from '@/content/services.mini.json'
import fullJson from '@/content/services.full.json'
import testimonialsJson from '@/content/testimonials.json'
import faqJson from '@/content/faq.json'
import contactsJson from '@/content/contacts.json'

export const site = siteSchema.parse(siteJson)
export const testimonials = testimonialsSchema.parse(testimonialsJson)
export const faq = faqSchema.parse(faqJson)
export const contacts = contactsSchema.parse(contactsJson)

function parseItems<T extends { id: string }>(
  fileName: string,
  items: unknown[],
  schema: z.ZodType<T>,
): T[] {
  const parsed: T[] = []
  const seenIds = new Set<string>()
  items.forEach((item, index) => {
    const result = schema.safeParse(item)
    if (!result.success) {
      console.error(`${fileName}[${index}] is invalid: ${result.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('; ')}`)
      return
    }
    const id = (result.data as { id: string }).id
    if (seenIds.has(id)) {
      console.error(`${fileName}[${index}] duplicates id "${id}"; keeping the first entry`)
      return
    }
    seenIds.add(id)
    parsed.push(result.data)
  })
  return parsed
}

const miniServices = parseItems<ServiceMini>('services.mini.json', miniJson.services, serviceMiniSchema)
const fullServices = parseItems<ServiceFull>('services.full.json', fullJson.services, serviceFullSchema)
const fullById = new Map(fullServices.map((service) => [service.id, service]))

for (const service of miniServices) {
  if (!fullById.has(service.id)) {
    console.warn(`services.full.json is missing "${service.id}"; the service will not expand`)
  }
}
for (const service of fullServices) {
  if (!miniServices.some((item) => item.id === service.id)) {
    console.warn(`services.full.json contains "${service.id}" without a mini entry`)
  }
}

export const services: ServiceViewModel[] = miniServices.map((mini) => ({
  mini,
  full: fullById.get(mini.id) ?? null,
}))
