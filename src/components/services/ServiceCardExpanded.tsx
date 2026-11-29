import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import CloseIcon from '@mui/icons-material/Close'
import {
  Box,
  Button,
  Chip,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import { m, useReducedMotion } from 'motion/react'
import type { ServiceViewModel } from '@/data'
import { DynamicIcon } from '@/components/common/DynamicIcon'
import { SmartLink } from '@/components/common/SmartLink'
import { useServices } from '@/context/ServicesContext'

export function ServiceCardExpanded({ service }: { service: ServiceViewModel }) {
  const { close } = useServices()
  const reducedMotion = useReducedMotion()
  const full = service.full
  if (!full) return null

  return (
    <m.div
      layoutId={`service-${service.mini.id}`}
      layout="position"
      {...(reducedMotion ? { initial: { opacity: 0, scale: 0.98 } } : {})}
      animate={{ opacity: 1, scale: 1 }}
      {...(reducedMotion ? { exit: { opacity: 0, scale: 0.98 } } : {})}
      transition={reducedMotion ? { duration: 0.15 } : { type: 'spring', stiffness: 260, damping: 28 }}
      style={{ borderRadius: 28 }}
    >
      <Box
        sx={{
          position: 'relative',
          width: { xs: 'calc(100vw - 24px)', sm: 'min(760px, calc(100vw - 48px))' },
          maxHeight: 'calc(100dvh - 48px)',
          overflowY: 'auto',
          p: { xs: 3, sm: 5, md: 6 },
          pt: { xs: 5, sm: 6 },
          borderRadius: 7,
          backgroundColor: 'background.paper',
          boxShadow: (theme) => theme.brand.shadow.cardHover,
          outline: 0,
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: '0 0 auto',
            height: 4,
            backgroundImage: (theme) => theme.brand.gradient.brand,
          }}
        />
        <IconButton
          onClick={close}
          aria-label="Close"
          sx={{
            position: 'absolute',
            top: { xs: 12, sm: 20 },
            right: { xs: 12, sm: 20 },
            width: 44,
            height: 44,
            backgroundColor: 'background.paper',
          }}
        >
          <CloseIcon />
        </IconButton>
        <Stack spacing={3}>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', pr: 5 }}>
            <m.div layoutId={`icon-${service.mini.id}`} style={{ borderRadius: 12 }}>
              <Box
                sx={{
                  display: 'grid',
                  placeItems: 'center',
                  width: 52,
                  height: 52,
                  flex: '0 0 auto',
                  borderRadius: 3,
                  backgroundColor: (theme) => theme.brand.bg.subtle,
                }}
              >
                <DynamicIcon name={full.icon} fontSize="large" />
              </Box>
            </m.div>
            <m.div layoutId={`title-${service.mini.id}`} layout="position">
              <Typography id={`service-title-${service.mini.id}`} variant="h3" component="h2">
                {full.title}
              </Typography>
            </m.div>
          </Stack>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', sm: '2.25rem' }, maxWidth: 620 }}>
            {full.headline}
          </Typography>
          {full.description.split(/\n{2,}/).map((paragraph) => (
            <Typography key={paragraph} variant="body1" color="text.secondary">
              {paragraph}
            </Typography>
          ))}
          <Stack component="ul" spacing={1.5} sx={{ listStyle: 'none', m: 0, p: 0 }}>
            {full.highlights.map((highlight) => (
              <Stack
                component="li"
                key={highlight}
                direction="row"
                spacing={1.4}
                sx={{ alignItems: 'flex-start' }}
              >
                <CheckCircleOutlineIcon color="secondary" sx={{ mt: '2px', flex: '0 0 auto' }} />
                <Typography variant="body2">{highlight}</Typography>
              </Stack>
            ))}
          </Stack>
          {full.tags && (
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
              {full.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" />
              ))}
            </Stack>
          )}
          {full.link && (
            <Button
              component={SmartLink}
              href={full.link}
              variant="contained"
              endIcon={<ArrowOutwardIcon />}
              sx={{ alignSelf: 'flex-start' }}
            >
              {full.linkLabel ?? 'Learn more'}
            </Button>
          )}
        </Stack>
      </Box>
    </m.div>
  )
}
