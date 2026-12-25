import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Thank you | Simran Kumawat',
  description: 'Thank you for taking the first step toward a healthier lifestyle with Simran Kumawat.',
}

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex flex-col gap-0.5" aria-label="Simran Kumawat home">
          <span className="font-serif text-3xl font-semibold leading-none text-foreground">Simran Kumawat</span>
          <span className="text-xs text-muted-foreground">Dietitian &amp; lifestyle coach</span>
        </Link>
        <a
          href="https://www.instagram.com/dietician_simran_kumawat/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span className="hidden sm:inline">Follow along</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>

      <section aria-labelledby="thank-you-title" className="flex flex-1 flex-col items-center justify-center px-5 py-16 text-center">
        <div className="flex max-w-xl flex-col items-center">
          <div className="mb-6 flex size-16 items-center justify-center rounded-full border border-border bg-secondary text-primary shadow-[0_12px_32px_-20px_var(--primary)]" aria-hidden="true">
            <Check size={30} strokeWidth={2.25} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary-foreground">Thank you for reaching out</p>
          <h1 id="thank-you-title" className="mt-3 font-sans text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            You&apos;re one step closer.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Thank you for choosing to invest in your wellbeing. I&apos;ll connect with you on the details you shared to confirm your consultation slot and the next steps.
          </p>

          <div className="mt-8 w-full max-w-md rounded-3xl border border-border bg-card p-5 sm:p-6">
            <p className="font-serif text-2xl text-primary">Your wellbeing, your pace.</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Keep things simple, stay curious, and take one small step at a time.
            </p>
          </div>

          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Back to Simran&apos;s page
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p className="mt-5 text-sm text-muted-foreground">
            Have a question?{' '}
            <a
              href="https://www.instagram.com/dietician_simran_kumawat/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Message me on Instagram
            </a>
          </p>
        </div>
      </section>

      <footer className="border-t border-border/70 px-5 py-5 text-center text-xs text-muted-foreground">
        Made with care by Simran Kumawat <span aria-hidden="true">·</span> Your wellbeing, your pace
      </footer>
    </main>
  )
}
