'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Download,
  HeartHandshake,
  LayoutDashboard,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'
import {
  CRM_EVENT,
  STATUS_META,
  deleteClient,
  getClients,
  getClientsCount,
  markConsultPaid,
  markPlanPaid,
  saveClient,
  seedDemoData,
  type ClientRecord,
  type ClientStatus,
} from '@/lib/crm'
import { dailyActivity, pipelineOf, planMix, recentActivity, revenueOf } from '@/lib/crm-analytics'

type Tab = 'all' | 'leads' | 'clients' | 'plans'

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'all', label: 'Overview', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads', icon: TrendingUp },
  { id: 'clients', label: 'New clients', icon: HeartHandshake },
  { id: 'plans', label: 'Diet plan clients', icon: ClipboardList },
]

const TONE: Record<string, { bg: string; border: string; text: string; dot: string; soft: string }> = {
  lead: { bg: '#fdf6e6', border: '#d9b05a', text: '#8a6320', dot: '#c08f36', soft: '#f3e6c9' },
  client: { bg: '#eaf3eb', border: '#8fbd9f', text: '#2f6b45', dot: '#2f6b45', soft: '#d5e9db' },
  priority: { bg: '#fceeed', border: '#d9a3a1', text: '#8a4141', dot: '#8a4141', soft: '#f3d9d7' },
}

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}
function fmtDateTime(iso: string): string {
  const d = new Date(iso)
  return (
    d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' }) +
    ', ' +
    d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  )
}
function rupees(n: number): string {
  return `₹${n.toLocaleString('en-IN')}`
}

function StatusPill({ status }: { status: ClientStatus }) {
  const meta = STATUS_META[status]
  const tone = TONE[meta.tone]
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.65rem] font-bold"
      style={{ background: tone.bg, color: tone.text, border: `1px solid ${tone.border}88` }}
    >
      <span className="size-1.5 rounded-full" style={{ background: tone.dot }} aria-hidden="true" />
      {meta.short}
    </span>
  )
}

function KpiCard({
  label,
  value,
  hint,
  tone,
  icon: Icon,
  spark,
  active,
  onClick,
}: {
  label: string
  value: string | number
  hint: string
  tone: 'lead' | 'client' | 'priority' | 'money'
  icon: typeof Users
  spark?: number[]
  active?: boolean
  onClick?: () => void
}) {
  const colors = {
    lead: { text: '#8a6320', tint: '#fdf6e6', line: '#c08f36' },
    client: { text: '#2f6b45', tint: '#eaf3eb', line: '#2f6b45' },
    priority: { text: '#8a4141', tint: '#fceeed', line: '#8a4141' },
    money: { text: '#2f3f8a', tint: '#eef1fb', line: '#2f3f8a' },
  }[tone]

  const points = spark ?? []
  const max = Math.max(1, ...points)
  const w = 64
  const h = 22
  const path =
    points.length > 1
      ? points
          .map((p, i) => `${i === 0 ? 'M' : 'L'} ${(i / (points.length - 1)) * w} ${h - (p / max) * (h - 2) - 1}`)
          .join(' ')
      : ''

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="group relative min-w-0 overflow-hidden rounded-[1.4rem] border bg-white p-3.5 text-left transition duration-200 hover:-translate-y-0.5 sm:p-5"
      style={{
        borderColor: active ? colors.line : '#e4e9e5',
        boxShadow: active ? `0 0 0 2px ${colors.line}22, 0 22px 40px -32px ${colors.line}` : '0 20px 40px -34px rgba(24,58,38,.6)',
      }}
    >
      <span
        aria-hidden="true"
        className="absolute -right-8 -top-8 size-24 rounded-full opacity-70"
        style={{ background: `radial-gradient(circle, ${colors.tint}, transparent 70%)` }}
      />
      <span className="relative flex items-start justify-between">
        <span>
          <span className="block text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-[#7c8c80]">
            {label}
          </span>
          <span className="mt-2 block text-[1.55rem] font-semibold leading-none tracking-[-0.02em] sm:text-[2.1rem]" style={{ color: colors.text }}>
            {value}
          </span>
        </span>
        <span
          className="grid size-9 place-items-center rounded-xl"
          style={{ background: colors.tint, color: colors.text }}
        >
          <Icon size={17} aria-hidden="true" />
        </span>
      </span>
      <span className="relative mt-2.5 flex items-end justify-between gap-2 sm:mt-3">
        <span className="text-[0.68rem] leading-snug text-[#7c8c80] sm:text-[0.74rem]">{hint}</span>
        {path ? (
          <svg viewBox={`0 0 ${w} ${h}`} className="shrink-0 opacity-70" width={w} height={h} aria-hidden="true">
            <path d={path} fill="none" stroke={colors.line} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </span>
    </button>
  )
}

function ActivityChart({ days }: { days: { label: string; leads: number; paid: number }[] }) {
  const max = Math.max(1, ...days.map((d) => d.leads + d.paid))
  return (
    <div className="rounded-[1.4rem] border border-[#e4e9e5] bg-white p-5 shadow-[0_20px_40px_-34px_rgba(24,58,38,.6)]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-[#7c8c80]">
            Last 14 days
          </p>
          <h3 className="mt-1 text-[1.25rem] font-semibold tracking-[-0.01em] text-[#163c23]">People in, people paid</h3>
        </div>
        <div className="flex items-center gap-4 text-[0.72rem] text-[#5b6d61]">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#c08f36]" aria-hidden="true" /> Lead
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#2f6b45]" aria-hidden="true" /> Paid
          </span>
        </div>
      </div>

      <div className="mt-6 flex h-44 items-end gap-2" role="img" aria-label="Daily leads and payments for the last 14 days">
        {days.map((d, i) => {
          const total = d.leads + d.paid
          const height = total === 0 ? 3 : Math.max(8, (total / max) * 100)
          const paidShare = total ? (d.paid / total) * 100 : 0
          return (
            <div
              key={d.label + i}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
              title={`${d.label}: ${d.leads} lead${d.leads === 1 ? '' : 's'}, ${d.paid} paid`}
            >
              <div
                className="flex w-full max-w-[1.7rem] flex-col justify-end overflow-hidden rounded-t-md bg-[#f0e2c6] transition duration-500"
                style={{ height: `${height}%` }}
              >
                {d.paid > 0 ? (
                  <div className="w-full bg-[#2f6b45]" style={{ height: `${paidShare}%` }} />
                ) : null}
              </div>
              <span className="h-3.5 text-[0.6rem] leading-none text-[#9aa9a0]">
                {i % 2 === 0 ? d.label.split(' ')[0] : ''}
              </span>
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-dashed border-[#e8ece9] pt-3 text-[0.72rem] text-[#7c8c80]">
        <span>
          <strong className="font-semibold text-[#163c23]">
            {days.reduce((s, d) => s + d.leads + d.paid, 0)}
          </strong>{' '}
          arrived in 14 days
        </span>
        <span>
          <strong className="font-semibold text-[#163c23]">{days.reduce((s, d) => s + d.paid, 0)}</strong> paid
        </span>
      </div>
    </div>
  )
}

function Funnel({ data }: { data: ReturnType<typeof pipelineOf> }) {
  const rows = [
    { label: 'Consultation leads', value: data.consultLeads, tone: 'lead' as const },
    { label: 'Consultation clients', value: data.consultClients, tone: 'client' as const },
    { label: 'Plan leads', value: data.planLeads, tone: 'lead' as const },
    { label: 'Diet plan clients', value: data.planClients, tone: 'priority' as const },
  ]
  const max = Math.max(1, ...rows.map((r) => r.value))
  return (
    <div className="rounded-[1.4rem] border border-[#e4e9e5] bg-white p-5 shadow-[0_20px_40px_-34px_rgba(24,58,38,.6)]">
      <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-[#7c8c80]">Journey funnel</p>
      <h3 className="mt-1 text-[1.25rem] font-semibold tracking-[-0.01em] text-[#163c23]">
        {data.conversion}% convert to a client
      </h3>
      <div className="mt-5 flex flex-col gap-3.5">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex items-baseline justify-between text-[0.78rem]">
              <span className="text-[#3b4a40]">{r.label}</span>
              <span className="font-bold tabular-nums text-[#163c23]">{r.value}</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#f1f4f2]">
              <div
                className="h-full rounded-full transition-[width] duration-500"
                style={{ width: `${(r.value / max) * 100}%`, background: TONE[r.tone].dot }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 border-t border-dashed border-[#e0e7e2] pt-4 text-[0.72rem] leading-relaxed text-[#7c8c80]">
        {data.total} people in the list, {data.paidCount} have paid.
      </p>
    </div>
  )
}

function PlanMix({ rows }: { rows: { name: string; count: number; value: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.count))
  return (
    <div className="rounded-[1.4rem] border border-[#e4e9e5] bg-white p-5 shadow-[0_20px_40px_-34px_rgba(24,58,38,.6)]">
      <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-[#7c8c80]">Plan mix</p>
      <h3 className="mt-1 text-[1.25rem] font-semibold tracking-[-0.01em] text-[#163c23]">Which plans people pick</h3>
      {rows.length === 0 ? (
        <p className="mt-5 text-[0.82rem] text-[#7c8c80]">No plan forms yet.</p>
      ) : (
        <div className="mt-4 flex flex-col gap-2.5">
          {rows.map((r) => (
            <div key={r.name} className="flex items-center gap-3">
              <span className="w-40 shrink-0 truncate text-[0.78rem] text-[#3b4a40]" title={r.name}>
                {r.name.replace('The ', '')}
              </span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#f1f4f2]">
                <span
                  className="block h-full rounded-full bg-[#8a4141]"
                  style={{ width: `${(r.count / max) * 100}%` }}
                />
              </span>
              <span className="w-14 shrink-0 text-right text-[0.74rem] font-bold tabular-nums text-[#163c23]">
                {r.count}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ClientRow({ client, onOpen }: { client: ClientRecord; onOpen: (c: ClientRecord) => void }) {
  const meta = STATUS_META[client.status]
  return (
    <button
      type="button"
      onClick={() => onOpen(client)}
      className="group flex w-full items-center gap-4 rounded-2xl border border-[#e6ebe7] bg-white px-4 py-3.5 text-left transition duration-150 hover:-translate-y-0.5 hover:border-[#c3d2c6] hover:shadow-[0_20px_34px_-30px_rgba(24,58,38,.6)]"
    >
      <span
        className="grid size-10 shrink-0 place-items-center rounded-full text-[0.9rem] font-bold text-white"
        style={{ background: TONE[meta.tone].dot }}
        aria-hidden="true"
      >
        {client.name.trim().slice(0, 1).toUpperCase() || '?'}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="truncate text-[0.95rem] font-semibold text-[#163c23]">{client.name}</span>
          <StatusPill status={client.status} />
        </span>
        <span className="mt-0.5 block truncate text-[0.78rem] text-[#7c8c80]">
          {client.source === 'plan' ? client.planName : 'Quick consultation'}
          {client.phone ? ` · ${client.phone}` : ''}
        </span>
      </span>
      <span className="hidden shrink-0 text-right sm:block">
        <span className="block text-[0.88rem] font-semibold tabular-nums text-[#163c23]">
          {rupees(client.amount)}
          {client.paid ? '' : ' due'}
        </span>
        <span className="text-[0.7rem] text-[#9aa9a0]">{fmtDate(client.createdAt)}</span>
      </span>
      <ChevronRight
        size={16}
        className="shrink-0 text-[#b3c1b6] transition group-hover:translate-x-0.5 group-hover:text-[#2f6b45]"
        aria-hidden="true"
      />
    </button>
  )
}

function DetailDrawer({
  client,
  onClose,
  onChange,
}: {
  client: ClientRecord
  onClose: () => void
  onChange: (c: ClientRecord) => void
}) {
  const meta = STATUS_META[client.status]
  const details = Object.entries(client.details ?? {}).filter(([, v]) => String(v ?? '').trim())
  const [callAt, setCallAt] = useState(client.callAt ?? '')

  useEffect(() => {
    setCallAt(client.callAt ?? '')
  }, [client])

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0f2016]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`${client.name} details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <aside className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-[#fbfaf5] shadow-[-40px_0_80px_-40px_rgba(0,0,0,.6)]">
        <header className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[#e4e9e5] bg-white/95 px-5 py-4 backdrop-blur">
          <div className="flex items-start gap-3">
            <span
              className="mt-1 grid size-10 shrink-0 place-items-center rounded-full font-bold text-white"
              style={{ background: TONE[meta.tone].dot }}
              aria-hidden="true"
            >
              {client.name.trim().slice(0, 1).toUpperCase() || '?'}
            </span>
            <div>
              <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-[#7c8c80]">{meta.label}</p>
              <h2 className="mt-0.5 text-[1.35rem] font-semibold leading-tight tracking-[-0.01em] text-[#163c23]">
                {client.name}
              </h2>
              <p className="mt-0.5 text-[0.72rem] text-[#7c8c80]">{meta.description}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-[#e4e9e5] bg-white text-[#5b6d61] transition hover:bg-[#f1f4f2]"
            aria-label="Close"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-col gap-3.5 px-5 py-5">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-[#e4e9e5] bg-white px-3.5 py-3">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">Amount</p>
              <p className="mt-1 text-[1.05rem] font-semibold tabular-nums text-[#163c23]">
                {rupees(client.amount)}{' '}
                <span className="text-[0.68rem] font-medium text-[#7c8c80]">{client.paid ? 'paid' : 'due'}</span>
              </p>
            </div>
            <div className="rounded-xl border border-[#e4e9e5] bg-white px-3.5 py-3">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">Created</p>
              <p className="mt-1 text-[0.8rem] font-medium text-[#3b4a40]">{fmtDateTime(client.createdAt)}</p>
            </div>
          </div>

          <div className="rounded-xl border border-[#e4e9e5] bg-white px-3.5 py-3.5">
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">Contact</p>
            <div className="mt-2 flex flex-col gap-2 text-[0.86rem] text-[#3b4a40]">
              <p className="flex items-center gap-2">
                <span className="text-[#7c8c80]">☎</span>
                {client.phone || <span className="italic text-[#9aa9a0]">No phone number</span>}
              </p>
              {client.email ? (
                <p className="flex items-center gap-2">
                  <span className="text-[#7c8c80]">✉</span>
                  {client.email}
                </p>
              ) : null}
              {client.state || client.country ? (
                <p className="flex items-center gap-2">
                  <span className="text-[#7c8c80]">⌖</span>
                  {[client.state, client.country].filter(Boolean).join(', ')}
                </p>
              ) : null}
            </div>
          </div>

          {client.source === 'plan' ? (
            <div className="rounded-xl border border-[#e4e9e5] bg-white px-3.5 py-3.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">Plan</p>
                  <p className="mt-1 text-[0.92rem] font-semibold text-[#163c23]">{client.planName}</p>
                </div>
                <span className="rounded-full bg-[#fceeed] px-2.5 py-1 text-[0.68rem] font-bold tabular-nums text-[#8a4141]">
                  {client.progress ?? 0}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={client.progress ?? 0}
                onChange={(e) =>
                  onChange({ ...client, progress: Number(e.target.value), updatedAt: new Date().toISOString() })
                }
                className="mt-3 w-full accent-[#8a4141]"
                aria-label="Plan progress"
              />
            </div>
          ) : (
            <div className="rounded-xl border border-[#e4e9e5] bg-white px-3.5 py-3.5">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">
                Consultation video call
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Calendar size={14} className="text-[#7c8c80]" aria-hidden="true" />
                <input
                  type="datetime-local"
                  value={callAt ? callAt.slice(0, 16) : ''}
                  onChange={(e) => {
                    setCallAt(e.target.value)
                    onChange({
                      ...client,
                      callAt: new Date(e.target.value).toISOString(),
                      updatedAt: new Date().toISOString(),
                    })
                  }}
                  className="flex-1 rounded-lg border border-[#e4e9e5] bg-[#fbfaf5] px-2.5 py-1.5 text-[0.82rem] text-[#3b4a40]"
                  aria-label="Consultation call date and time"
                />
              </div>
              {client.callAt ? (
                <p className="mt-1.5 text-[0.72rem] text-[#7c8c80]">
                  Scheduled for {fmtDateTime(client.callAt)}
                </p>
              ) : null}
            </div>
          )}

          {details.length ? (
            <div className="rounded-xl border border-[#e4e9e5] bg-white px-3.5 py-3.5">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">
                What they told us
              </p>
              <dl className="mt-2 grid gap-2 text-[0.8rem]">
                {details.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-dashed border-[#eef1ef] pb-1.5 last:border-0 last:pb-0">
                    <dt className="text-[#7c8c80]">{k.replace(/_/g, ' ')}</dt>
                    <dd className="text-right font-medium text-[#3b4a40]">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {client.files?.length ? (
            <div className="rounded-xl border border-[#e4e9e5] bg-white px-3.5 py-3.5">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">Uploads</p>
              <ul className="mt-2 flex flex-col gap-1.5 text-[0.82rem] text-[#3b4a40]">
                {client.files.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <ClipboardList size={13} className="text-[#7c8c80]" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {client.voiceNotes?.length ? (
            <div className="rounded-xl border border-[#e4e9e5] bg-white px-3.5 py-3.5">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">Voice notes</p>
              <ul className="mt-2 flex flex-col gap-1 text-[0.82rem] text-[#3b4a40]">
                {client.voiceNotes.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="rounded-xl border border-[#e4e9e5] bg-white px-3.5 py-3.5">
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">Notes</p>
            <textarea
              value={client.notes ?? ''}
              onChange={(e) =>
                onChange({ ...client, notes: e.target.value, updatedAt: new Date().toISOString() })
              }
              rows={3}
              className="mt-2 w-full resize-none rounded-lg border border-[#e4e9e5] bg-[#fbfaf5] px-2.5 py-2 text-[0.82rem] text-[#3b4a40] outline-none focus:border-[#2f6b45]"
              placeholder="Add a follow-up note…"
            />
          </div>

          <div className="flex flex-col gap-2 pt-1">
            {client.status === 'consult_lead' ? (
              <button
                type="button"
                onClick={() => onChange(markConsultPaid(client))}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2f6b45] px-4 py-3 text-[0.86rem] font-semibold text-white transition hover:brightness-110"
              >
                <Check size={15} aria-hidden="true" />
                Mark consultation paid → new client
              </button>
            ) : null}
            {client.status === 'plan_lead' ? (
              <button
                type="button"
                onClick={() => onChange(markPlanPaid(client))}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8a4141] px-4 py-3 text-[0.86rem] font-semibold text-white transition hover:brightness-110"
              >
                <Check size={15} aria-hidden="true" />
                Mark plan paid → high priority
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => {
                deleteClient(client.id)
                onClose()
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e4e9e5] px-4 py-2.5 text-[0.8rem] font-medium text-[#7c8c80] transition hover:bg-[#f1f4f2]"
            >
              <Trash2 size={14} aria-hidden="true" />
              Delete this record
            </button>
          </div>
        </div>
      </aside>
    </div>
  )
}

export default function AdminPage() {
  const [clients, setClients] = useState<ClientRecord[]>([])
  const [tab, setTab] = useState<Tab>('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<ClientRecord | null>(null)
  const [loaded, setLoaded] = useState(false)

  const refresh = useCallback(() => {
    setClients(getClients())
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded && getClientsCount() === 0) seedDemoData()
    refresh()
    const onChange = () => refresh()
    window.addEventListener(CRM_EVENT, onChange)
    window.addEventListener('storage', onChange)
    return () => {
      window.removeEventListener(CRM_EVENT, onChange)
      window.removeEventListener('storage', onChange)
    }
  }, [loaded, refresh])

  const pipeline = useMemo(() => pipelineOf(clients), [clients])
  const revenue = useMemo(() => revenueOf(clients), [clients])
  const days = useMemo(() => dailyActivity(clients, 14), [clients])
  const mix = useMemo(() => planMix(clients), [clients])
  const recent = useMemo(() => recentActivity(clients, 5), [clients])
  const pending = useMemo(
    () => clients.filter((c) => !c.paid).reduce((sum, c) => sum + c.amount, 0),
    [clients],
  )

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = clients
    if (tab === 'leads') list = list.filter((c) => c.status === 'consult_lead' || c.status === 'plan_lead')
    if (tab === 'clients') list = list.filter((c) => c.status === 'consult_client')
    if (tab === 'plans') list = list.filter((c) => c.status === 'plan_priority')
    if (q) {
      list = list.filter((c) =>
        [c.name, c.phone, c.planName, c.notes].filter(Boolean).join(' ').toLowerCase().includes(q),
      )
    }
    return list
  }, [clients, tab, query])

  const exportCsv = () => {
    const headers = ['name', 'phone', 'source', 'status', 'plan', 'amount', 'paid', 'progress', 'created', 'notes']
    const rows = clients.map((c) => [
      c.name,
      c.phone,
      c.source,
      c.status,
      c.planName ?? '',
      c.amount,
      c.paid ? 'yes' : 'no',
      c.progress ?? '',
      c.createdAt,
      (c.notes ?? '').replace(/\n/g, ' '),
    ])
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `clients-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const onDrawerChange = (updated: ClientRecord) => {
    const saved = saveClient({ ...updated, updatedAt: new Date().toISOString() })
    setSelected(saved)
    refresh()
  }

  const sparkLeads = days.map((d) => d.leads + d.paid)

  // Until the store has been read from the browser, show a quiet loading state
  // rather than flashing a screen of zeros.
  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f4ee] text-[#163c23]">
        <div className="flex flex-col items-center gap-3">
          <span className="size-7 animate-spin rounded-full border-2 border-[#c3d2c6] border-t-[#163c23]" aria-hidden="true" />
          <p className="text-[0.82rem] text-[#7c8c80]">Loading clients…</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#f6f4ee] text-[#163c23]">
      <div className="mx-auto flex w-full max-w-[88rem] gap-0">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-[#e4e9e5] bg-white/70 px-4 py-5 backdrop-blur lg:flex">
          <Link href="/" className="flex flex-col gap-0.5 px-2">
            <span className="font-serif text-[1.45rem] font-semibold leading-none tracking-[-0.01em] text-[#163c23]">
              Simran Kumawat
            </span>
            <span className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[#9aa9a0]">Client OS</span>
          </Link>

          <nav className="mt-7 flex flex-col gap-1" aria-label="Dashboard views">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id
              const count =
                id === 'leads'
                  ? pipeline.consultLeads + pipeline.planLeads
                  : id === 'clients'
                    ? pipeline.consultClients
                    : id === 'plans'
                      ? pipeline.planClients
                      : clients.length
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  aria-pressed={active}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[0.82rem] font-medium transition ${
                    active ? 'bg-[#163c23] text-white shadow-[0_14px_26px_-18px_rgba(22,60,35,.9)]' : 'text-[#5b6d61] hover:bg-[#f1f4f2]'
                  }`}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span className="flex-1">{label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[0.6rem] font-bold tabular-nums ${
                      active ? 'bg-white/15 text-white/90' : 'bg-[#f1f4f2] text-[#7c8c80]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-2 border-t border-dashed border-[#e4e9e5] pt-4">
            <div className="rounded-xl bg-[#f7f8f6] px-3 py-2.5">
              <p className="text-[0.56rem] font-bold uppercase tracking-[0.12em] text-[#7c8c80]">Collected</p>
              <p className="mt-0.5 text-[1.1rem] font-semibold tabular-nums text-[#163c23]">{rupees(revenue)}</p>
              <p className="text-[0.62rem] text-[#9aa9a0]">{rupees(pending)} still due</p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[0.76rem] font-medium text-[#5b6d61] transition hover:bg-[#f1f4f2]"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              Back to website
            </Link>
          </div>
        </aside>

        {/* Main */}
        <div className="min-w-0 flex-1">
          <header className="flex flex-col gap-4 border-b border-[#e4e9e5] bg-white/70 px-5 py-5 backdrop-blur sm:flex-row sm:items-end sm:justify-between sm:px-8">
            <div>
              <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.18em] text-[#9aa9a0]">
                Dt. Simran Kumawat · Client OS
              </p>
              <h1 className="mt-1 text-[2rem] font-semibold leading-none tracking-[-0.025em] text-[#163c23] sm:text-[2.3rem]">
                {TABS.find((t) => t.id === tab)?.label ?? 'Overview'}
              </h1>
              <p className="mt-1.5 text-[0.84rem] text-[#7c8c80]">
                Every lead, every client, every payment: one place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-56">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9aa9a0]"
                  aria-hidden="true"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search clients…"
                  aria-label="Search clients"
                  className="w-full rounded-full border border-[#e4e9e5] bg-white py-2 pl-9 pr-3.5 text-[0.8rem] outline-none transition focus:border-[#2f6b45]"
                />
              </div>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e9e5] bg-white px-3.5 py-2 text-[0.76rem] font-medium text-[#3b4a40] transition hover:bg-[#f1f4f2]"
              >
                <Download size={13} aria-hidden="true" />
                Export
              </button>
              <button
                type="button"
                onClick={() => {
                  seedDemoData()
                  refresh()
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e9e5] bg-white px-3.5 py-2 text-[0.76rem] font-medium text-[#3b4a40] transition hover:bg-[#f1f4f2]"
                title="Replace the list with demo records"
              >
                <Sparkles size={13} aria-hidden="true" />
                Demo data
              </button>
            </div>
          </header>

          <div className="px-5 py-7 sm:px-8">
            {/* KPI row */}
            <section aria-label="Summary" className="grid grid-cols-2 gap-2.5 sm:gap-3.5 xl:grid-cols-4">
              <KpiCard
                label="Leads"
                value={pipeline.consultLeads + pipeline.planLeads}
                hint={`${rupees(pending)} waiting on payment`}
                tone="lead"
                icon={TrendingUp}
                spark={sparkLeads}
                active={tab === 'leads'}
                onClick={() => setTab('leads')}
              />
              <KpiCard
                label="New clients"
                value={pipeline.consultClients}
                hint="paid the ₹199 consultation"
                tone="client"
                icon={HeartHandshake}
                active={tab === 'clients'}
                onClick={() => setTab('clients')}
              />
              <KpiCard
                label="Diet plan clients"
                value={pipeline.planClients}
                hint="high priority for plan building"
                tone="priority"
                icon={ClipboardList}
                active={tab === 'plans'}
                onClick={() => setTab('plans')}
              />
              <KpiCard
                label="Collected"
                value={rupees(revenue)}
                hint={`${pipeline.paidCount} paid client${pipeline.paidCount === 1 ? '' : 's'}`}
                tone="money"
                icon={CircleDollarSign}
                active={tab === 'all'}
                onClick={() => setTab('all')}
              />
            </section>

            {/* Charts row */}
            <section aria-label="Activity" className="mt-5 grid gap-4 xl:grid-cols-[1.35fr_0.85fr_0.8fr]">
              <ActivityChart days={days} />
              <Funnel data={pipeline} />
              <PlanMix rows={mix} />
            </section>

            {/* Two-column lower: list + recent */}
            <section className="mt-6 grid gap-5 xl:grid-cols-[1.6fr_0.9fr]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-[1.05rem] font-semibold tracking-[-0.01em] text-[#163c23]">
                    {tab === 'all' ? 'Everyone' : TABS.find((t) => t.id === tab)?.label}
                    <span className="ml-2 text-[0.76rem] font-normal text-[#9aa9a0]">{visible.length}</span>
                  </h2>
                  {/* Small screens: the sidebar is hidden, so the views need their own switcher */}
                  <div className="flex gap-1 overflow-x-auto lg:hidden">
                    {TABS.map(({ id, label }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setTab(id)}
                        aria-pressed={tab === id}
                        className={`shrink-0 rounded-full px-3 py-1.5 text-[0.74rem] font-medium transition ${
                          tab === id ? 'bg-[#163c23] text-white' : 'bg-white text-[#5b6d61]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-3 flex flex-col gap-2.5">
                  {visible.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#d8e0da] bg-white px-5 py-10 text-center text-[0.84rem] text-[#9aa9a0]">
                      {query ? 'No one matches that search.' : 'Nothing here yet.'}
                    </div>
                  ) : (
                    visible.map((c) => <ClientRow key={c.id} client={c} onOpen={setSelected} />)
                  )}
                </div>
              </div>

              <aside className="h-fit rounded-[1.4rem] border border-[#e4e9e5] bg-white p-5 shadow-[0_20px_40px_-34px_rgba(24,58,38,.6)]">
                <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.16em] text-[#7c8c80]">
                  Recent activity
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {recent.map((c) => {
                    const meta = STATUS_META[c.status]
                    return (
                      <li key={c.id} className="flex items-start gap-3">
                        <span
                          className="mt-1.5 size-2 shrink-0 rounded-full"
                          style={{ background: TONE[meta.tone].dot }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => setSelected(c)}
                            className="block truncate text-left text-[0.82rem] font-medium text-[#163c23] hover:underline"
                          >
                            {c.name}
                          </button>
                          <p className="text-[0.7rem] text-[#9aa9a0]">
                            {meta.short} · {fmtDate(c.updatedAt)}
                          </p>
                        </div>
                        <span className="shrink-0 text-[0.72rem] font-semibold tabular-nums text-[#5b6d61]">
                          {rupees(c.amount)}
                        </span>
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-5 border-t border-dashed border-[#e4e9e5] pt-3 text-[0.68rem] leading-relaxed text-[#9aa9a0]">
                  Records live in this browser (localStorage). No database yet: anyone who uses the site in
                  this browser appears here.
                </p>
              </aside>
            </section>

            <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#e4e9e5] pt-4 text-[0.72rem] text-[#9aa9a0]">
              <span className="font-medium text-[#5b6d61]">Made by Satyam Sadaye</span>
              <span className="inline-flex items-center gap-1.5">
                <Users size={12} aria-hidden="true" />
                {clients.length} record{clients.length === 1 ? '' : 's'} in this browser
                <ArrowUpRight size={11} className="opacity-50" aria-hidden="true" />
              </span>
            </footer>
          </div>
        </div>
      </div>

      {selected ? <DetailDrawer client={selected} onClose={() => setSelected(null)} onChange={onDrawerChange} /> : null}
    </main>
  )
}
