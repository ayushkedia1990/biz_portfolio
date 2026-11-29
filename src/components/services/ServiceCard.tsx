import AddIcon from '@mui/icons-material/Add'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import { Box, ButtonBase, Stack, Typography } from '@mui/material'
import type { Theme } from '@mui/material/styles'
import { m } from 'motion/react'
import type { ServiceViewModel } from '@/data'
import { DynamicIcon } from '@/components/common/DynamicIcon'
import { SmartLink } from '@/components/common/SmartLink'
import { useServices } from '@/context/ServicesContext'

type ServiceCardProps = {
  service: ServiceViewModel
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { activeServiceId, open } = useServices()
  return (
    <ServiceCardSurface
      service={service}
      expanded={activeServiceId === service.mini.id}
      onActivate={(element) => open(service.mini.id, element)}
    />
  )
}

function ServiceCardSurface({
  service,
  expanded,
  onActivate,
}: {
  service: ServiceViewModel
  expanded: boolean
  onActivate: (element: HTMLElement) => void
}) {
  const { mini, full } = service
  const surfaceSx = {
    display: 'block',
    textAlign: 'left' as const,
    width: '100%',
    minHeight: 270,
    p: 3.5,
    borderRadius: 6,
    border: 1,
    borderColor: 'divider',
    backgroundColor: 'background.paper',
    boxShadow: (theme: Theme) => theme.brand.shadow.card,
    transition: 'border-color 180ms ease, box-shadow 180ms ease',
    '&:hover, &:focus-visible': {
      borderColor: 'secondary.main',
      boxShadow: (theme: Theme) => theme.brand.shadow.cardHover,
    },
  }
  const cardContent = (
    <Stack spacing={2.2} sx={{ alignItems: 'flex-start', height: '100%' }}>
      <m.div layoutId={`icon-${mini.id}`} style={{ borderRadius: 12 }}>
        <Box
          sx={{
            display: 'grid',
            placeItems: 'center',
            width: 52,
            height: 52,
            borderRadius: 3,
            backgroundColor: (theme) => theme.brand.bg.subtle,
            color: 'text.primary',
          }}
        >
          <DynamicIcon name={mini.icon} fontSize="large" />
        </Box>
      </m.div>
      <m.div layoutId={`title-${mini.id}`} layout="position">
        <Typography variant="h3" component="h3">
          {mini.title}
        </Typography>
      </m.div>
      <Typography variant="body2" color="text.secondary">
        {mini.tagline}
      </Typography>
      <Box
        aria-hidden="true"
        sx={{
          ml: 'auto',
          mt: 'auto',
          display: 'grid',
          placeItems: 'center',
          width: 38,
          height: 38,
          borderRadius: '50%',
          border: 1,
          borderColor: 'divider',
          transition: 'transform 180ms ease',
          '.MuiButtonBase-root:hover &': { transform: 'rotate(90deg)' },
        }}
      >
        {full ? <AddIcon fontSize="small" /> : <ArrowOutwardIcon fontSize="small" />}
      </Box>
    </Stack>
  )

  return (
    <m.div
      layoutId={`service-${mini.id}`}
      style={{ borderRadius: 24 }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      data-service-card={mini.id}
    >
      {full ? (
        <ButtonBase
          onClick={(event) => onActivate(event.currentTarget)}
          aria-haspopup="dialog"
          aria-expanded={expanded}
          aria-label={`${mini.title}: ${mini.tagline}`}
          sx={surfaceSx}
        >
          {cardContent}
        </ButtonBase>
      ) : (
        <SmartLink
          href={mini.link || '#contact'}
          aria-label={`${mini.title}: ${mini.tagline}`}
          style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
        >
          <Box sx={surfaceSx}>{cardContent}</Box>
        </SmartLink>
      )}
    </m.div>
  )
}
