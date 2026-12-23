import { Analytics } from '@vercel/analytics/next'
import { Caveat, DM_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const caveat = Caveat({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-caveat' })

export const metadata: Metadata = {
  title: 'A Fresh Start | Simran Kumawat, Gold Medalist Clinical Dietitian',
  description: 'Thank you for choosing a healthier lifestyle. Take the next step with personal nutrition guidance from Simran Kumawat, Gold Medalist Clinical Dietitian.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: '#f6f8f1',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${dmSans.variable} ${caveat.variable} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
