import { m, useReducedMotion } from 'motion/react'
import type { PropsWithChildren } from 'react'

export function Reveal({ children }: PropsWithChildren) {
  const prefersReducedMotion = useReducedMotion()
  if (prefersReducedMotion) return <>{children}</>
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </m.div>
  )
}
