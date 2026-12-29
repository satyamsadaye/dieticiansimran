'use client'

import { useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  Check,
  ChevronDown,
  FileText,
  Landmark,
  Loader2,
  LockKeyhole,
  Paperclip,
  Ruler,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react'
import {
  PLAN_BY_SLUG,
  PLAN_PRICE,
  RAZORPAY_PAYMENT_URL,
  type DietPlan,
  type IntakeQuestion,
} from '@/lib/diet-plans'
import { VoiceNote, type VoiceNoteMeta } from '@/components/voice-note'
import { markPlanPaid, recordPlanIntake, type ClientRecord } from '@/lib/crm'

type HeightUnit = 'cm' | 'ftin'
type WeightUnit = 'kg' | 'lbs'
type WaistUnit = 'cm' | 'in'
type FormValues = Record<string, string>

type PickedFile = {
  id: string
  file: File
  name: string
  sizeLabel: string
  isImage: boolean
  previewUrl?: string
}

const MAX_REPORTS = 5
const MAX_FILE_MB = 10
const REPORT_ACCEPT = 'application/pdf,image/png,image/jpeg,image/webp,image/heic,image/heif'
const PHOTO_ACCEPT = 'image/png,image/jpeg,image/webp,image/heic,image/heif'

function sizeLabelFor(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function toPickedFile(file: File): PickedFile {
  const isImage = file.type.startsWith('image/')
  return {
    id: `${file.name}-${file.size}-${file.lastModified}`,
    file,
    name: file.name,
    sizeLabel: sizeLabelFor(file.size),
    isImage,
    previewUrl: isImage ? URL.createObjectURL(file) : undefined,
  }
}

const COUNTRIES = [
  'India',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'Canada',
  'Australia',
  'Singapore',
  'Other',
]

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Other',
]

const BASE_REQUIRED = ['firstName', 'lastName', 'phone', 'age', 'country', 'state', 'height', 'weight']

const inputClass =
  'w-full rounded-2xl border border-[var(--plan-ink)]/15 bg-white px-4 py-3 text-[0.95rem] font-medium text-[oklch(0.22_0.03_150)] shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] outline-none transition placeholder:font-normal placeholder:text-black/25 focus:border-[var(--plan-ink)] focus:ring-4 focus:ring-[var(--plan-ink)]/12'

function FieldLabel({
  htmlFor,
  children,
  optional,
  hint,
}: {
  htmlFor: string
  children: React.ReactNode
  optional?: boolean
  hint?: string
}) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-2">
      <label
        htmlFor={htmlFor}
        className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--plan-ink)]"
      >
        {children}
      </label>
      {optional ? (
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.1em] opacity-45">optional</span>
      ) : hint ? (
        <span className="text-[0.62rem] font-medium opacity-45">{hint}</span>
      ) : null}
    </div>
  )
}

/** Pill choices instead of a dropdown: one tap, no hunting in a list. */
function ChoiceChips({
  id,
  value,
  options,
  onChange,
  columns,
}: {
  id: string
  value: string
  options: string[]
  onChange: (value: string) => void
  columns?: boolean
}) {
  return (
    <div
      id={id}
      role="group"
      className={columns ? 'grid gap-2 sm:grid-cols-2' : 'flex flex-wrap gap-2'}
    >
      {options.map((option) => {
        const active = value === option
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(active ? '' : option)}
            className={`plan-chip ${active ? 'is-active' : ''}`}
          >
            <span className="plan-chip-dot" aria-hidden="true">
              {active ? <Check size={10} strokeWidth={3.2} /> : null}
            </span>
            {option}
          </button>
        )
      })}
    </div>
  )
}

/** Small two-way pill toggle for one measurement's unit. */
function UnitToggle({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="relative inline-flex rounded-full bg-white p-0.5 shadow-[0_6px_16px_-12px_rgba(0,0,0,0.5)] ring-1 ring-[var(--plan-ink)]/12"
    >
      {options.map((option) => {
        const active = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1 text-[0.7rem] font-bold transition ${
              active
                ? 'bg-[var(--plan-ink)] text-white shadow-[0_6px_14px_-8px_rgba(0,0,0,0.7)]'
                : 'opacity-55 hover:opacity-100'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

function SelectField({
  id,
  value,
  options,
  placeholder,
  onChange,
  invalid,
}: {
  id: string
  value: string
  options: string[]
  placeholder: string
  onChange: (value: string) => void
  invalid?: boolean
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} appearance-none pr-11 ${invalid ? 'border-red-400 ring-4 ring-red-100' : ''} ${
          value ? '' : 'text-black/35'
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 opacity-45"
      />
    </div>
  )
}

function bmiFor(
  values: FormValues,
  heightUnit: HeightUnit,
  weightUnit: WeightUnit,
): { value: string; label: string } | null {
  const weight = Number.parseFloat(values.weight ?? '')
  if (!weight) return null

  let metres = 0
  if (heightUnit === 'cm') {
    const cm = Number.parseFloat(values.height ?? '')
    if (!cm) return null
    metres = cm / 100
  } else {
    const ft = Number.parseFloat(values.heightFt ?? '')
    const inch = Number.parseFloat(values.heightIn ?? '') || 0
    if (!ft) return null
    metres = (ft * 12 + inch) * 0.0254
  }
  if (metres <= 0) return null

  const kg = weightUnit === 'kg' ? weight : weight * 0.45359237
  const bmi = kg / (metres * metres)
  if (!Number.isFinite(bmi) || bmi < 8 || bmi > 80) return null

  const label =
    bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy range' : bmi < 30 ? 'Overweight' : 'Obese range'
  return { value: bmi.toFixed(1), label }
}

export function PlanIntake({ slug }: { slug: string }) {
  const plan = PLAN_BY_SLUG[slug] as DietPlan

  const [values, setValues] = useState<FormValues>({})
  // Height, weight and waist carry their own unit toggle, so someone can read in
  // feet and inches but weigh in kilos.
  const [heightUnit, setHeightUnit] = useState<HeightUnit>('cm')
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('kg')
  const [waistUnit, setWaistUnit] = useState<WaistUnit>('cm')
  const [submitted, setSubmitted] = useState(false)
  const [attempted, setAttempted] = useState(false)
  const [paying, setPaying] = useState(false)

  // Uploads: medical reports are optional on every plan. The body photo is only
  // asked for when weight loss is the goal.
  const [reports, setReports] = useState<PickedFile[]>([])
  const [bodyPhoto, setBodyPhoto] = useState<PickedFile | null>(null)
  const [uploadError, setUploadError] = useState('')
  // Voice notes recorded against the free-text question, keyed by question id.
  const [voiceNotes, setVoiceNotes] = useState<Record<string, VoiceNoteMeta>>({})
  // The record created on submit, promoted to paid when the payment button is used.
  const savedRecordRef = useRef<ClientRecord | null>(null)

  // The body-photo field is only meaningful where a weight-loss goal exists: the
  // Weight-Off plan, or any plan that asks for a goal weight.
  const hasGoalWeightQuestion = plan.questions.some((q) => q.id === 'goal_weight')
  const isWeightLossGoal =
    hasGoalWeightQuestion && (plan.slug === 'weight-loss' || (values.goal_weight ?? '').trim().length > 0)

  const addReports = (files: FileList | null) => {
    if (!files || files.length === 0) return
    const accepted: PickedFile[] = []
    const rejected: string[] = []
    for (const file of Array.from(files)) {
      if (reports.length + accepted.length >= MAX_REPORTS) {
        rejected.push(`${file.name} (limit ${MAX_REPORTS} files)`)
        continue
      }
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        rejected.push(`${file.name} (over ${MAX_FILE_MB} MB)`)
        continue
      }
      accepted.push(toPickedFile(file))
    }
    if (accepted.length) setReports((prev) => [...prev, ...accepted])
    setUploadError(rejected.length ? `Skipped: ${rejected.join(', ')}` : '')
  }

  const addBodyPhoto = (files: FileList | null) => {
    const file = files?.[0]
    if (!file) return
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setUploadError(`Skipped: ${file.name} (over ${MAX_FILE_MB} MB)`)
      return
    }
    setUploadError('')
    if (bodyPhoto?.previewUrl) URL.revokeObjectURL(bodyPhoto.previewUrl)
    setBodyPhoto(toPickedFile(file))
  }

  const set = (id: string, value: string) => {
    setValues((prev) => ({ ...prev, [id]: value }))
  }

  const requiredIds = useMemo(
    () => [...BASE_REQUIRED, ...plan.questions.filter((q) => !q.optional).map((q) => q.id)],
    [plan.questions],
  )

  const bmi = bmiFor(values, heightUnit, weightUnit)

  const progress = useMemo(() => {
    const filled = requiredIds.filter((id) => (values[id] ?? '').trim().length > 0).length
    // Height/weight counted per unit so the ring never stalls on the hidden fields.
    return { filled, total: requiredIds.length, pct: Math.round((filled / requiredIds.length) * 100) }
  }, [requiredIds, values])

  const missing = useMemo(() => {
    const out: string[] = []
    for (const id of requiredIds) {
      if (!(values[id] ?? '').trim()) out.push(id)
    }
    if (heightUnit === 'ftin') {
      // In feet + inches mode the cm field is hidden, so judge height by feet alone.
      const withoutHeight = out.filter((id) => id !== 'height')
      if (!(values.heightFt ?? '').trim()) withoutHeight.push('height')
      return [...new Set(withoutHeight)]
    }
    return [...new Set(out)]
  }, [requiredIds, heightUnit, values])

  const showErrors = attempted && missing.length > 0
  const missingSet = showErrors ? new Set(missing) : new Set<string>()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setAttempted(true)
    if (missing.length) {
      const first = document.getElementById(`field-${missing[0]}`)
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    // A filled form is a lead until the payment button is used.
    savedRecordRef.current = recordPlanIntake({
      slug: plan.slug,
      planName: plan.name,
      values,
      files: [
        ...reports.map((r) => r.name),
        ...(bodyPhoto ? [bodyPhoto.name] : []),
      ],
      voiceNotes: Object.entries(voiceNotes).map(
        ([id, meta]) => `${id}: ${meta.durationSec}s (${meta.sizeLabel})`,
      ),
    })
    setSubmitted(true)
    window.setTimeout(() => {
      document.getElementById('payment-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 160)
  }

  const startPayment = () => {
    setPaying(true)
    if (savedRecordRef.current) {
      markPlanPaid(savedRecordRef.current)
      savedRecordRef.current = null
    }
    window.location.href = RAZORPAY_PAYMENT_URL
  }

  return (
    <div className="relative scroll-mt-6" id="intake">
      {/* Outer ticket frame */}
      <div className="plan-form-shell relative rounded-[2.2rem] p-[1px]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative overflow-hidden rounded-[2.1rem] bg-white/95 px-5 pb-7 pt-0 backdrop-blur-sm sm:px-8 sm:pb-9"
        >
          {/* Sticky-ish header strip */}
          <div className="relative -mx-5 mb-7 px-5 pt-7 sm:-mx-8 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-[var(--plan-ink)]">
                  <Sparkles size={13} aria-hidden="true" />
                  Intake form
                </p>
                <h2 className="mt-2 max-w-sm font-serif text-[2.15rem] font-semibold leading-[1.05] text-[oklch(0.22_0.03_150)] sm:text-[2.5rem]">
                  {plan.intakeTitle}
                </h2>
                <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-[oklch(0.24_0.03_150)]/65">
                  {plan.intakeNote}
                </p>
              </div>

              {/* Progress ring */}
              <div className="flex items-center gap-3">
                <div className="relative grid size-14 place-items-center">
                  <svg viewBox="0 0 44 44" className="size-14 -rotate-90" aria-hidden="true">
                    <circle cx="22" cy="22" r="19" fill="none" stroke="currentColor" strokeWidth="4" className="text-[var(--plan-ink)]/12" />
                    <circle
                      cx="22"
                      cy="22"
                      r="19"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      className="text-[var(--plan-ink)] transition-all duration-500"
                      strokeDasharray={`${2 * Math.PI * 19}`}
                      strokeDashoffset={`${2 * Math.PI * 19 * (1 - progress.pct / 100)}`}
                    />
                  </svg>
                  <span className="absolute text-[0.78rem] font-bold text-[var(--plan-ink)]">
                    {progress.pct}%
                  </span>
                </div>
                <div className="leading-tight">
                  <p className="text-[0.72rem] font-bold text-[oklch(0.22_0.03_150)]">Your form</p>
                  <p className="text-[0.68rem] text-[oklch(0.24_0.03_150)]/55">
                    {progress.filled} of {progress.total} answered
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 1 — About you */}
          <section aria-labelledby="sec-about" className="plan-form-section">
            <h3 id="sec-about" className="plan-form-legend">
              <span className="plan-form-legend-num">1</span>
              About you
            </h3>

            <div className="mt-4 grid gap-x-4 gap-y-4 sm:grid-cols-2">
              <div id="field-firstName">
                <FieldLabel htmlFor="firstName">First name</FieldLabel>
                <input
                  id="firstName"
                  value={values.firstName ?? ''}
                  onChange={(e) => set('firstName', e.target.value)}
                  className={`${inputClass} ${missingSet.has('firstName') ? 'border-red-400 ring-4 ring-red-100' : ''}`}
                  placeholder="Riya"
                  autoComplete="given-name"
                />
              </div>
              <div id="field-lastName">
                <FieldLabel htmlFor="lastName">Last name</FieldLabel>
                <input
                  id="lastName"
                  value={values.lastName ?? ''}
                  onChange={(e) => set('lastName', e.target.value)}
                  className={`${inputClass} ${missingSet.has('lastName') ? 'border-red-400 ring-4 ring-red-100' : ''}`}
                  placeholder="Shah"
                  autoComplete="family-name"
                />
              </div>
              <div id="field-phone">
                <FieldLabel htmlFor="phone">WhatsApp number</FieldLabel>
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  value={values.phone ?? ''}
                  onChange={(e) => set('phone', e.target.value)}
                  className={`${inputClass} ${missingSet.has('phone') ? 'border-red-400 ring-4 ring-red-100' : ''}`}
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                />
              </div>
              <div id="field-age">
                <FieldLabel htmlFor="age">Age</FieldLabel>
                <div className="relative">
                  <input
                    id="age"
                    type="number"
                    inputMode="numeric"
                    min={10}
                    max={110}
                    value={values.age ?? ''}
                    onChange={(e) => set('age', e.target.value)}
                    className={`${inputClass} pr-14 ${missingSet.has('age') ? 'border-red-400 ring-4 ring-red-100' : ''}`}
                    placeholder="28"
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.72rem] font-bold uppercase tracking-wide opacity-35">
                    yrs
                  </span>
                </div>
              </div>

              <div id="field-country">
                <FieldLabel htmlFor="country">Country</FieldLabel>
                <SelectField
                  id="country"
                  value={values.country ?? ''}
                  options={COUNTRIES}
                  placeholder="Where do you live?"
                  invalid={missingSet.has('country')}
                  onChange={(v) => setValues((prev) => ({ ...prev, country: v, state: '' }))}
                />
              </div>
              <div id="field-state">
                <FieldLabel htmlFor="state">State / region</FieldLabel>
                {values.country === 'India' ? (
                  <SelectField
                    id="state"
                    value={values.state ?? ''}
                    options={INDIAN_STATES}
                    placeholder="Select your state"
                    invalid={missingSet.has('state')}
                    onChange={(v) => set('state', v)}
                  />
                ) : (
                  <input
                    id="state"
                    value={values.state ?? ''}
                    onChange={(e) => set('state', e.target.value)}
                    disabled={!values.country}
                    className={`${inputClass} disabled:cursor-not-allowed disabled:bg-black/[0.03] ${
                      missingSet.has('state') ? 'border-red-400 ring-4 ring-red-100' : ''
                    }`}
                    placeholder={values.country ? 'Type your state / region' : 'Pick a country first'}
                  />
                )}
              </div>
            </div>

            {/* Body metrics, on their own tinted block */}
            <div id="field-height" className="plan-metrics mt-5 rounded-[1.4rem] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[var(--plan-ink)]">
                  <Ruler size={14} aria-hidden="true" />
                  Your body measurements
                </p>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {/* Height with its own cm / ft-in toggle */}
                <div id="field-height-metric">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={heightUnit === 'cm' ? 'height' : 'heightFt'}
                      className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--plan-ink)]"
                    >
                      Height
                    </label>
                    <UnitToggle
                      label="Height unit"
                      options={[
                        { value: 'cm', label: 'cm' },
                        { value: 'ftin', label: 'ft · in' },
                      ]}
                      value={heightUnit}
                      onChange={(v) => setHeightUnit(v as HeightUnit)}
                    />
                  </div>
                  {heightUnit === 'cm' ? (
                    <div className="relative">
                      <input
                        id="height"
                        type="number"
                        step="0.1"
                        inputMode="decimal"
                        value={values.height ?? ''}
                        onChange={(e) => set('height', e.target.value)}
                        className={`${inputClass} pr-14 ${missingSet.has('height') ? 'border-red-400 ring-4 ring-red-100' : ''}`}
                        placeholder="165"
                      />
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.72rem] font-bold uppercase opacity-35">
                        cm
                      </span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative">
                        <input
                          id="heightFt"
                          type="number"
                          inputMode="numeric"
                          value={values.heightFt ?? ''}
                          onChange={(e) => set('heightFt', e.target.value)}
                          className={`${inputClass} pr-11 ${missingSet.has('height') ? 'border-red-400 ring-4 ring-red-100' : ''}`}
                          placeholder="5"
                          aria-label="Height feet"
                        />
                        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[0.72rem] font-bold uppercase opacity-35">
                          ft
                        </span>
                      </div>
                      <div className="relative">
                        <input
                          id="heightIn"
                          type="number"
                          inputMode="numeric"
                          value={values.heightIn ?? ''}
                          onChange={(e) => set('heightIn', e.target.value)}
                          className={`${inputClass} pr-11`}
                          placeholder="6"
                          aria-label="Height inches"
                        />
                        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[0.72rem] font-bold uppercase opacity-35">
                          in
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Weight with its own kg / lbs toggle */}
                <div id="field-weight">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="weight"
                      className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--plan-ink)]"
                    >
                      Weight
                    </label>
                    <UnitToggle
                      label="Weight unit"
                      options={[
                        { value: 'kg', label: 'kg' },
                        { value: 'lbs', label: 'lbs' },
                      ]}
                      value={weightUnit}
                      onChange={(v) => setWeightUnit(v as WeightUnit)}
                    />
                  </div>
                  <div className="relative">
                    <input
                      id="weight"
                      type="number"
                      step="0.1"
                      inputMode="decimal"
                      value={values.weight ?? ''}
                      onChange={(e) => set('weight', e.target.value)}
                      className={`${inputClass} pr-14 ${missingSet.has('weight') ? 'border-red-400 ring-4 ring-red-100' : ''}`}
                      placeholder={weightUnit === 'kg' ? '58' : '128'}
                    />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.72rem] font-bold uppercase opacity-35">
                      {weightUnit === 'kg' ? 'kg' : 'lbs'}
                    </span>
                  </div>
                </div>

                {/* Waist, optional on every plan, with its own cm / in toggle */}
                <div id="field-waist" className="sm:col-span-2">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="waist"
                      className="flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--plan-ink)]"
                    >
                      Waist
                      <span className="text-[0.6rem] font-semibold tracking-[0.1em] opacity-45">optional</span>
                    </label>
                    <UnitToggle
                      label="Waist unit"
                      options={[
                        { value: 'cm', label: 'cm' },
                        { value: 'in', label: 'in' },
                      ]}
                      value={waistUnit}
                      onChange={(v) => setWaistUnit(v as WaistUnit)}
                    />
                  </div>
                  <div className="relative">
                    <input
                      id="waist"
                      type="number"
                      step="0.1"
                      inputMode="decimal"
                      value={values.waist ?? ''}
                      onChange={(e) => set('waist', e.target.value)}
                      className={`${inputClass} pr-14`}
                      placeholder={waistUnit === 'cm' ? 'Around the navel, e.g. 78' : 'Around the navel, e.g. 31'}
                    />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.72rem] font-bold uppercase opacity-35">
                      {waistUnit === 'cm' ? 'cm' : 'in'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.7rem] leading-relaxed opacity-55">
                    Measure around your natural waist, just above the navel, without holding your breath.
                  </p>
                </div>
              </div>

              {/* Live BMI — a dietician's page should do this */}
              <div className="mt-4 flex items-center gap-2 text-[0.74rem]">
                {bmi ? (
                  <span className="plan-bmi-pill">
                    <span className="plan-bmi-dot" aria-hidden="true" />
                    BMI {bmi.value} · {bmi.label}
                  </span>
                ) : (
                  <span className="text-[oklch(0.24_0.03_150)]/45">
                    Your BMI appears as soon as height and weight are in.
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Section 2 — Plan-specific */}
          <section aria-labelledby="sec-plan" className="plan-form-section mt-8">
            <h3 id="sec-plan" className="plan-form-legend">
              <span className="plan-form-legend-num">2</span>
              {plan.label} details
            </h3>

            <div className="mt-4 grid gap-x-4 gap-y-5 sm:grid-cols-2">
              {plan.questions.map((question) => (
                <PlanQuestionField
                  key={question.id}
                  question={question}
                  value={values[question.id] ?? ''}
                  invalid={missingSet.has(question.id)}
                  onChange={(v) => set(question.id, v)}
                  onVoiceChange={(meta) =>
                    setVoiceNotes((prev) => {
                      const next = { ...prev }
                      if (meta) next[question.id] = meta
                      else delete next[question.id]
                      return next
                    })
                  }
                />
              ))}
            </div>
          </section>

          {/* Section 3 — Uploads */}
          <section aria-labelledby="sec-uploads" className="plan-form-section mt-8">
            <h3 id="sec-uploads" className="plan-form-legend">
              <span className="plan-form-legend-num">3</span>
              Reports &amp; photos
            </h3>
            <p className="mt-2 max-w-lg text-[0.84rem] leading-relaxed text-[oklch(0.24_0.03_150)]/60">
              Optional, but the more I can see, the more precise the plan. Reports can be a PDF or a clear
              photo of the paper.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {/* Medical reports — every plan */}
              <div>
                <FieldLabel htmlFor="report-upload" optional>
                  Latest medical reports
                </FieldLabel>
                <label
                  htmlFor="report-upload"
                  className="plan-upload-zone group/upload flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[1.3rem] border-2 border-dashed px-4 py-6 text-center transition"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-[var(--plan-accent)] text-[var(--plan-ink)]">
                    <Upload size={17} aria-hidden="true" />
                  </span>
                  <span className="mt-1 text-[0.84rem] font-bold">Add reports</span>
                  <span className="text-[0.72rem] leading-relaxed opacity-55">
                    PDF, JPG or PNG · up to {MAX_REPORTS} files, {MAX_FILE_MB} MB each
                  </span>
                  <input
                    id="report-upload"
                    type="file"
                    multiple
                    accept={REPORT_ACCEPT}
                    className="sr-only"
                    onChange={(event) => {
                      addReports(event.target.files)
                      event.target.value = ''
                    }}
                  />
                </label>

                {reports.length > 0 ? (
                  <ul className="mt-3 flex flex-col gap-2">
                    {reports.map((picked) => (
                      <li key={picked.id} className="plan-file-row flex items-center gap-3 rounded-xl px-3 py-2">
                        {picked.previewUrl ? (
                          <img
                            src={picked.previewUrl}
                            alt=""
                            className="size-9 shrink-0 rounded-lg object-cover"
                          />
                        ) : (
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--plan-accent)] text-[var(--plan-ink)]">
                            <FileText size={16} aria-hidden="true" />
                          </span>
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[0.8rem] font-semibold">{picked.name}</span>
                          <span className="text-[0.68rem] opacity-50">{picked.sizeLabel}</span>
                        </span>
                        <button
                          type="button"
                          aria-label={`Remove ${picked.name}`}
                          onClick={() => {
                            if (picked.previewUrl) URL.revokeObjectURL(picked.previewUrl)
                            setReports((prev) => prev.filter((item) => item.id !== picked.id))
                          }}
                          className="plan-file-remove flex size-7 shrink-0 items-center justify-center rounded-full"
                        >
                          <X size={14} aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              {/* Body photo — weight loss goal only */}
              {isWeightLossGoal ? (
                <div>
                  <FieldLabel htmlFor="photo-upload" optional>
                    Latest body photo
                  </FieldLabel>
                  {bodyPhoto?.previewUrl ? (
                    <div className="plan-photo-preview relative overflow-hidden rounded-[1.3rem]">
                      <img
                        src={bodyPhoto.previewUrl}
                        alt="Your uploaded body photo preview"
                        className="h-40 w-full object-cover sm:h-44"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8 text-white">
                        <span className="min-w-0">
                          <span className="block truncate text-[0.78rem] font-semibold">{bodyPhoto.name}</span>
                          <span className="text-[0.66rem] opacity-70">{bodyPhoto.sizeLabel}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (bodyPhoto.previewUrl) URL.revokeObjectURL(bodyPhoto.previewUrl)
                            setBodyPhoto(null)
                          }}
                          className="shrink-0 rounded-full bg-white/25 px-3 py-1.5 text-[0.68rem] font-bold backdrop-blur transition hover:bg-white/35"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label
                      htmlFor="photo-upload"
                      className="plan-upload-zone flex h-[9.5rem] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[1.3rem] border-2 border-dashed px-4 text-center transition"
                    >
                      <span className="flex size-10 items-center justify-center rounded-full bg-[var(--plan-accent)] text-[var(--plan-ink)]">
                        <Camera size={17} aria-hidden="true" />
                      </span>
                      <span className="mt-1 text-[0.84rem] font-bold">Add a body photo</span>
                      <span className="text-[0.72rem] leading-relaxed opacity-55">
                        One clear photo, front view. Stored privately.
                      </span>
                      <input
                        id="photo-upload"
                        type="file"
                        accept={PHOTO_ACCEPT}
                        className="sr-only"
                        onChange={(event) => {
                          addBodyPhoto(event.target.files)
                          event.target.value = ''
                        }}
                      />
                    </label>
                  )}
                  <p className="mt-2 text-[0.7rem] leading-relaxed opacity-55">
                    Helpful for a weight-loss goal — it&apos;s how I track progress with you honestly.
                  </p>
                </div>
              ) : (
                <div className="plan-upload-nudge flex h-fit flex-col justify-center rounded-[1.3rem] px-4 py-5">
                  <p className="flex items-center gap-2 text-[0.76rem] font-bold text-[var(--plan-ink)]">
                    <Paperclip size={13} aria-hidden="true" />
                    A body photo?
                  </p>
                  <p className="mt-1.5 text-[0.76rem] leading-relaxed opacity-60">
                    {hasGoalWeightQuestion
                      ? `If weight loss is part of your goal, a recent photo helps me track progress with you. It unlocks as soon as you set a goal weight in "${plan.label} details".`
                      : 'The body photo is only asked on the Weight-Off plan, where weight loss is the goal. You can keep this one to reports.'}
                  </p>
                </div>
              )}
            </div>

            {uploadError ? (
              <p className="mt-3 text-[0.74rem] font-medium text-red-600" role="status">
                {uploadError}
              </p>
            ) : null}
            <p className="mt-4 flex items-start gap-2 text-[0.72rem] leading-relaxed opacity-55">
              <ShieldCheck size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
              Files are shown only to you while filling this form. Connecting the upload to your private
              storage comes with the backend.
            </p>
          </section>

          {showErrors ? (
            <p
              role="alert"
              className="mt-6 flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[0.84rem] font-medium text-red-700"
            >
              <span aria-hidden="true" className="mt-0.5 size-1.5 shrink-0 rounded-full bg-red-500" />
              Almost there — {missing.length} field{missing.length > 1 ? 's' : ''} still need{missing.length > 1 ? '' : 's'} your answer.
            </p>
          ) : null}

          <button
            type="submit"
            className="payment-cta mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--plan-ink)] px-7 py-4.5 text-[1rem] font-bold leading-none text-white shadow-[0_24px_44px_-22px_rgba(0,0,0,0.75)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--plan-ink)]"
          >
            Send my details
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <p className="mt-3 text-center text-[0.74rem] leading-relaxed text-[oklch(0.24_0.03_150)]/50">
            Nothing is charged yet. Your payment options appear right after.
          </p>
        </form>
      </div>

      {/* Payment reveal */}
      {submitted ? (
        <div
          id="payment-panel"
          className="plan-reveal mt-8 scroll-mt-8 rounded-[2.2rem] border border-[var(--plan-ink)]/25 bg-white p-6 shadow-[0_50px_90px_-50px_rgba(0,0,0,0.65)] sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="plan-check-badge mt-1 flex size-12 shrink-0 items-center justify-center rounded-2xl">
              <Check size={24} strokeWidth={2.8} aria-hidden="true" />
            </span>
            <div>
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-[var(--plan-ink)]">
                Details received
              </p>
              <p className="mt-1.5 font-serif text-[2.1rem] font-semibold leading-[1.05] text-[oklch(0.22_0.03_150)]">
                I got your details.
              </p>
              <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-[oklch(0.24_0.03_150)]/70">
                Thank you, {values.firstName || 'there'}. Your {plan.label} intake is with me now. Complete the
                payment and I&apos;ll start building your plan.
              </p>
            </div>
          </div>

          {/* What you shared — a quiet summary */}
          <dl className="mt-6 grid gap-x-6 gap-y-3 rounded-[1.5rem] bg-[var(--plan-accent)] p-5 text-[0.82rem] sm:grid-cols-2">
            <div>
              <dt className="text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[var(--plan-ink)]/70">Name</dt>
              <dd className="mt-0.5 font-semibold">
                {[values.firstName, values.lastName].filter(Boolean).join(' ') || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[var(--plan-ink)]/70">Contact</dt>
              <dd className="mt-0.5 font-semibold">{values.phone || '—'}</dd>
            </div>
            <div>
              <dt className="text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[var(--plan-ink)]/70">Location</dt>
              <dd className="mt-0.5 font-semibold">{[values.state, values.country].filter(Boolean).join(', ') || '—'}</dd>
            </div>
            <div>
              <dt className="text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[var(--plan-ink)]/70">Plan</dt>
              <dd className="mt-0.5 font-semibold">{plan.name}</dd>
            </div>
            <div>
              <dt className="text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[var(--plan-ink)]/70">
                Reports attached
              </dt>
              <dd className="mt-0.5 font-semibold">
                {reports.length === 0
                  ? 'None'
                  : `${reports.length} file${reports.length > 1 ? 's' : ''}`}
              </dd>
            </div>
            {isWeightLossGoal ? (
              <div>
                <dt className="text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[var(--plan-ink)]/70">
                  Body photo
                </dt>
                <dd className="mt-0.5 font-semibold">{bodyPhoto ? 'Attached' : 'Not added'}</dd>
              </div>
            ) : null}
            {Object.keys(voiceNotes).length > 0 ? (
              <div>
                <dt className="text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[var(--plan-ink)]/70">
                  Voice note
                </dt>
                <dd className="mt-0.5 font-semibold">
                  {Object.values(voiceNotes)
                    .map((note) => {
                      const s = note.durationSec
                      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
                    })
                    .join(', ')}{' '}
                  recorded
                </dd>
              </div>
            ) : null}
            {(values.waist ?? '').trim() ? (
              <div>
                <dt className="text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[var(--plan-ink)]/70">
                  Waist
                </dt>
                <dd className="mt-0.5 font-semibold">
                  {values.waist} {waistUnit === 'cm' ? 'cm' : 'in'}
                </dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4 rounded-[1.5rem] border border-dashed border-[var(--plan-ink)]/30 bg-white px-5 py-4">
            <div>
              <p className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-[var(--plan-ink)]/70">
                One-time plan fee
              </p>
              <p className="mt-1 text-[0.82rem] font-medium text-[oklch(0.24_0.03_150)]/60">
                Includes your personalised plan and check-ins
              </p>
            </div>
            <p className="font-serif text-[2.6rem] font-semibold leading-none text-[var(--plan-ink)]">
              ₹{PLAN_PRICE.toLocaleString('en-IN')}
            </p>
          </div>

          <button
            type="button"
            onClick={startPayment}
            disabled={paying}
            className="payment-cta mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1e2f7a] px-6 py-4.5 text-[1rem] font-bold leading-none text-white shadow-[0_26px_46px_-24px_rgba(30,47,122,0.95)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e2f7a] disabled:opacity-70"
          >
            {paying ? (
              <Loader2 size={19} className="animate-spin" aria-hidden="true" />
            ) : (
              <LockKeyhole size={17} aria-hidden="true" />
            )}
            {paying ? 'Opening Razorpay…' : `Pay ₹${PLAN_PRICE.toLocaleString('en-IN')} securely`}
          </button>

          <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[0.74rem] text-[oklch(0.24_0.03_150)]/60">
            <ShieldCheck size={13} aria-hidden="true" />
            Secure checkout powered by Razorpay
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2" aria-label="Accepted payment methods">
            <span className="inline-flex h-8 items-center rounded-lg border border-black/10 bg-white px-2.5">
              <img src="/images/payments/upi.svg" alt="UPI" className="h-3.5 w-auto" />
            </span>
            <span className="inline-flex h-8 items-center rounded-lg border border-black/10 bg-white px-2.5">
              <img src="/images/payments/visa.svg" alt="Visa" className="h-3 w-auto" />
            </span>
            <span className="inline-flex h-8 items-center rounded-lg border border-black/10 bg-white px-2.5">
              <img src="/images/payments/mastercard.svg" alt="Mastercard" className="h-4 w-auto" />
            </span>
            <span className="inline-flex h-8 items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 text-[0.62rem] font-semibold text-slate-700">
              <Landmark size={12} aria-hidden="true" />
              Net Banking
            </span>
          </div>

          <p className="mt-4 text-center text-[0.68rem] leading-relaxed text-[oklch(0.24_0.03_150)]/45">
            Paid to Dt. Simran Kumawat · Your plan starts once the payment is confirmed.
          </p>
        </div>
      ) : null}
    </div>
  )
}

function PlanQuestionField({
  question,
  value,
  invalid,
  onChange,
  onVoiceChange,
}: {
  question: IntakeQuestion
  value: string
  invalid: boolean
  onChange: (value: string) => void
  onVoiceChange?: (meta: VoiceNoteMeta | null) => void
}) {
  const id = `q-${question.id}`
  const wide = question.wide || (question.options?.length ?? 0) > 4

  return (
    <div id={`field-${question.id}`} className={wide ? 'sm:col-span-2' : ''}>
      <FieldLabel htmlFor={id} optional={question.optional} hint={question.hint}>
        {question.label}
      </FieldLabel>

      {question.options ? (
        <ChoiceChips
          id={id}
          value={value}
          options={question.options}
          onChange={onChange}
          columns={wide}
        />
      ) : question.type === 'textarea' ? (
        <VoiceNote
          id={id}
          value={value}
          onChange={onChange}
          placeholder={question.placeholder}
          onVoiceChange={onVoiceChange}
        />
      ) : question.suffix ? (
        <div className="relative">
          <input
            id={id}
            type={question.type === 'number' ? 'number' : 'text'}
            inputMode={question.type === 'number' ? 'decimal' : undefined}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`${inputClass} pr-24 ${invalid ? 'border-red-400 ring-4 ring-red-100' : ''}`}
            placeholder={question.placeholder}
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.72rem] font-bold uppercase opacity-35">
            {question.suffix}
          </span>
        </div>
      ) : (
        <input
          id={id}
          type={question.type === 'number' ? 'number' : 'text'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} ${invalid ? 'border-red-400 ring-4 ring-red-100' : ''}`}
          placeholder={question.placeholder}
        />
      )}
    </div>
  )
}
