'use client'

import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const PHONE = '+91 9601800576'
const VISIBLE_PREFIX = '+91 9601'
const MASKED = `${VISIBLE_PREFIX} ******`

type PhoneRevealProps = {
  /** 'dark' = light text for the dark footer; 'light' = dark text for light cards. */
  tone?: 'dark' | 'light'
}

export function PhoneReveal({ tone = 'dark' }: PhoneRevealProps) {
  const [shown, setShown] = useState(false)

  const linkClass =
    tone === 'dark'
      ? 'footer-contact-link tabular-nums underline-offset-4 hover:underline'
      : 'tabular-nums font-medium text-foreground underline-offset-4 hover:text-primary hover:underline'

  const buttonClass =
    tone === 'dark'
      ? 'inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[oklch(0.86_0.11_84)] transition hover:bg-white/10 hover:text-[oklch(0.95_0.09_86)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(0.86_0.11_84)]'
      : 'inline-flex size-6 shrink-0 items-center justify-center rounded-full text-primary transition hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

  return (
    <span className="inline-flex items-center gap-1.5">
      <a
        href={`tel:${PHONE.replace(/\s/g, '')}`}
        className={linkClass}
        aria-label={shown ? `Call ${PHONE}` : 'Phone number hidden, press the eye button to reveal'}
      >
        {shown ? PHONE : MASKED}
      </a>
      <button
        type="button"
        onClick={() => setShown((value) => !value)}
        aria-label={shown ? 'Hide phone number' : 'Show phone number'}
        aria-pressed={shown}
        className={buttonClass}
      >
        {shown ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
      </button>
    </span>
  )
}
