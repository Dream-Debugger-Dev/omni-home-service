import type { ReactNode } from 'react'
import { enquiryEmailHref } from '../../lib/contact'

type EnquiryLinkProps = {
  children: ReactNode
  className?: string
}

/** Opens an email enquiry with the standard subject line. */
export function EnquiryLink({ children, className }: EnquiryLinkProps) {
  return <a className={className} href={enquiryEmailHref}>{children}</a>
}
