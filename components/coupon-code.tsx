'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy, TicketPercent } from 'lucide-react'

type CouponCodeProps = {
  code: string
  description?: string
}

export function CouponCode({
  code,
  description = 'Get 20% off at checkout with coupon',
}: CouponCodeProps) {
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    }
  }, [])

  async function copyCode() {
    try {
      if (window.isSecureContext && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code)
      } else {
        // Fallback for non-HTTPS contexts (e.g. http://192.168.x.x), where
        // navigator.clipboard is unavailable.
        const textarea = document.createElement('textarea')
        textarea.value = code
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.top = '-9999px'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.focus()
        textarea.select()
        textarea.setSelectionRange(0, code.length)
        const succeeded = document.execCommand('copy')
        document.body.removeChild(textarea)
        if (!succeeded) throw new Error('Copy command was rejected')
      }
      setCopied(true)
      if (resetTimer.current) clearTimeout(resetTimer.current)
      resetTimer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mt-4 rounded-2xl border border-dashed border-primary/35 bg-secondary/60 px-3.5 py-2.5">
      <p className="text-[0.7rem] font-medium leading-relaxed text-muted-foreground">{description}</p>
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2">
          <TicketPercent size={15} className="shrink-0 text-primary" aria-hidden="true" />
          <span className="font-sans text-base font-semibold leading-normal tracking-[0.04em] text-foreground">
            {code}
          </span>
        </span>
        <button
          type="button"
          onClick={copyCode}
          aria-label={`Copy coupon code ${code}`}
          className="inline-flex min-w-[4.75rem] shrink-0 items-center justify-center gap-1.5 rounded-full border border-primary/25 bg-background px-3 py-2 text-[0.7rem] font-semibold leading-none text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95"
        >
          {copied ? (
            <Check size={12} aria-hidden="true" />
          ) : (
            <Copy size={12} aria-hidden="true" />
          )}
          <span aria-live="polite">{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
    </div>
  )
}
