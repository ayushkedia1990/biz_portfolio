export const SERVICE_ICON_KEYS = [
  'Psychology',
  'AutoMode',
  'SmartToy',
  'Language',
] as const

export const CONTACT_ICON_KEYS = [
  'Email',
  'Phone',
  'WhatsApp',
  'LinkedIn',
  'Instagram',
  'GitHub',
] as const

export type ServiceIconKey = (typeof SERVICE_ICON_KEYS)[number]
export type ContactIconKey = (typeof CONTACT_ICON_KEYS)[number]
export type IconKey = ServiceIconKey | ContactIconKey

const iconKeys: readonly string[] = [...SERVICE_ICON_KEYS, ...CONTACT_ICON_KEYS]

export function isIconKey(value: string): value is IconKey {
  return iconKeys.includes(value)
}

export function isServiceIconKey(value: string): value is ServiceIconKey {
  return SERVICE_ICON_KEYS.some((key) => key === value)
}

export function isContactIconKey(value: string): value is ContactIconKey {
  return CONTACT_ICON_KEYS.some((key) => key === value)
}
