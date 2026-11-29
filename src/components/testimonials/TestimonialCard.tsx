import { Card, Rating, Stack, Typography } from '@mui/material'

type TestimonialCardProps = {
  item: {
    id: string
    name: string
    rating: number
    comment: string
  }
}

export function TestimonialCard({ item }: TestimonialCardProps) {
  return (
    <Card
      variant="outlined"
      sx={{
        display: 'flex',
        flex: '0 0 auto',
        width: { xs: 280, sm: 320 },
        minHeight: 208,
        p: 3,
        borderRadius: 6,
        borderColor: 'divider',
        backgroundColor: 'background.paper',
        boxShadow: (theme) => theme.brand.shadow.card,
      }}
    >
      <Stack spacing={1.5} sx={{ height: '100%' }}>
        <Rating
          value={item.rating}
          precision={0.5}
          readOnly
          size="small"
          aria-label={`${item.rating} out of 5 stars`}
        />
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            overflow: 'hidden',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 4,
          }}
        >
          {item.comment}
        </Typography>
        <Typography variant="subtitle2" sx={{ mt: 'auto !important', fontWeight: 700 }}>
          {item.name}
        </Typography>
      </Stack>
    </Card>
  )
}
