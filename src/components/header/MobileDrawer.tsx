import CloseIcon from '@mui/icons-material/Close'
import { Box, Drawer, IconButton, Stack } from '@mui/material'
import { Logo } from '@/components/common/Logo'
import { NavLinks } from './NavLinks'

type MobileDrawerProps = {
  activeId: string
  open: boolean
  onClose: () => void
}

export function MobileDrawer({ activeId, open, onClose }: MobileDrawerProps) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          id: 'mobile-navigation',
          sx: {
            width: 'min(86vw, 360px)',
            p: 3,
            borderRadius: '24px 0 0 24px',
            backgroundColor: 'background.paper',
          },
        },
      }}
      sx={{ zIndex: (theme) => theme.zIndex.drawer }}
    >
      <Stack spacing={6}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo onClick={onClose} />
          <IconButton onClick={onClose} aria-label="Close navigation menu">
            <CloseIcon />
          </IconButton>
        </Stack>
        <NavLinks activeId={activeId} vertical onNavigate={onClose} />
        <Box aria-hidden="true" />
      </Stack>
    </Drawer>
  )
}
