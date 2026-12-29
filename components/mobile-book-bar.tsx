'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ConsultCta } from '@/components/consult-cta'

type MobileBookBarProps = {
  destination: string
  /** id of the element that marks the end of the hero / video note section */
  sentinelId: string
}

export function MobileBookBar({ destination, sentinelId }: MobileBookBarProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById(sentinelId)
    if (!sentinel) return

    let frame = 0
    const update = () => {
      frame = 0
      // show once the sentinel has scrolled above the top of the viewport
      setVisible(sentinel.getBoundingClientRect().top < 0)
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [sentinelId])

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-border/70 bg-background/70 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-all duration-200 sm:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <ConsultCta
        href={destination}
        aria-label="Book quick consultation for 199 rupees via Razorpay"
        tabIndex={visible ? 0 : -1}
        className="payment-cta flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-base font-semibold leading-none text-primary-foreground shadow-[0_-8px_24px_-12px_rgba(39,66,48,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Book Quick Consultation <ArrowUpRight size={20} />
      </ConsultCta>
    </div>
  )
}
