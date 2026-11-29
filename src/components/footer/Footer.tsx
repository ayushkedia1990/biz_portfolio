import { Box, Container, Stack, Typography } from '@mui/material'
import { site } from '@/data'
import { Logo } from '@/components/common/Logo'

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        borderTop: 1,
        borderColor: 'divider',
        backgroundColor: 'background.paper',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
        >
          <Logo compact />
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {site.company.name}. {site.footer.text}
          </Typography>
        </Stack>
      </Container>
    </Box>
  )
}
