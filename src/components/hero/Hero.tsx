import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import { Box, Button, Chip, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import { services, site } from '@/data'
import { GradientText } from '@/components/common/GradientText'
import { SmartLink } from '@/components/common/SmartLink'
import { Reveal } from '@/components/layout/Reveal'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { HeroBackground } from './HeroBackground'
import { HeroCardDeck } from './HeroCardDeck'
import { HeroCardStrip } from './HeroCardStrip'

export function Hero() {
  const { hero } = site
  const theme = useTheme()
  const desktop = useMediaQuery(theme.breakpoints.up('md'))
  return (
    <SectionWrapper id="home" labelledBy="home-title" fullHeight>
      <HeroBackground />
      <Box
        sx={{
          '--hero-glow': (currentTheme) => currentTheme.brand.gradient.glow,
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(0, 0.95fr)' },
          gap: { xs: 5, md: 4, lg: 8 },
          alignItems: 'center',
          width: '100%',
          py: { xs: 5, md: 7 },
        }}
      >
        <Reveal>
          <Stack spacing={3} sx={{ alignItems: 'flex-start', maxWidth: 620 }}>
            <Chip
              label={hero.eyebrow}
              icon={<Box component="span" sx={{ width: 7, height: 7, borderRadius: '50%', backgroundImage: (currentTheme) => currentTheme.brand.gradient.brand }} />}
              sx={{ backgroundColor: 'background.paper', px: 0.5 }}
            />
            <Typography id="home-title" component="h1" variant="h1">
              {hero.headline.before}
              <GradientText>{hero.headline.highlight}</GradientText>
              {hero.headline.after}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 540 }}>
              {hero.subheadline}
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 0.5 }}>
              <Button
                component={SmartLink}
                href={hero.primaryCta.target}
                variant="contained"
                endIcon={<ArrowOutwardIcon />}
              >
                {hero.primaryCta.label}
              </Button>
              <Button component={SmartLink} href={hero.secondaryCta.target} variant="outlined">
                {hero.secondaryCta.label}
              </Button>
            </Stack>
            {hero.trustLine && (
              <Typography variant="body2" color="text.secondary" sx={{ pt: 1 }}>
                {hero.trustLine}
              </Typography>
            )}
          </Stack>
        </Reveal>
        <Box sx={{ minWidth: 0 }}>
          {desktop ? (
            <HeroCardDeck
              services={services}
              maxCards={hero.deck.maxCards}
              autoplayMs={hero.deck.autoplayMs}
            />
          ) : (
            <HeroCardStrip services={services} />
          )}
        </Box>
      </Box>
    </SectionWrapper>
  )
}
