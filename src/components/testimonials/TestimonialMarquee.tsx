import { Box, Stack } from '@mui/material'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref'
import { ensureMinLength } from '@/utils/array'
import { TestimonialCard } from './TestimonialCard'

type Item = {
  id: string
  name: string
  rating: number
  comment: string
}

type TestimonialMarqueeProps = {
  items: Item[]
  direction: 'left' | 'right'
  secondsPerCard: number
  pauseOnHover: boolean
}

export function TestimonialMarquee({
  items,
  direction,
  secondsPerCard,
  pauseOnHover,
}: TestimonialMarqueeProps) {
  const reducedMotion = useReducedMotionPref()
  const viewportRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(true)
  const duplicatedItems = useMemo(() => ensureMinLength(items, 8), [items])
  const duration = Math.max(12, secondsPerCard * duplicatedItems.length)

  useEffect(() => {
    const element = viewportRef.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry?.isIntersecting ?? true))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  if (items.length === 0) {
    return <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>Client stories will appear here.</Box>
  }

  const accessibleTrack = (
    <Stack direction="row" sx={{ width: 'max-content', pr: 3, gap: 3 }}>
      {duplicatedItems.map((item, index) => (
        <TestimonialCard item={{ ...item, id: `${item.id}-${index}` }} key={`${item.id}-${index}`} />
      ))}
    </Stack>
  )

  return (
    <Box
      ref={viewportRef}
      role="region"
      aria-label="Customer testimonials"
      tabIndex={0}
      sx={{
        overflowX: reducedMotion ? 'auto' : 'hidden',
        scrollSnapType: reducedMotion ? 'x mandatory' : 'none',
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        '&:hover .testimonial-track, &:focus-within .testimonial-track': {
          animationPlayState: pauseOnHover ? 'paused' : undefined,
        },
      }}
    >
      {reducedMotion ? (
        <Stack direction="row" sx={{ width: 'max-content', px: 3, gap: 3 }}>
          {items.map((item) => (
            <Box key={item.id} sx={{ scrollSnapAlign: 'start' }}>
              <TestimonialCard item={item} />
            </Box>
          ))}
        </Stack>
      ) : (
        <Box
          className="testimonial-track"
          sx={{
            display: 'flex',
            width: 'max-content',
            animation: `testimonial-travel ${duration}s linear infinite`,
            animationDirection: direction === 'left' ? 'normal' : 'reverse',
            animationPlayState: isVisible ? 'running' : 'paused',
            willChange: 'transform',
            '@keyframes testimonial-travel': {
              from: { transform: 'translateX(0)' },
              to: { transform: 'translateX(-50%)' },
            },
          }}
        >
          {accessibleTrack}
          <Box aria-hidden="true">{accessibleTrack}</Box>
        </Box>
      )}
    </Box>
  )
}
