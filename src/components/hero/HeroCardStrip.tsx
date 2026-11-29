import { Box, Stack } from '@mui/material';
import type { ServiceViewModel } from '@/data';
import { useServices } from '@/context/ServicesContext';
import { HeroServiceCard } from './HeroServiceCard';

export function HeroCardStrip({ services }: { services: ServiceViewModel[] }) {
  const { openFromElsewhere } = useServices();
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        width: 'calc(100% + 16px)',
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        pb: 2,
        pr: 3,
        '& > *': { flex: '0 0 78%', scrollSnapAlign: 'start' },
      }}
    >
      {services.map((service) => (
        <Box key={service.mini.id} sx={{ height: 250 }}>
          <HeroServiceCard
            service={service}
            onOpen={(id, opener) => void openFromElsewhere(id, opener)}
          />
        </Box>
      ))}
    </Stack>
  );
}
