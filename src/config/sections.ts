import { lazy } from 'react'
import { Hero } from '@/components/hero/Hero'

const ServicesSection = lazy(() =>
  import('@/components/services/ServicesSection').then((module) => ({
    default: module.ServicesSection,
  })),
)
const TestimonialsSection = lazy(() =>
  import('@/components/testimonials/TestimonialsSection').then((module) => ({
    default: module.TestimonialsSection,
  })),
)
const FaqSection = lazy(() =>
  import('@/components/faq/FaqSection').then((module) => ({
    default: module.FaqSection,
  })),
)
const LazyContactSection = lazy(() =>
  import('@/components/contact/ContactSection').then((module) => ({
    default: module.ContactSection,
  })),
)

export const SECTIONS = [
  { id: 'home', Component: Hero, showInNav: true },
  { id: 'services', Component: ServicesSection, showInNav: true },
  { id: 'testimonials', Component: TestimonialsSection, showInNav: true },
  { id: 'faq', Component: FaqSection, showInNav: true },
  { id: 'contact', Component: LazyContactSection, showInNav: true },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']
