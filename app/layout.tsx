import { Analytics } from '@vercel/analytics/next'
import { Caveat, DM_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const caveat = Caveat({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-caveat' })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dieticiansimran.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Simran Kumawat | Clinical Dietician & Nutritionist in Ahmedabad',
  description: 'Clinical Dietician at Zydus Hospitals, Ahmedabad. Personalised nutrition guidance for weight management, diabetes, PCOS and gut health. Book your consultation online.',
  keywords: [
    'clinical dietitian Ahmedabad',
    'nutritionist Ahmedabad',
    'dietician Zydus Hospitals',
    'PCOS diet plan',
    'diabetes nutrition',
    'weight management',
    'Simran Kumawat',
  ],
  authors: [{ name: 'Simran Kumawat', url: 'https://www.instagram.com/dietician_simran_kumawat/' }],
  creator: 'Simran Kumawat',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: 'Simran Kumawat',
    title: 'Simran Kumawat | Clinical Dietician & Nutritionist in Ahmedabad',
    description: 'Clinical Dietician at Zydus Hospitals, Ahmedabad. Personalised nutrition guidance for weight management, diabetes, PCOS and gut health.',
    locale: 'en_IN',
    images: [
      {
        url: '/images/simran-about.jpeg',
        width: 540,
        height: 895,
        alt: 'Simran Kumawat, Clinical Dietician',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Simran Kumawat | Clinical Dietician & Nutritionist in Ahmedabad',
    description: 'Clinical Dietician at Zydus Hospitals, Ahmedabad. Personalised nutrition guidance for weight management, diabetes, PCOS and gut health.',
    images: ['/images/simran-about.jpeg'],
  },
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
  colorScheme: 'light',
  themeColor: '#f7f9d8',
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
