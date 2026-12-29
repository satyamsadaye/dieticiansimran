import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check, Clock, Heart, LockKeyhole, Sparkles, Star } from 'lucide-react'
import { DIET_PLANS, PLAN_BY_SLUG, PLAN_PRICE } from '@/lib/diet-plans'
import { PlanIntake } from '@/components/plan-intake'

export function generateStaticParams() {
  return DIET_PLANS.map((plan) => ({ slug: plan.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const plan = PLAN_BY_SLUG[slug]
  if (!plan) return { title: 'Plan not found | Simran Kumawat' }
  return {
    title: `${plan.name} | Simran Kumawat`,
    description: plan.description,
    openGraph: {
      title: `${plan.name} — ${plan.category}`,
      description: plan.description,
      images: [plan.image],
    },
  }
}

const STEPS = [
  { n: '01', title: 'Tell me about you', note: 'Two minutes, honest answers.' },
  { n: '02', title: 'Pay ₹2,000', note: 'Secure Razorpay checkout.' },
  { n: '03', title: 'Your plan lands', note: 'Built around your kitchen and routine.' },
]

export default async function PlanPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const plan = PLAN_BY_SLUG[slug]
  if (!plan) notFound()

  const Icon = plan.icon
  const style = {
    '--plan-from': plan.poster.from,
    '--plan-to': plan.poster.to,
    '--plan-accent': plan.poster.accent,
    '--plan-ink': plan.poster.ink,
  } as React.CSSProperties

  return (
    <main style={style} className="plan-page relative min-h-screen w-full overflow-hidden text-[oklch(0.24_0.035_150)]">
      {/* ── Top bar ───────────────────────────────────────────── */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link href="/#diet-plans" className="plan-backlink inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.82rem] font-semibold">
          <ArrowLeft size={15} aria-hidden="true" />
          All plans
        </Link>

        <Link href="/" className="flex flex-col items-end gap-0.5 text-right" aria-label="Simran Kumawat home">
          <span className="font-serif text-2xl font-semibold leading-none">Simran Kumawat</span>
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] opacity-60">
            Dietitian &amp; lifestyle coach
          </span>
        </Link>
      </header>

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="plan-hero-wash relative pb-14 pt-2 sm:pb-20">
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div className="relative z-10">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-white shadow-[0_16px_30px_-20px_rgba(0,0,0,0.9)]"
              style={{ background: 'var(--plan-ink)' }}
            >
              <Icon size={13} strokeWidth={2.4} aria-hidden="true" />
              {plan.label}
              {plan.ribbon ? (
                <>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <Star size={11} fill="currentColor" aria-hidden="true" />
                  {plan.ribbon}
                </>
              ) : null}
            </span>

            <h1 className="mt-5 font-serif text-[3.4rem] font-semibold leading-[0.92] tracking-[-0.02em] sm:text-[4.6rem] lg:text-[5.1rem]">
              {plan.name.replace('The ', '').replace(' Plan', '')}
              <span className="mt-1.5 block font-sans text-[0.72rem] font-bold uppercase tracking-[0.32em] opacity-45">
                {plan.category} · by Dt. Simran Kumawat
              </span>
            </h1>

            <p className="mt-5 max-w-md text-[1.08rem] font-semibold leading-snug" style={{ color: 'var(--plan-ink)' }}>
              {plan.heroLine}
            </p>
            <p className="mt-2.5 max-w-md text-[0.94rem] leading-relaxed opacity-70">{plan.description}</p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-baseline gap-1.5 rounded-2xl px-4 py-2.5" style={{ background: 'rgba(255,255,255,0.72)' }}>
                <span className="font-serif text-[2rem] font-semibold leading-none" style={{ color: 'var(--plan-ink)' }}>
                  ₹{PLAN_PRICE.toLocaleString('en-IN')}
                </span>
                <span className="text-[0.66rem] font-bold uppercase tracking-[0.12em] opacity-50">one-time</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium opacity-70">
                <Clock size={14} aria-hidden="true" />
                Plan shared in 24–48 hours
              </span>
              <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium opacity-70">
                <LockKeyhole size={14} aria-hidden="true" />
                Secure Razorpay checkout
              </span>
            </div>
          </div>

          {/* Poster */}
          <div className="relative z-10">
            <div className="plan-photo h-80 sm:h-96 lg:h-[27rem]">
              <img
                src={plan.image}
                alt={plan.imageAlt}
                width={900}
                height={720}
                className="absolute inset-0 size-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/15" />

              <span className="plan-price-tag">
                <strong>₹{PLAN_PRICE.toLocaleString('en-IN')}</strong>
                <span>only</span>
              </span>

              <span className="plan-sticker">
                <Heart size={10} fill="currentColor" aria-hidden="true" />
                with Dt. Simran
              </span>

              <div className="absolute bottom-4 right-4 z-10 max-w-[9.5rem] text-right text-white">
                <p className="font-serif text-[1.35rem] font-semibold leading-[1.05]">
                  Made for your kitchen
                </p>
                <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white/70">
                  Not a template
                </p>
              </div>
            </div>

            {/* Little orbit detail */}
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 -z-10 size-24 rounded-full opacity-70"
              style={{ background: 'radial-gradient(circle, var(--plan-from), transparent 70%)' }}
            />
          </div>
        </div>

        {/* Steps strip */}
        <div className="relative mx-auto mt-12 w-full max-w-6xl px-5 sm:px-8">
          <div className="grid gap-px overflow-hidden rounded-[1.6rem] sm:grid-cols-3" style={{ background: 'color-mix(in oklab, var(--plan-ink) 14%, transparent)' }}>
            {STEPS.map((step) => (
              <div key={step.n} className="flex items-start gap-3 p-5" style={{ background: 'rgba(255,255,255,0.86)' }}>
                <span className="font-serif text-[1.7rem] font-semibold leading-none opacity-25">{step.n}</span>
                <div>
                  <p className="text-[0.85rem] font-bold">{step.title}</p>
                  <p className="mt-0.5 text-[0.76rem] leading-relaxed opacity-60">{step.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Body: sidebar + form ─────────────────────────────── */}
      <section className="relative z-10 px-5 pb-20 sm:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
          {/* Sidebar */}
          <aside className="h-fit lg:sticky lg:top-6">
            <div className="plan-include-card rounded-[1.7rem] p-6 sm:p-7">
              <p className="inline-flex items-center gap-2 text-[0.64rem] font-extrabold uppercase tracking-[0.2em]" style={{ color: 'var(--plan-ink)' }}>
                <Sparkles size={12} aria-hidden="true" />
                What&apos;s inside
              </p>
              <h2 className="mt-2 font-serif text-[1.85rem] font-semibold leading-[1.08]">
                Everything your plan includes
              </h2>

              <ul className="mt-5">
                {plan.includes.map((item) => (
                  <li key={item} className="plan-include-item flex items-start gap-3 py-3 first:pt-1">
                    <span
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-white"
                      style={{ background: 'var(--plan-ink)' }}
                    >
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-[0.88rem] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div
                className="mt-6 rounded-[1.3rem] p-4 text-white"
                style={{ background: 'linear-gradient(140deg, var(--plan-from), var(--plan-to))' }}
              >
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] opacity-75">Condition-specific</p>
                <p className="mt-1 font-serif text-[1.5rem] font-semibold leading-none">{plan.category}</p>
                <p className="mt-2 text-[0.76rem] leading-relaxed opacity-80">
                  The questions on the right change with this plan. {plan.label} deserves its own
                  conversation.
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-[1.4rem] border border-dashed p-4 text-[0.78rem] leading-relaxed" style={{ borderColor: 'color-mix(in oklab, var(--plan-ink) 25%, transparent)' }}>
              <span className="mt-0.5 size-1.5 shrink-0 rounded-full" style={{ background: 'var(--plan-ink)' }} aria-hidden="true" />
              <p className="opacity-70">
                Answers stay private. They are used only to build your plan, and you will hear from me within a
                day of your payment.
              </p>
            </div>
          </aside>

          {/* Form */}
          <div>
            <PlanIntake slug={plan.slug} />
          </div>
        </div>
      </section>

      {/* ── Bottom ribbon ────────────────────────────────────── */}
      <section className="relative z-10 px-5 pb-16 sm:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <div
            className="flex flex-wrap items-center justify-between gap-5 rounded-[1.7rem] px-6 py-6 sm:px-8"
            style={{ background: 'linear-gradient(140deg, var(--plan-from), var(--plan-to))' }}
          >
            <div className="text-white">
              <p className="font-serif text-[1.9rem] font-semibold leading-tight">Still deciding?</p>
              <p className="mt-1 max-w-md text-[0.85rem] leading-relaxed text-white/80">
                A quick consultation can point you to the plan that actually fits. Or browse the other plans.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/#diet-plans"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.82rem] font-bold text-[oklch(0.24_0.03_150)] transition hover:bg-white/90"
              >
                See all plans
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <a
                href="https://www.instagram.com/dietician_simran_kumawat/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-[0.82rem] font-bold text-white transition hover:bg-white/10"
              >
                Ask on Instagram
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 pb-10 text-center text-xs opacity-55">
        Made with care by Simran Kumawat
        <span aria-hidden="true"> · </span>
        Your wellbeing, your pace
      </footer>
    </main>
  )
}
