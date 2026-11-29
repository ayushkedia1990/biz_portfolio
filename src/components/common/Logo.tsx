import { Box, Typography } from '@mui/material'
import { site } from '@/data'
import { SmartLink } from './SmartLink'

type LogoProps = {
  compact?: boolean
  onClick?: () => void
}

export function Logo({ compact = false, onClick }: LogoProps) {
  return (
    <SmartLink
      href="#home"
      aria-label={`${site.company.name} - home`}
      onClick={onClick}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: 'inherit' }}
    >
      <Box
        component="img"
        src={site.company.logo.src}
        alt={site.company.logo.alt}
        sx={{ display: 'block', width: compact ? 30 : 36, height: compact ? 30 : 36 }}
      />
      {site.company.logo.showWordmark && (
        <Typography
          component="span"
          sx={{
            fontFamily: (theme) => theme.typography.h3.fontFamily,
            fontSize: compact ? '1rem' : '1.08rem',
            fontWeight: 750,
            letterSpacing: '-0.04em',
            whiteSpace: 'nowrap',
          }}
        >
          {site.company.name}
        </Typography>
      )}
    </SmartLink>
  )
}
