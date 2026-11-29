import { IconButton, Tooltip } from '@mui/material'
import { alpha } from '@mui/material/styles'
import { ContactIcon } from './ContactIcon'
import { SmartLink } from '@/components/common/SmartLink'
import type { ContactIconKey } from '@/config/iconKeys'

type ContactLink = {
  id: string
  label: string
  icon: ContactIconKey
  href: string
}

export function ContactIconLink({ item }: { item: ContactLink }) {
  return (
    <Tooltip title={item.label} placement="top">
      <IconButton
        component={SmartLink}
        href={item.href}
        aria-label={item.label}
        sx={{
          width: { xs: 48, sm: 56 },
          height: { xs: 48, sm: 56 },
          color: 'text.primary',
          borderColor: 'text.secondary',
          '&:hover, &:focus-visible': {
            color: 'primary.contrastText',
            backgroundColor: 'primary.main',
            transform: 'translateY(-3px)',
            boxShadow: (theme) => `0 8px 24px ${alpha(theme.brand.accent.main, 0.25)}`,
          },
        }}
      >
        <ContactIcon name={item.icon} />
      </IconButton>
    </Tooltip>
  )
}
