import type { ServiceFull, ServiceMini } from './schemas'

export type ServiceViewModel = {
  mini: ServiceMini
  full: ServiceFull | null
}
