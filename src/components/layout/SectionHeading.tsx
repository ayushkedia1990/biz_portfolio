import { Stack, Typography } from '@mui/material'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <Stack
      spacing={1.5}
      sx={{
        alignItems: align === 'center' ? 'center' : 'flex-start',
        textAlign: align,
        maxWidth: 760,
        mx: align === 'center' ? 'auto' : 0,
        mb: { xs: 5, md: 7 },
      }}
    >
      <Typography variant="overline" color="text.secondary">
        {eyebrow}
      </Typography>
      <Typography id={id} component="h2" variant="h2">
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620 }}>
          {subtitle}
        </Typography>
      )}
    </Stack>
  )
}
