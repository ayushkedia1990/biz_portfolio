import contactsJson from '../src/content/contacts.json'
import { z } from 'zod'
import faqJson from '../src/content/faq.json'
import fullJson from '../src/content/services.full.json'
import miniJson from '../src/content/services.mini.json'
import siteJson from '../src/content/site.json'
import testimonialsJson from '../src/content/testimonials.json'
import {
  contactsSchema,
  faqSchema,
  serviceFullFileSchema,
  serviceMiniFileSchema,
  siteSchema,
  testimonialsSchema,
} from '../src/data/schemas'

let errors = 0
let warnings = 0

function reportFile<T>(name: string, schema: z.ZodType<T>, data: unknown): T | undefined {
  const result = schema.safeParse(data)
  if (!result.success) {
    for (const issue of result.error.issues) {
      console.error(`ERROR ${name}${issue.path.length ? `.${issue.path.join('.')}` : ''}: ${issue.message}`)
      errors += 1
    }
    return undefined
  }
  console.log(`OK    ${name}`)
  return result.data
}

reportFile('site.json', siteSchema, siteJson)
const mini = reportFile('services.mini.json', serviceMiniFileSchema, miniJson)
const full = reportFile('services.full.json', serviceFullFileSchema, fullJson)
const testimonials = reportFile('testimonials.json', testimonialsSchema, testimonialsJson)
const faq = reportFile('faq.json', faqSchema, faqJson)
const contacts = reportFile('contacts.json', contactsSchema, contactsJson)

function findDuplicateIds(file: string, items: { id: string }[] | undefined) {
  if (!items) return
  const seen = new Set<string>()
  items.forEach((item, index) => {
    if (seen.has(item.id)) {
      console.error(`ERROR ${file}.items[${index}]: duplicate id "${item.id}"`)
      errors += 1
    }
    seen.add(item.id)
  })
}

findDuplicateIds('services.mini.json', mini?.services)
findDuplicateIds('services.full.json', full?.services)
findDuplicateIds('testimonials.json', testimonials?.items)
findDuplicateIds('faq.json', faq?.items)
findDuplicateIds('contacts.json', contacts?.items)

if (mini && full) {
  const miniIds = new Set(mini.services.map((service) => service.id))
  const fullIds = new Set(full.services.map((service) => service.id))
  for (const id of miniIds) {
    if (!fullIds.has(id)) {
      console.error(`ERROR services.full.json: missing matching entry for "${id}"`)
      errors += 1
    }
  }
  for (const id of fullIds) {
    if (!miniIds.has(id)) {
      console.warn(`WARN  services.full.json: "${id}" has no mini entry and will not be shown`)
      warnings += 1
    }
  }
}

if (errors > 0) {
  console.error(`Content validation failed with ${errors} error(s) and ${warnings} warning(s).`)
  process.exitCode = 1
} else {
  console.log(`Content validation passed with ${warnings} warning(s).`)
}
