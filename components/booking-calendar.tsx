'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { ConsultCta } from '@/components/consult-cta'

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const MORNING_SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM']
const DAY_SLOTS = ['12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM']

type BookingCalendarProps = {
  destination: string
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function BookingCalendar({ destination }: BookingCalendarProps) {
  const today = useMemo(() => startOfDay(new Date()), [])
  const [viewMonth, setViewMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  const days = useMemo(() => {
    const firstWeekday = viewMonth.getDay()
    const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate()
    const cells: (Date | null)[] = []
    for (let i = 0; i < firstWeekday; i += 1) cells.push(null)
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), d))
    }
    return cells
  }, [viewMonth])

  const monthLabel = viewMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const canGoBack = viewMonth.getFullYear() > today.getFullYear() || (viewMonth.getFullYear() === today.getFullYear() && viewMonth.getMonth() > today.getMonth())

  function shiftMonth(delta: -1 | 1) {
    setViewMonth((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1))
  }

  return (
    <aside className="w-full self-start rounded-[1.75rem] border border-border bg-card p-5 text-left shadow-[0_24px_60px_-40px_rgba(39,66,48,0.45)] xl:max-w-[21rem]">
      <h3 className="font-sans text-xl font-semibold leading-tight">Book an Appointment</h3>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-foreground">{monthLabel}</p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            disabled={!canGoBack}
            aria-label="Previous month"
            className="flex size-7 items-center justify-center rounded-full text-foreground transition hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            aria-label="Next month"
            className="flex size-7 items-center justify-center rounded-full text-foreground transition hover:bg-secondary"
          >
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((day) => (
          <span key={day} className="text-[0.6rem] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
            {day}
          </span>
        ))}
        {days.map((date, index) => {
          if (!date) return <span key={`empty-${index}`} aria-hidden="true" />
          const isPast = date < today
          const isSelected = selectedDate ? sameDay(date, selectedDate) : false
          const isToday = sameDay(date, today)
          return (
            <button
              key={date.toISOString()}
              type="button"
              disabled={isPast}
              onClick={() => setSelectedDate(date)}
              aria-pressed={isSelected}
              aria-label={date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              className={[
                'flex h-8 items-center justify-center rounded-lg text-xs font-medium transition',
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : isPast
                    ? 'cursor-not-allowed text-muted-foreground/40'
                    : 'text-foreground hover:bg-secondary',
                isToday && !isSelected ? 'ring-1 ring-primary/40' : '',
              ].join(' ')}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>

      <p className="mt-3 text-[0.7rem] text-muted-foreground">
        {selectedDate
          ? selectedDate.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })
          : 'Pick a date that suits you'}
      </p>

      <div className="mt-4">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Morning</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {MORNING_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setSelectedTime(slot)}
              aria-pressed={selectedTime === slot}
              className={[
                'rounded-full border px-3 py-1.5 text-[0.7rem] font-medium transition',
                selectedTime === slot
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:border-primary/50',
              ].join(' ')}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Day</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {DAY_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setSelectedTime(slot)}
              aria-pressed={selectedTime === slot}
              className={[
                'rounded-full border px-3 py-1.5 text-[0.7rem] font-medium transition',
                selectedTime === slot
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:border-primary/50',
              ].join(' ')}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <ConsultCta
        href={destination}
        aria-label="Book appointment and continue to secure checkout"
        className="payment-cta mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold leading-none text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Book Now <ArrowUpRight size={16} aria-hidden="true" />
      </ConsultCta>
      <p className="mt-2 text-center text-[0.68rem] text-muted-foreground">
        {selectedDate && selectedTime
          ? `${selectedDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })} · ${selectedTime} · secure checkout`
          : 'Secure checkout powered by Razorpay'}
      </p>
    </aside>
  )
}
