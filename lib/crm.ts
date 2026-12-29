'use client'

/**
 * Tiny browser-side CRM store. No database yet — everything lives in
 * localStorage under one key, keyed by a version so a schema change can
 * start fresh. The dashboard reads the same store the site writes to.
 */

export const CRM_KEY = 'dietician-crm-v1'
export const CRM_EVENT = 'dietician-crm-changed'

export type ClientStatus =
  | 'consult_lead' // clicked consultation, did not pay
  | 'consult_client' // paid consultation — video call to arrange
  | 'plan_lead' // filled plan form, did not pay
  | 'plan_priority' // paid plan — high priority

export type ClientRecord = {
  id: string
  name: string
  phone: string
  email?: string
  country?: string
  state?: string
  age?: string
  source: 'consultation' | 'plan'
  status: ClientStatus
  planSlug?: string
  planName?: string
  amount: number
  paid: boolean
  createdAt: string
  updatedAt: string
  details?: Record<string, string>
  files?: string[]
  voiceNotes?: string[]
  notes?: string
  progress?: number // 0–100, diet plan clients
  callAt?: string // ISO string, consultation video call
}

const PLAN_PRICE = 2000
const CONSULT_PRICE = 199

function nowIso(): string {
  return new Date().toISOString()
}

function newId(): string {
  return `c_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
}

function read(): ClientRecord[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(CRM_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as ClientRecord[]) : []
  } catch {
    return []
  }
}

function write(records: ClientRecord[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(CRM_KEY, JSON.stringify(records))
  window.dispatchEvent(new Event(CRM_EVENT))
}

function sortNewestFirst(records: ClientRecord[]): ClientRecord[] {
  return [...records].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export function getClients(): ClientRecord[] {
  return sortNewestFirst(read())
}

export function getClientsCount(): number {
  return read().length
}

export function saveClient(record: ClientRecord) {
  const all = read()
  const idx = all.findIndex((r) => r.id === record.id)
  const next = { ...record, updatedAt: nowIso() }
  if (idx >= 0) all[idx] = next
  else all.push(next)
  write(all)
  return next
}

export function deleteClient(id: string) {
  write(read().filter((r) => r.id !== id))
}

export function clearAll() {
  write([])
}

/** Consultation CTA clicked but no payment: a lead, with a click-through event. */
export function recordConsultClick() {
  const record: ClientRecord = {
    id: newId(),
    name: 'Anonymous visitor',
    phone: '',
    source: 'consultation',
    status: 'consult_lead',
    amount: CONSULT_PRICE,
    paid: false,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    notes: 'Clicked “Book Quick Consultation” and did not complete payment.',
  }
  saveClient(record)
  return record
}

/**
 * Plan form submitted. A filled form with no payment is a lead; once the
 * payment button is used the same record is promoted to high priority.
 */
export function recordPlanIntake(input: {
  slug: string
  planName: string
  values: Record<string, string>
  files?: string[]
  voiceNotes?: string[]
}): ClientRecord {
  const { slug, planName, values, files = [], voiceNotes = [] } = input
  const name = [values.firstName, values.lastName].filter(Boolean).join(' ').trim() || 'Unknown client'
  const record: ClientRecord = {
    id: newId(),
    name,
    phone: values.phone ?? '',
    email: values.email ?? '',
    country: values.country ?? '',
    state: values.state ?? '',
    age: values.age ?? '',
    source: 'plan',
    status: 'plan_lead',
    planSlug: slug,
    planName,
    amount: PLAN_PRICE,
    paid: false,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    details: values,
    files,
    voiceNotes,
    progress: 0,
    notes: 'Filled the plan intake form. Payment not completed — follow up to find out why.',
  }
  saveClient(record)
  return record
}

/** The Razorpay button was used: promote the lead to a paid, high-priority client. */
export function markPlanPaid(record: ClientRecord) {
  return saveClient({
    ...record,
    status: 'plan_priority',
    paid: true,
    amount: PLAN_PRICE,
    notes: 'Paid via Razorpay. High priority for plan building.',
  })
}

export function markConsultPaid(record: ClientRecord) {
  return saveClient({
    ...record,
    status: 'consult_client',
    paid: true,
    amount: CONSULT_PRICE,
    notes: 'Consultation paid. Arrange the video call.',
  })
}

export const STATUS_META: Record<
  ClientStatus,
  { label: string; short: string; tone: 'lead' | 'client' | 'plan' | 'priority'; description: string }
> = {
  consult_lead: {
    label: 'Consultation lead',
    short: 'Lead',
    tone: 'lead',
    description: 'Clicked the consultation, did not pay',
  },
  consult_client: {
    label: 'Consultation client',
    short: 'New client',
    tone: 'client',
    description: 'Paid for the ₹199 consultation',
  },
  plan_lead: {
    label: 'Plan lead',
    short: 'Lead',
    tone: 'lead',
    description: 'Filled the plan form, did not pay',
  },
  plan_priority: {
    label: 'Diet plan client',
    short: 'Priority',
    tone: 'priority',
    description: 'Paid for a diet plan — high priority',
  },
}

/** Demo records so the dashboard is not empty on first open. */
export function seedDemoData() {
  const day = 24 * 60 * 60 * 1000
  const at = (daysAgo: number) => new Date(Date.now() - daysAgo * day).toISOString()

  const demo: ClientRecord[] = [
    {
      id: 'demo_1',
      name: 'Riya Shah',
      phone: '+91 98765 43210',
      country: 'India',
      state: 'Gujarat',
      age: '28',
      source: 'plan',
      status: 'plan_priority',
      planSlug: 'weight-loss',
      planName: 'The Weight-Off Plan',
      amount: PLAN_PRICE,
      paid: true,
      createdAt: at(2),
      updatedAt: at(1),
      progress: 40,
      notes: 'Paid via Razorpay. High priority for plan building.',
      files: ['lipid-profile.pdf', 'blood-report.jpg'],
      details: { goal_weight: '65', eating_pattern: 'Vegetarian', activity: 'Light walks through the day' },
    },
    {
      id: 'demo_2',
      name: 'Aarav Mehta',
      phone: '+91 90000 12345',
      country: 'India',
      state: 'Maharashtra',
      age: '34',
      source: 'plan',
      status: 'plan_lead',
      planSlug: 'diabetes-care',
      planName: 'The Sugar-Balance Plan',
      amount: PLAN_PRICE,
      paid: false,
      createdAt: at(5),
      updatedAt: at(5),
      progress: 0,
      notes: 'Filled the plan intake form. Payment not completed — follow up to find out why.',
      details: { fasting_sugar: '132', hba1c: '7.4', medication: 'Metformin' },
    },
    {
      id: 'demo_3',
      name: 'Neha Kulkarni',
      phone: '+91 99887 76655',
      country: 'India',
      state: 'Karnataka',
      age: '31',
      source: 'consultation',
      status: 'consult_client',
      amount: CONSULT_PRICE,
      paid: true,
      createdAt: at(3),
      updatedAt: at(2),
      callAt: new Date(Date.now() + 2 * day).toISOString(),
      notes: 'Consultation paid. Arrange the video call.',
    },
    {
      id: 'demo_4',
      name: 'Anonymous visitor',
      phone: '',
      source: 'consultation',
      status: 'consult_lead',
      amount: CONSULT_PRICE,
      paid: false,
      createdAt: at(0.4),
      updatedAt: at(0.4),
      notes: 'Clicked “Book Quick Consultation” and did not complete payment.',
    },
    {
      id: 'demo_5',
      name: 'Simran Patel',
      phone: '+91 91234 56780',
      country: 'India',
      state: 'Gujarat',
      age: '26',
      source: 'consultation',
      status: 'consult_lead',
      amount: CONSULT_PRICE,
      paid: false,
      createdAt: at(6),
      updatedAt: at(6),
      notes: 'Clicked “Book Quick Consultation” and did not complete payment.',
    },
    {
      id: 'demo_6',
      name: 'Priya Nair',
      phone: '+91 98111 22334',
      country: 'India',
      state: 'Kerala',
      age: '29',
      source: 'plan',
      status: 'plan_priority',
      planSlug: 'pcos-care',
      planName: 'The PCOS Harmony Plan',
      amount: PLAN_PRICE,
      paid: true,
      createdAt: at(9),
      updatedAt: at(4),
      progress: 75,
      notes: 'Paid via Razorpay. High priority for plan building.',
      details: { cycle: 'Irregular', main_concern: 'Weight gain', thyroid: 'No thyroid issue' },
    },
  ]
  write(demo)
  return demo
}
