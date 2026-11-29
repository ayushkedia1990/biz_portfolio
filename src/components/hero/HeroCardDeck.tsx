import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Box, IconButton, Stack } from '@mui/material';
import { m, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { ServiceViewModel } from '@/data';
import { useServices } from '@/context/ServicesContext';
import { HeroServiceCard } from './HeroServiceCard';

type HeroCardDeckProps = {
  services: ServiceViewModel[];
  maxCards: number;
  autoplayMs: number;
};

export function HeroCardDeck({ services, maxCards, autoplayMs }: HeroCardDeckProps) {
  const reducedMotion = useReducedMotion();
  const [frontIndex, setFrontIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const { openFromElsewhere } = useServices();
  const cards = services.slice(0, maxCards);

  useEffect(() => {
    if (reducedMotion || paused || autoplayMs <= 0 || cards.length < 2) return;
    const timer = window.setInterval(
      () => setFrontIndex((current) => (current + 1) % cards.length),
      autoplayMs,
    );
    return () => window.clearInterval(timer);
  }, [autoplayMs, cards.length, paused, reducedMotion]);

  const change = (step: number) => {
    setFrontIndex((current) => (current + step + cards.length) % cards.length);
  };
  if (cards.length === 0) return null;

  return (
    <Stack
      role="region"
      aria-label="Our services"
      spacing={2.5}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setFocused(false);
        }
      }}
      sx={{ width: '100%', maxWidth: 470, mx: 'auto', alignItems: 'center' }}
    >
      <Box sx={{ position: 'relative', width: '100%', height: { xs: 260, sm: 290, lg: 320 } }}>
        {cards.map((service, index) => {
          const position = (index - frontIndex + cards.length) % cards.length;
          if (position > 3) return null;
          return (
            <m.div
              key={service.mini.id}
              initial={false}
              animate={{
                x: position * 12,
                y: position * 12,
                rotate: position * 2,
                scale: 1 - position * 0.045,
                opacity: 1 - position * 0.13,
              }}
              transition={
                reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 28 }
              }
              aria-hidden={position > 0}
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: cards.length - position,
                pointerEvents: position === 0 ? 'auto' : 'none',
              }}
            >
              <HeroServiceCard
                service={service}
                onOpen={(id, opener) => void openFromElsewhere(id, opener)}
                front={position === 0}
              />
            </m.div>
          );
        })}
      </Box>
      {cards.length > 1 && (
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <IconButton
            aria-label="Previous service"
            onClick={() => change(-1)}
            size="small"
            sx={{ width: 44, height: 44 }}
          >
            <ArrowBackIosNewIcon fontSize="small" />
          </IconButton>
          {cards.map((service, index) => (
            <Box
              key={service.mini.id}
              component="button"
              type="button"
              aria-label={`Show card ${index + 1} of ${cards.length}`}
              aria-current={index === frontIndex ? 'true' : undefined}
              onClick={() => setFrontIndex(index)}
              sx={{
                display: 'grid',
                placeItems: 'center',
                width: 44,
                height: 44,
                p: 0,
                border: 0,
                borderRadius: '50%',
                cursor: 'pointer',
                background: 'transparent',
                '&::before': {
                  content: '""',
                  display: 'block',
                  width: index === frontIndex ? 24 : 8,
                  height: 8,
                  borderRadius: 999,
                  background:
                    index === frontIndex ? (theme) => theme.brand.gradient.brand : 'divider',
                  transition: 'width 180ms ease',
                },
              }}
            >
              <Box
                component="span"
                sx={{
                  position: 'absolute',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                  clip: 'rect(0, 0, 0, 0)',
                  whiteSpace: 'nowrap',
                }}
              >
                {`Show card ${index + 1} of ${cards.length}`}
              </Box>
            </Box>
          ))}
          <IconButton
            aria-label="Next service"
            onClick={() => change(1)}
            size="small"
            sx={{ width: 44, height: 44 }}
          >
            <ArrowForwardIosIcon fontSize="small" />
          </IconButton>
        </Stack>
      )}
      <Box
        component="ul"
        sx={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          clipPath: 'inset(50%)',
          p: 0,
          m: 0,
        }}
      >
        {cards.map((item) => (
          <li key={item.mini.id}>{item.mini.title}</li>
        ))}
      </Box>
    </Stack>
  );
}
