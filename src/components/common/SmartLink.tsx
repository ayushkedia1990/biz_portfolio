import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { linkProps, normalizeHref } from '@/utils/links'
import { scrollToSection } from '@/utils/scroll'

type SmartLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string
}

export const SmartLink = forwardRef<HTMLAnchorElement, SmartLinkProps>(
  function SmartLink({ href, onClick, target, rel, children, ...props }, ref) {
    const normalizedHref = normalizeHref(href)
    const externalProps = linkProps(normalizedHref)
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event)
      if (event.defaultPrevented || !normalizedHref.startsWith('#')) return
      const sectionId = normalizedHref.slice(1)
      if (sectionId && scrollToSection(sectionId)) event.preventDefault()
    }
    return (
      <a
        {...props}
        {...externalProps}
        href={normalizedHref}
        target={target ?? externalProps.target}
        rel={rel ?? externalProps.rel}
        onClick={handleClick}
        ref={ref}
      >
        {children}
      </a>
    )
  },
)
