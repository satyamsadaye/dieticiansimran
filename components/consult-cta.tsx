'use client'

import type { ReactNode } from 'react'
import { recordConsultClick } from '@/lib/crm'

/**
 * The ₹199 consultation CTA. Records the click as a lead in the local CRM
 * before the browser leaves for the Razorpay page, so a click that never
 * becomes a payment still shows up in the lead generation view.
 */
export function ConsultCta({
  href,
  className,
  ariaLabel,
  tabIndex,
  children,
}: {
  href: string
  className?: string
  ariaLabel?: string
  tabIndex?: number
  children: ReactNode
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      tabIndex={tabIndex}
      className={className}
      onClick={() => recordConsultClick()}
    >
      {children}
    </a>
  )
}
