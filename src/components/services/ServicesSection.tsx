import { Box, Stack } from '@mui/material'
import { services, site } from '@/data'
import { Reveal } from '@/components/layout/Reveal'
import { SectionHeading } from '@/components/layout/SectionHeading'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { ServiceCard } from './ServiceCard'

export function ServicesSection() {
  const copy = site.sections.services
  return (
    <SectionWrapper id="services" labelledBy="services-title">
      <Reveal>
        <SectionHeading
          id="services-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />
      </Reveal>
      {services.length > 0 ? (
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 3,
            '& > *': {
              flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 24px)', lg: '1 1 240px' },
              maxWidth: { xs: '100%', sm: 'calc(50% - 12px)', lg: '360px' },
            },
          }}
        >
          {services.map((service) => (
            <Reveal key={service.mini.id}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </Box>
      ) : (
        <Stack sx={{ alignItems: 'center', py: 4, color: 'text.secondary' }}>
          We are refreshing our services. Please get in touch to learn more.
        </Stack>
      )}
    </SectionWrapper>
  )
}
