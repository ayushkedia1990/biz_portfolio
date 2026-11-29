import { Box, Container } from '@mui/material'
import type { PropsWithChildren } from 'react'
import {
  HEADER_ATTACHED_HEIGHT,
  HEADER_DETACHED_HEIGHT,
  SECTION_SCROLL_OFFSET,
} from '@/config/constants'

type SectionWrapperProps = PropsWithChildren<{
  id: string
  labelledBy: string
  tone?: 'base' | 'subtle'
  fullHeight?: boolean
}>

export function SectionWrapper({
  id,
  labelledBy,
  tone = 'base',
  fullHeight = false,
  children,
}: SectionWrapperProps) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={labelledBy}
      tabIndex={-1}
      sx={{
        position: 'relative',
        display: fullHeight ? 'flex' : 'block',
        alignItems: fullHeight ? 'center' : undefined,
        minHeight: fullHeight ? '100svh' : undefined,
        scrollMarginTop: `${HEADER_DETACHED_HEIGHT + SECTION_SCROLL_OFFSET}px`,
        pt: fullHeight ? `${HEADER_ATTACHED_HEIGHT}px` : { xs: 6, sm: 8, lg: 10 },
        pb: fullHeight ? { xs: 0, md: 2 } : { xs: 8, sm: 10, lg: 12 },
        backgroundColor:
          tone === 'subtle' ? (theme) => theme.brand.bg.subtle : 'background.default',
      }}
    >
      <Container maxWidth="lg" sx={{ width: '100%' }}>{children}</Container>
    </Box>
  )
}
