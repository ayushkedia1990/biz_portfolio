import AutoModeIcon from '@mui/icons-material/AutoMode'
import LanguageIcon from '@mui/icons-material/Language'
import PsychologyIcon from '@mui/icons-material/Psychology'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import type { ServiceIconKey } from './iconKeys'

export const iconRegistry: Record<ServiceIconKey, typeof PsychologyIcon> = {
  AutoMode: AutoModeIcon,
  Language: LanguageIcon,
  Psychology: PsychologyIcon,
  SmartToy: SmartToyIcon,
} as const
