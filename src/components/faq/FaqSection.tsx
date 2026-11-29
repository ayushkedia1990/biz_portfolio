import { Stack } from '@mui/material'
import { useState } from 'react'
import { faq, site } from '@/data'
import { Reveal } from '@/components/layout/Reveal'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { FaqItem } from './FaqItem'

export function FaqSection() {
  const copy = site.sections.faq
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    faq.settings.defaultOpenId ? [faq.settings.defaultOpenId] : [],
  )

  const toggle = (id: string) => {
    setExpandedIds((current) => {
      if (current.includes(id)) return current.filter((value) => value !== id)
      return faq.settings.allowMultipleOpen ? [...current, id] : [id]
    })
  }

  return (
    <SectionWrapper id="faq" labelledBy="faq-title">
      <Reveal>
        <SectionHeading
          id="faq-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />
      </Reveal>
      <Stack sx={{ maxWidth: 800, mx: 'auto', borderTop: 1, borderColor: 'divider' }}>
        {faq.items.map((item) => (
          <FaqItem
            key={item.id}
            {...item}
            expanded={expandedIds.includes(item.id)}
            onChange={() => toggle(item.id)}
          />
        ))}
      </Stack>
    </SectionWrapper>
  )
}
