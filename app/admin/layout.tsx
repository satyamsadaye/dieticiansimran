import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'

// The dashboard is an internal tool: an editorial serif for headings and a tight
// sans for numbers and tables. Kept local to /admin so the public site's
// handwriting accents stay untouched.
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-admin-display',
  axes: ['SOFT', 'WONK', 'opsz'],
  display: 'swap',
})
const inter = Inter({ subsets: ['latin'], variable: '--font-admin-sans', display: 'swap' })

export const metadata: Metadata = {
  title: 'Clients | Dt. Simran Kumawat',
  description: 'Client dashboard for Dt. Simran Kumawat: leads, clients, payments and plan progress.',
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${fraunces.variable} ${inter.variable} admin-scope`}>{children}</div>
}
