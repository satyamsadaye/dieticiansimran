import { Plus } from 'lucide-react'

export const FAQS = [
  {
    question: 'How do I book a consultation?',
    answer:
      "Tap any \"Book Consultation\" button on this page and complete the secure payment through Razorpay. You'll then receive confirmation and the next steps to schedule your consultation.",
  },
  {
    question: 'What happens after I pay?',
    answer:
      "After payment you'll receive a confirmation. I'll connect on the contact details you provide to schedule your first consultation and share what to keep ready.",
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
  return (
    <section id="faq" className="w-full border-y border-border/60 bg-card py-14 sm:py-20" aria-labelledby="faq-title">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary/[0.07] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary">
            <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" /> Good to know
          </p>
          <h2 id="faq-title" className="mt-3 font-sans text-3xl font-bold tracking-tight sm:text-4xl">
            Questions, <span className="font-serif italic text-primary">answered.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Everything you might want to know before booking your consultation.
          </p>
        </div>

        <div className="mt-9 flex flex-col gap-3">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-border/80 bg-background/60 px-5 py-4 transition open:bg-background open:shadow-[0_18px_40px_-32px_rgba(39,66,48,0.5)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[0.92rem] font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition duration-200 group-open:rotate-45 group-open:bg-primary group-open:text-primary-foreground">
                  <Plus size={15} aria-hidden="true" />
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
