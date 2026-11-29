import { Box, Button, Card, Chip, Stack, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'

export function StyleGuide() {
  const theme = useTheme()
  return (
    <Box sx={{ position: 'fixed', inset: 0, zIndex: theme.zIndex.modal + 1, overflow: 'auto', p: 5, backgroundColor: 'background.default' }}>
      <Stack spacing={4} sx={{ maxWidth: 900, mx: 'auto' }}>
        <Typography variant="h2">Theme style guide</Typography>
        <Stack direction="row" sx={{ gap: 2, flexWrap: 'wrap' }}>
          {Object.entries({
            Base: theme.brand.bg.default,
            Subtle: theme.brand.bg.subtle,
            Highlight: theme.brand.text.primary,
            Accent: theme.brand.accent.main,
          }).map(([label, color]) => (
            <Stack key={label} spacing={1}>
              <Box sx={{ width: 140, height: 72, borderRadius: 3, backgroundColor: color, border: 1, borderColor: 'divider' }} />
              <Typography variant="caption">{label}</Typography>
            </Stack>
          ))}
        </Stack>
        <Stack direction="row" sx={{ gap: 2 }}>
          <Button variant="contained">Primary button</Button>
          <Button variant="outlined">Outlined button</Button>
          <Chip label="Theme chip" />
        </Stack>
        <Card sx={{ p: 4, borderRadius: 6, boxShadow: theme.brand.shadow.card }}>
          <Typography variant="h3">Gradient sample</Typography>
          <Box sx={{ height: 8, mt: 2, borderRadius: 99, backgroundImage: theme.brand.gradient.brand }} />
        </Card>
      </Stack>
    </Box>
  )
}
