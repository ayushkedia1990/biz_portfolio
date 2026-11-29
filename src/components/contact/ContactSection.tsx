import { Stack } from '@mui/material'
import { contacts, site } from '@/data'
import { Reveal } from '@/components/layout/Reveal'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { ContactIconLink } from './ContactIconLink'

export function ContactSection() {
  const copy = site.sections.contact
  return (
    <SectionWrapper id="contact" labelledBy="contact-title" tone="subtle">
      <Reveal>
        <SectionHeading
          id="contact-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />
      </Reveal>
      <Stack
        direction="row"
        sx={{ justifyContent: 'center', flexWrap: 'wrap', gap: { xs: 1.5, sm: 2.5 } }}
      >
        {contacts.items.map((item) => (
          <ContactIconLink key={item.id} item={item} />
        ))}
      </Stack>
    </SectionWrapper>
  )
}
