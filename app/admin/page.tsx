'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Download,
  HeartHandshake,
  LayoutDashboard,
  Phone,
  RefreshCw,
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
  clearAll,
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

type Tab = 'all' | 'leads' | 'clients' | 'plans'

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'all', label: 'Overview', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads', icon: TrendingUp },
  { id: 'clients', label: 'New clients', icon: HeartHandshake },
  { id: 'plans', label: 'Diet plan clients', icon: ClipboardList },
]

const TONE: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  lead: { bg: '#fdf4e2', border: '#d3a63f', text: '#8a6320', dot: '#c08f36' },
  client: { bg: '#e9f2ea', border: '#2f6b45', text: '#2f6b45', dot: '#2f6b45' },
  priority: { bg: '#fcedec', border: '#8a4141', text: '#8a4141', dot: '#8a4141' },
}

function fmtDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}
function fmtDateTime(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' }) +
    ', ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}
function rupees(n: number): string {
  return `₹${n.toLocaleString('en-IN')}`
}

function StatusPill({ status }: { status: ClientStatus }) {
  const meta = STATUS_META[status]
  const tone = TONE[meta.tone]
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.66rem] font-bold"
      style={{ background: tone.bg, color: tone.text, border: `1px solid ${tone.border}55` }}
    >
      <span className="size-1.5 rounded-full" style={{ background: tone.dot }} aria-hidden="true" />
      {meta.short}
    </span>
  )
}

function StatCard({
  label,
  value,
  hint,
  tone,
  icon: Icon,
  onClick,
  active,
}: {
  label: string
  value: string | number
  hint: string
  tone: 'lead' | 'client' | 'priority' | 'money'
  icon: typeof Users
  onClick?: () => void
  active?: boolean
}) {
  const colors = {
    lead: { bg: '#fdf4e2', border: '#d3a63f', text: '#8a6320' },
    client: { bg: '#e9f2ea', border: '#2f6b45', text: '#2f6b45' },
    priority: { bg: '#fcedec', border: '#8a4141', text: '#8a4141' },
    money: { bg: '#eef1fb', border: '#2f3f8a', text: '#2f3f8a' },
  }[tone]

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col rounded-2xl border p-4 text-left transition ${
        active ? 'ring-2 ring-offset-2' : 'hover:-translate-y-0.5'
      }`}
      style={{
        background: colors.bg,
        borderColor: colors.border + 'aa',
        outlineColor: colors.border,
        outlineOffset: 2,
        boxShadow: active ? `0 0 0 2px ${colors.border}` : '0 16px 30px -24px rgba(24,58,38,.5)',
      }}
      aria-pressed={active}
    >
      <span className="flex items-center justify-between">
        <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.14em]" style={{ color: colors.text }}>
          {label}
        </span>
        <Icon size={15} style={{ color: colors.text }} aria-hidden="true" />
      </span>
      <span className="mt-2 font-serif text-[2rem] font-semibold leading-none" style={{ color: colors.text }}>
        {value}
      </span>
      <span className="mt-1.5 text-[0.72rem] opacity-70">{hint}</span>
    </button>
  )
}

function ClientRow({
  client,
  onOpen,
}: {
  client: ClientRecord
  onOpen: (c: ClientRecord) => void
}) {
  const meta = STATUS_META[client.status]
  return (
    <button
      type="button"
      onClick={() => onOpen(client)}
      className="flex w-full items-center gap-4 rounded-2xl border border-border bg-white px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_18px_30px_-26px_rgba(24,58,38,.55)]"
    >
      <span
        className="grid size-10 shrink-0 place-items-center rounded-full font-bold text-white"
        style={{ background: TONE[meta.tone].dot }}
        aria-hidden="true"
      >
        {client.name.trim().slice(0, 1).toUpperCase() || '?'}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="truncate text-[0.95rem] font-bold text-foreground">{client.name}</span>
          <StatusPill status={client.status} />
        </span>
        <span className="mt-0.5 block truncate text-[0.78rem] text-muted-foreground">
          {client.source === 'plan' ? client.planName : 'Quick consultation'}
          {client.phone ? ` · ${client.phone}` : ''}
        </span>
      </span>
      <span className="hidden shrink-0 text-right sm:block">
        <span className="block text-[0.86rem] font-bold text-foreground">
          {rupees(client.amount)}
          {client.paid ? '' : ' due'}
        </span>
        <span className="text-[0.7rem] text-muted-foreground">{fmtDate(client.createdAt)}</span>
      </span>
      <ChevronRight size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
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

  const promoteConsult = () => onChange(markConsultPaid(client))
  const promotePlan = () => onChange(markPlanPaid(client))

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-label={`${client.name} details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <aside className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-[#fbfaf5] shadow-[-30px_0_60px_-30px_rgba(0,0,0,.5)]">
        <header className="sticky top-0 flex items-start justify-between gap-3 border-b border-border bg-white/95 px-5 py-4 backdrop-blur">
          <div>
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
              {meta.label}
            </p>
            <h2 className="mt-0.5 font-serif text-[1.7rem] font-semibold leading-tight">{client.name}</h2>
            <p className="mt-0.5 text-[0.72rem] text-muted-foreground">{meta.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full border border-border bg-white transition hover:bg-secondary"
            aria-label="Close"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-col gap-4 px-5 py-5">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-border bg-white px-3 py-2.5">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">Amount</p>
              <p className="mt-0.5 text-[0.95rem] font-bold">
                {rupees(client.amount)} <span className="text-[0.7rem] font-medium opacity-60">{client.paid ? 'paid' : 'due'}</span>
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white px-3 py-2.5">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">Created</p>
              <p className="mt-0.5 text-[0.82rem] font-semibold">{fmtDateTime(client.createdAt)}</p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-white px-3 py-3">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">Contact</p>
            <div className="mt-1.5 flex flex-col gap-1.5 text-[0.86rem]">
              <p className="flex items-center gap-2">
                <Phone size={13} className="text-muted-foreground" aria-hidden="true" />
                {client.phone || <span className="italic opacity-60">No phone number</span>}
              </p>
              {client.email ? (
                <p className="flex items-center gap-2">
                  <span className="text-muted-foreground">✉</span>
                  {client.email}
                </p>
              ) : null}
              {client.state || client.country ? (
                <p className="flex items-center gap-2">
                  <span className="text-muted-foreground">📍</span>
                  {[client.state, client.country].filter(Boolean).join(', ')}
                </p>
              ) : null}
            </div>
          </div>

          {client.source === 'plan' ? (
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">Plan</p>
              <p className="mt-1 text-[0.92rem] font-bold">{client.planName}</p>
              <div className="mt-3">
                <div className="flex items-center justify-between text-[0.7rem] text-muted-foreground">
                  <span>Progress</span>
                  <span className="font-bold text-foreground">{client.progress ?? 0}%</span>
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
                  className="mt-2 w-full accent-[var(--primary)]"
                  aria-label="Plan progress"
                />
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                Consultation video call
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Calendar size={14} className="text-muted-foreground" aria-hidden="true" />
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
                  className="flex-1 rounded-lg border border-border bg-white px-2.5 py-1.5 text-[0.82rem]"
                  aria-label="Consultation call date and time"
                />
              </div>
              {client.callAt ? (
                <p className="mt-1.5 text-[0.72rem] text-muted-foreground">
                  Scheduled for {fmtDateTime(client.callAt)}
                </p>
              ) : null}
            </div>
          )}

          {details.length ? (
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                What they told us
              </p>
              <dl className="mt-2 grid gap-1.5 text-[0.8rem]">
                {details.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">{k.replace(/_/g, ' ')}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {client.files?.length ? (
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">Uploads</p>
              <ul className="mt-1.5 flex flex-col gap-1 text-[0.82rem]">
                {client.files.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <ClipboardList size={13} className="text-muted-foreground" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {client.voiceNotes?.length ? (
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">Voice notes</p>
              <ul className="mt-1.5 flex flex-col gap-1 text-[0.82rem]">
                {client.voiceNotes.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="rounded-xl border border-border bg-white px-3 py-3">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">Notes</p>
            <textarea
              value={client.notes ?? ''}
              onChange={(e) =>
                onChange({ ...client, notes: e.target.value, updatedAt: new Date().toISOString() })
              }
              rows={3}
              className="mt-1.5 w-full resize-none rounded-lg border border-border bg-[#fbfaf5] px-2.5 py-2 text-[0.82rem] outline-none focus:border-primary"
              placeholder="Add a follow-up note…"
            />
          </div>

          <div className="flex flex-col gap-2">
            {client.status === 'consult_lead' ? (
              <button
                type="button"
                onClick={promoteConsult}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2f6b45] px-4 py-3 text-[0.86rem] font-bold text-white transition hover:brightness-110"
              >
                <Check size={15} aria-hidden="true" />
                Mark consultation paid → new client
              </button>
            ) : null}
            {client.status === 'plan_lead' ? (
              <button
                type="button"
                onClick={promotePlan}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8a4141] px-4 py-3 text-[0.86rem] font-bold text-white transition hover:brightness-110"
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
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-[0.82rem] font-semibold text-muted-foreground transition hover:bg-secondary"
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
    // First visit: seed demo rows so the dashboard is never a blank canvas.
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

  const stats = useMemo(() => {
    const leads = clients.filter((c) => c.status === 'consult_lead' || c.status === 'plan_lead')
    const consultClients = clients.filter((c) => c.status === 'consult_client')
    const planClients = clients.filter((c) => c.status === 'plan_priority')
    const paidTotal = clients.filter((c) => c.paid).reduce((sum, c) => sum + c.amount, 0)
    const pendingTotal = clients.filter((c) => !c.paid).reduce((sum, c) => sum + c.amount, 0)
    return { leads, consultClients, planClients, paidTotal, pendingTotal }
  }, [clients])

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

  return (
    <main className="min-h-screen bg-[#fbfaf5] text-[oklch(0.24_0.035_150)]">
      <div className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#163c23] pb-4">
          <div>
            <p className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
              Dt. Simran Kumawat · clients
            </p>
            <h1 className="mt-1 font-serif text-[2.4rem] font-semibold leading-none text-[#163c23] sm:text-[2.8rem]">
              Main dashboard
            </h1>
            <p className="mt-1.5 text-[0.88rem] text-muted-foreground">
              Every lead, every client, every payment: one place.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-[0.78rem] font-semibold transition hover:bg-secondary"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Website
            </Link>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-[0.78rem] font-semibold transition hover:bg-secondary"
            >
              <Download size={14} aria-hidden="true" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => {
                seedDemoData()
                refresh()
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-[0.78rem] font-semibold transition hover:bg-secondary"
              title="Replace the list with demo records"
            >
              <RefreshCw size={14} aria-hidden="true" />
              Reload demo data
            </button>
          </div>
        </header>

        {/* Stat strip */}
        <section aria-label="Summary" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Leads"
            value={stats.leads.length}
            hint={`${rupees(stats.pendingTotal)} waiting`}
            tone="lead"
            icon={TrendingUp}
            active={tab === 'leads'}
            onClick={() => setTab('leads')}
          />
          <StatCard
            label="New clients"
            value={stats.consultClients.length}
            hint="paid ₹199 consultation"
            tone="client"
            icon={HeartHandshake}
            active={tab === 'clients'}
            onClick={() => setTab('clients')}
          />
          <StatCard
            label="Diet plan clients"
            value={stats.planClients.length}
            hint="high priority for plan building"
            tone="priority"
            icon={ClipboardList}
            active={tab === 'plans'}
            onClick={() => setTab('plans')}
          />
          <StatCard
            label="Collected"
            value={rupees(stats.paidTotal)}
            hint="paid so far"
            tone="money"
            icon={CircleDollarSign}
            active={tab === 'all'}
            onClick={() => setTab('all')}
          />
        </section>

        {/* Tabs + search */}
        <section className="mt-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav className="flex flex-wrap gap-1 rounded-full border border-border bg-white p-1" aria-label="Views">
              {TABS.map(({ id, label, icon: Icon }) => {
                const active = tab === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.78rem] font-bold transition ${
                      active ? 'bg-[#163c23] text-white' : 'text-muted-foreground hover:bg-secondary'
                    }`}
                  >
                    <Icon size={14} aria-hidden="true" />
                    {label}
                  </button>
                )
              })}
            </nav>

            <div className="relative w-full sm:w-72">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, phone, plan…"
                aria-label="Search clients"
                className="w-full rounded-full border border-border bg-white py-2.5 pl-9 pr-4 text-[0.84rem] outline-none transition focus:border-[#163c23]"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2.5">
            {visible.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-white px-5 py-10 text-center text-[0.86rem] text-muted-foreground">
                {query ? 'No one matches that search.' : 'Nothing here yet.'}
              </div>
            ) : (
              visible.map((c) => (
                <ClientRow key={c.id} client={c} onOpen={setSelected} />
              ))
            )}
          </div>

          <p className="mt-4 flex flex-wrap items-center gap-1.5 text-[0.72rem] text-muted-foreground">
            <Sparkles size={12} aria-hidden="true" />
            No database yet: records live in this browser (localStorage). Anyone who uses the site on this
            browser appears here automatically.
          </p>
        </section>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-border pt-4 text-[0.72rem] text-muted-foreground">
          <span className="font-semibold">Made by Satyam Sadaye</span>
          <span className="inline-flex items-center gap-1">
            <Users size={12} aria-hidden="true" />
            {clients.length} record{clients.length === 1 ? '' : 's'} in this browser
          </span>
        </footer>
      </div>

      {selected ? (
        <DetailDrawer client={selected} onClose={() => setSelected(null)} onChange={onDrawerChange} />
      ) : null}
    </main>
  )
}
