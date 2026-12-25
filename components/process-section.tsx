import { ArrowUpRight, CalendarCheck, Check, ClipboardList, MessageCircle, Sparkles } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: CalendarCheck,
    title: 'Book your consultation',
    description: 'Choose a convenient slot and complete your booking through a secure Razorpay checkout.',
  },
  {
    number: '02',
    icon: ClipboardList,
    title: 'Share your story',
    description: 'I look at your medical history, reports, current food habits and daily routine—not just a number on a scale.',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Get your plan & follow up',
    description: 'You receive a personalised meal and lifestyle plan, with regular check-ins to track progress and adjust as needed.',
  },
]

const inclusions = [
  'Personalised meal plan shaped around your routine',
  'Medical history and lab report review',
  'Condition-specific guidance for weight, diabetes, PCOS and gut health',
  'Practical food choices for everyday Indian meals',
  'Follow-up support to track progress and make adjustments',
  'Guidance in Hindi, English or Gujarati',
]

export function ProcessSection({ destination }: { destination: string }) {
  return (
    <section id="how-it-works" className="section-process-bg section-grain relative w-full overflow-hidden py-14 sm:py-20" aria-labelledby="process-title">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.06] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary">
            <Sparkles size={12} aria-hidden="true" /> How it works
          </p>
          <h2 id="process-title" className="mt-3 font-sans text-3xl font-bold tracking-tight sm:text-4xl">
            A clear path to <span className="font-serif italic text-primary">feeling your best.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            No fad diets, no guesswork. Just a structured, clinical approach that fits into your real life.
          </p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-10">
          <ol className="flex flex-col gap-4">
            {steps.map(({ number, icon: Icon, title, description }) => (
              <li
                key={number}
                className="flex gap-4 rounded-3xl border border-border/80 bg-card p-5 shadow-[0_20px_46px_-36px_rgba(39,66,48,0.55)]"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary/80">Step {number}</p>
                  <h3 className="mt-1 font-sans text-lg font-semibold leading-snug">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="surface-card flex flex-col rounded-3xl border border-border/80 p-6 shadow-[0_24px_60px_-40px_rgba(39,66,48,0.55)]">
            <h3 className="font-sans text-xl font-bold tracking-tight">What&apos;s included</h3>
            <p className="mt-1 text-sm text-muted-foreground">Everything you need to start with clarity.</p>
            <ul className="mt-5 flex flex-col gap-3">
              {inclusions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check size={12} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={destination}
              className="payment-cta mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold leading-none text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Book Consultation <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="mt-2 text-center text-[0.68rem] text-muted-foreground">Secure checkout powered by Razorpay</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
