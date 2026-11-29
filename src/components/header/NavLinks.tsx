import { Box, Stack } from '@mui/material'
import { m } from 'motion/react'
import { SECTIONS } from '@/config/sections'
import { site } from '@/data'
import type { SectionId } from '@/config/sections'
import { SmartLink } from '@/components/common/SmartLink'

function labelFor(id: SectionId): string {
  if (id === 'home') return site.hero.navLabel
  return site.sections[id].navLabel
}

type NavLinksProps = {
  activeId: string
  onNavigate?: () => void
  vertical?: boolean
}

export function NavLinks({ activeId, onNavigate, vertical = false }: NavLinksProps) {
  return (
    <Stack
      component="nav"
      aria-label="Primary"
      direction={vertical ? 'column' : 'row'}
      spacing={vertical ? 1 : 0.5}
      sx={{ alignItems: vertical ? 'stretch' : 'center' }}
    >
      {SECTIONS.filter((section) => section.showInNav).map(({ id }) => (
        <Box key={id} sx={{ position: 'relative' }}>
          <SmartLink
            href={`#${id}`}
            onClick={onNavigate}
            aria-current={activeId === id ? 'location' : undefined}
            style={{
              position: 'relative',
              display: 'block',
              padding: vertical ? '14px 18px' : '12px 14px',
              color: activeId === id ? 'var(--nav-active)' : 'var(--nav-secondary)',
              fontSize: vertical ? '1.1rem' : '0.9rem',
              fontWeight: activeId === id ? 650 : 500,
              whiteSpace: 'nowrap',
              textDecoration: 'none',
              transition: 'color 180ms ease',
            }}
          >
            {labelFor(id)}
          </SmartLink>
          {activeId === id && (
            <m.div
              layoutId="active-nav"
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: vertical ? 18 : 14,
                right: vertical ? 18 : 14,
                bottom: vertical ? 8 : 5,
                height: 2,
                borderRadius: 2,
                background: 'var(--nav-gradient)',
              }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            />
          )}
        </Box>
      ))}
    </Stack>
  )
}
