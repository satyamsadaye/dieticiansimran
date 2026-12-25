'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Sparkles, TicketPercent } from 'lucide-react'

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
    <div className="coupon-ticket mt-4">
      <span aria-hidden="true" className="coupon-notch coupon-notch-left" />
      <span aria-hidden="true" className="coupon-notch coupon-notch-right" />

      <div className="coupon-body">
        <div className="coupon-head">
          <span className="coupon-badge">
            <Sparkles size={11} aria-hidden="true" />
            20% off
          </span>
          <p className="coupon-desc">{description}</p>
        </div>

        <div className="coupon-row">
          <span className="coupon-code-wrap">
            <TicketPercent size={16} className="coupon-icon" aria-hidden="true" />
            <span className="coupon-code wiggle">{code}</span>
          </span>

          <button
            type="button"
            onClick={copyCode}
            aria-label={`Copy coupon code ${code}`}
            className={`coupon-copy ${copied ? 'is-copied' : ''}`}
          >
            {copied ? (
              <Check size={13} aria-hidden="true" />
            ) : (
              <Copy size={13} aria-hidden="true" />
            )}
            <span aria-live="polite">{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
