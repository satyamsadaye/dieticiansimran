import type { ClientRecord } from '@/lib/crm'

/** Aggregate numbers the dashboard draws from the live client store. */

export type DayBucket = { date: string; label: string; leads: number; paid: number }

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Paid value: consultation ₹199, plan ₹2000. Anything paid counts. */
export function revenueOf(clients: ClientRecord[]): number {
  return clients.filter((c) => c.paid).reduce((sum, c) => sum + c.amount, 0)
}

export function pipelineOf(clients: ClientRecord[]) {
  const consultLeads = clients.filter((c) => c.status === 'consult_lead').length
  const consultClients = clients.filter((c) => c.status === 'consult_client').length
  const planLeads = clients.filter((c) => c.status === 'plan_lead').length
  const planClients = clients.filter((c) => c.status === 'plan_priority').length
  const paidCount = clients.filter((c) => c.paid).length
  return {
    consultLeads,
    consultClients,
    planLeads,
    planClients,
    paidCount,
    total: clients.length,
    conversion: clients.length ? Math.round((paidCount / clients.length) * 100) : 0,
  }
}

/** Last `days` days, oldest first, with lead and paid counts. */
export function dailyActivity(clients: ClientRecord[], days = 14): DayBucket[] {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const buckets: DayBucket[] = []
  const index = new Map<string, number>()

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const key = dayKey(d)
    index.set(key, buckets.length)
    buckets.push({
      date: key,
      label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      leads: 0,
      paid: 0,
    })
  }

  for (const c of clients) {
    const key = dayKey(new Date(c.createdAt))
    const at = index.get(key)
    if (at === undefined) continue
    if (c.paid) buckets[at].paid += 1
    else buckets[at].leads += 1
  }
  return buckets
}

/** Paid value by plan name, for the plan mix bars. */
export function planMix(clients: ClientRecord[]): { name: string; count: number; value: number }[] {
  const map = new Map<string, { name: string; count: number; value: number }>()
  for (const c of clients) {
    if (c.source !== 'plan') continue
    const name = c.planName ?? 'Diet plan'
    const row = map.get(name) ?? { name, count: 0, value: 0 }
    row.count += 1
    if (c.paid) row.value += c.amount
    map.set(name, row)
  }
  return [...map.values()].sort((a, b) => b.count - a.count || b.value - a.value)
}

export function recentActivity(clients: ClientRecord[], limit = 6): ClientRecord[] {
  return [...clients]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit)
}
