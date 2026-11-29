import { iconRegistry } from '@/config/iconRegistry'
import { isServiceIconKey } from '@/config/iconKeys'

type DynamicIconProps = {
  name: string
  fontSize?: 'small' | 'medium' | 'large' | 'inherit'
}

export function DynamicIcon({ name, fontSize = 'medium' }: DynamicIconProps) {
  const Icon = isServiceIconKey(name) ? iconRegistry[name] : iconRegistry.Language
  return <Icon fontSize={fontSize} aria-hidden="true" />
}
