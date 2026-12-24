'use client'

import { useMemo } from 'react'

type Reason = {
  label: string
  value: number
  color: string
}

/**
 * Edit these labels/percentages to match the reasons you actually see most.
 * The ring is drawn from the same numbers, so the chart and the list always agree.
 */
const REASONS: Reason[] = [
  { label: 'Weight Management', value: 35, color: '#c8d94e' },
  { label: 'Diabetes & Blood Sugar Care', value: 25, color: '#8fbf3f' },
  { label: 'PCOS & Hormonal Health', value: 22, color: '#1f5d4a' },
  { label: 'Gut & Digestive Wellness', value: 18, color: '#d9d9c5' },
]

const RADIUS = 42
const STROKE = 20
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function VisitReasonsChart() {
  const total = useMemo(() => REASONS.reduce((sum, reason) => sum + reason.value, 0), [])

  let offset = 0
  const segments = REASONS.map((reason) => {
    const fraction = reason.value / total
    const length = fraction * CIRCUMFERENCE
    const segment = { ...reason, length, offset }
    offset += length
    return segment
  })

  return (
    <div className="w-full">
      <h3 className="font-sans text-base font-semibold leading-tight">Top Patient Visit Reasons</h3>
      <div className="mt-3 flex items-center gap-4">
        <div className="relative size-24 shrink-0">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90" role="img" aria-label="Top patient visit reasons, by share">
            <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="var(--secondary)" strokeWidth={STROKE} />
            {segments.map((segment) => (
              <circle
                key={segment.label}
                cx="50"
                cy="50"
                r={RADIUS}
                fill="none"
                stroke={segment.color}
                strokeWidth={STROKE}
                strokeDasharray={`${segment.length} ${CIRCUMFERENCE - segment.length}`}
                strokeDashoffset={-segment.offset}
              />
            ))}
          </svg>
        </div>
        <ul className="flex min-w-0 flex-1 flex-col gap-1.5 text-left">
          {segments.map((segment) => (
            <li key={segment.label} className="flex items-center justify-between gap-2 text-[0.72rem] leading-tight">
              <span className="flex min-w-0 items-center gap-2">
                <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: segment.color }} aria-hidden="true" />
                <span className="text-foreground">{segment.label}</span>
              </span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{segment.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
