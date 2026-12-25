import { Plus } from 'lucide-react'

export const FAQS = [
  {
    question: 'What is the ₹199 quick consultation?',
    answer:
      "If you're unsure which diet plan suits your concern, start here. It's a one-time quick consultation for ₹199 where we talk through your goal, medical history and daily routine, and I'll guide you toward the right plan.",
  },
  {
    question: 'Can I buy a full diet plan package directly?',
    answer:
      'Yes. Choose the plan that matches your concern — weight loss, diabetes, PCOS, hypertension, liver care and more — and tap "Get this plan". Apply coupon code Diet20 at checkout to get 20% off on all diet plans.',
  },
  {
    question: 'How do I book a consultation?',
    answer:
      "Tap any \"Book Quick Consultation\" button on this page and complete the secure one-time payment through Razorpay. You'll then receive confirmation and the next steps to schedule your consultation.",
  },
  {
    question: 'What happens after I pay?',
    answer:
      "After payment you'll receive a confirmation. I'll connect on the contact details you provide to schedule your consultation and share what to keep ready.",
  },
  {
    question: 'Do I need lab reports or medical history?',
    answer:
      "If you have recent blood reports, prescriptions or a doctor's diagnosis, keep them handy—they help shape a more precise plan. If not, I can start with your medical history and daily routine.",
  },
  {
    question: 'Are consultations online or in person?',
    answer:
      'Consultations are based in Ahmedabad, Gujarat. Reach out on Instagram or email to confirm the format—online or in person—that suits your situation best.',
  },
  {
    question: 'Which concerns do you help with?',
    answer:
      'Weight management, diabetes and blood sugar care, PCOS and hormonal health, gut and digestive wellness, and everyday nutrition and lifestyle guidance.',
  },
  {
    question: 'How long before I see results?',
    answer:
      'It depends on your concern, consistency and lifestyle. The focus stays on small, sustainable changes that add up over weeks and months—not crash diets.',
  },
  {
    question: 'Can I reschedule my consultation?',
    answer:
      "Yes. Message on Instagram or email before your scheduled time and I'll find another slot that works for you.",
  },
  {
    question: 'What is your refund policy?',
    answer:
      'For refund requests, reach out on Instagram or email before your consultation and each request is reviewed individually.',
  },
]

export function FaqSection() {
  const half = Math.ceil(FAQS.length / 2)
  const columns = [FAQS.slice(0, half), FAQS.slice(half)]

  return (
    <section id="faq" className="section-faq-bg section-grain relative w-full overflow-hidden border-y border-border/60 py-10 sm:py-14" aria-labelledby="faq-title">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary/[0.07] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary">
            <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" /> Good to know
          </p>
          <h2 id="faq-title" className="mt-2 font-sans text-2xl font-bold tracking-tight sm:text-3xl">
            Questions, <span className="font-serif italic text-primary">answered.</span>
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-[0.82rem] leading-relaxed text-muted-foreground sm:text-sm">
            Everything you might want to know before booking your consultation.
          </p>
        </div>

        <div className="mt-5 grid items-start gap-2.5 md:grid-cols-2">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-2.5">
              {column.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-border/80 bg-background/60 px-4 py-2.5 transition open:bg-background open:shadow-[0_12px_28px_-24px_rgba(39,66,48,0.5)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-left text-[0.84rem] font-semibold leading-snug text-foreground [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition duration-200 group-open:rotate-45 group-open:bg-primary group-open:text-primary-foreground">
                      <Plus size={13} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="mt-2 pr-1 text-[0.8rem] leading-relaxed text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
