import EmailIcon from '@mui/icons-material/Email'
import GitHubIcon from '@mui/icons-material/GitHub'
import InstagramIcon from '@mui/icons-material/Instagram'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import PhoneIcon from '@mui/icons-material/Phone'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import type { ContactIconKey } from '@/config/iconKeys'

const icons = {
  Email: EmailIcon,
  Phone: PhoneIcon,
  WhatsApp: WhatsAppIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
  GitHub: GitHubIcon,
} satisfies Record<ContactIconKey, typeof EmailIcon>

export function ContactIcon({ name }: { name: ContactIconKey }) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" />
}
