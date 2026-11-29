import { Box } from '@mui/material'
import { m, useReducedMotion } from 'motion/react'

export function HeroBackground() {
  const reducedMotion = useReducedMotion()
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {[0, 1, 2].map((index) => (
        <m.div
          key={index}
          {...(!reducedMotion
            ? {
                animate: {
                  x: [0, 16, -10, 0],
                  y: [0, -14, 8, 0],
                  scale: [1, 1.06, 0.96, 1],
                },
              }
            : {})}
          transition={{ duration: 24 + index * 3, repeat: Infinity, ease: 'easeInOut', delay: index * 2 }}
          style={{
            position: 'absolute',
            width: index === 1 ? 390 : 300,
            height: index === 1 ? 390 : 300,
            borderRadius: '50%',
            filter: 'blur(60px)',
            opacity: 0.8,
            background: 'var(--hero-glow)',
            top: index === 0 ? '3%' : index === 1 ? '38%' : '70%',
            left: index === 0 ? '55%' : index === 1 ? '78%' : '30%',
          }}
        />
      ))}
    </Box>
  )
}
