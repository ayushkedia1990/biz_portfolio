import { Stack } from '@mui/material';
import { site, testimonials } from '@/data';
import { Reveal } from '@/components/layout/Reveal';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { TestimonialMarquee } from './TestimonialMarquee';

export function TestimonialsSection() {
  const copy = site.sections.testimonials;
  return (
    <SectionWrapper id="testimonials" labelledBy="testimonials-title" tone="subtle">
      <Reveal>
        <SectionHeading
          id="testimonials-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />
      </Reveal>
      <Stack sx={{ mx: { xs: -2, sm: -3 } }}>
        <TestimonialMarquee
          items={testimonials.items}
          direction={testimonials.settings.direction}
          secondsPerCard={testimonials.settings.secondsPerCard}
          pauseOnHover={testimonials.settings.pauseOnHover}
        />
      </Stack>
    </SectionWrapper>
  );
}
