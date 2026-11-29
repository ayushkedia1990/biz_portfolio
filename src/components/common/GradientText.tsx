import type { PropsWithChildren } from 'react'
import { Box } from '@mui/material'

export function GradientText({ children }: PropsWithChildren) {
  return (
    <Box
      component="span"
      sx={{
        backgroundImage: (theme) => theme.brand.gradient.brand,
        backgroundClip: 'text',
        color: 'transparent',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}
    >
      {children}
    </Box>
  )
}
