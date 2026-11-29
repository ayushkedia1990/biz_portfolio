import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { Box, ButtonBase, Stack, Typography, type SxProps } from '@mui/material';
import type { Theme } from '@mui/material/styles';
import type { ServiceViewModel } from '@/data';
import { DynamicIcon } from '@/components/common/DynamicIcon';
import { SmartLink } from '@/components/common/SmartLink';

type HeroServiceCardProps = {
  service: ServiceViewModel;
  onOpen: (id: string, opener: HTMLElement) => void;
  tabIndex?: number;
  front?: boolean;
};

export function HeroServiceCard({
  service,
  onOpen,
  tabIndex = 0,
  front = true,
}: HeroServiceCardProps) {
  const content = (
    <Stack spacing={2.2} sx={{ justifyContent: 'space-between', height: '100%' }}>
      <Box
        sx={{
          display: 'grid',
          placeItems: 'center',
          width: 52,
          height: 52,
          borderRadius: 3,
          backgroundColor: (theme) => theme.brand.bg.subtle,
        }}
      >
        <DynamicIcon name={service.mini.icon} fontSize="large" />
      </Box>
      <Stack spacing={0.8}>
        <Typography variant="h3" component="h3">
          {service.mini.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {service.mini.tagline}
        </Typography>
      </Stack>
      <Box sx={{ alignSelf: 'flex-end', color: 'text.secondary' }} aria-hidden="true">
        <ArrowOutwardIcon fontSize="small" />
      </Box>
    </Stack>
  );
  const cardSx: SxProps<Theme> = {
    display: 'block',
    width: '100%',
    height: '100%',
    p: 3.5,
    textAlign: 'left',
    border: 1,
    borderColor: 'divider',
    borderRadius: 6,
    backgroundColor: 'background.paper',
    boxShadow: (theme) => theme.brand.shadow.card,
    transition: 'border-color 180ms ease, box-shadow 180ms ease',
    '&:hover, &:focus-visible': {
      borderColor: 'secondary.main',
      boxShadow: (theme) => theme.brand.shadow.cardHover,
    },
  };
  const ariaLabel = `${service.mini.title}: ${service.mini.tagline}`;

  if (service.full) {
    return (
      <ButtonBase
        onClick={(event) => onOpen(service.mini.id, event.currentTarget)}
        tabIndex={front ? tabIndex : -1}
        aria-haspopup="dialog"
        aria-label={ariaLabel}
        sx={cardSx}
      >
        {content}
      </ButtonBase>
    );
  }

  if (service.mini.link) {
    return (
      <ButtonBase
        component={SmartLink}
        href={service.mini.link}
        tabIndex={front ? tabIndex : -1}
        aria-label={ariaLabel}
        sx={cardSx}
      >
        {content}
      </ButtonBase>
    );
  }

  return (
    <Box aria-label={ariaLabel} sx={cardSx}>
      {content}
    </Box>
  );
}
