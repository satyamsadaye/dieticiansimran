import { ArrowDown, ArrowRight, ArrowUpRight, AtSign, Check, Flower2, Landmark, LockKeyhole, Medal, MessagesSquare } from 'lucide-react'
import { InstagramReelsCarousel } from '@/components/reels-carousel'
import { DietPlans } from '@/components/diet-plans'
import { FaqSection, FAQS } from '@/components/faq-section'
import { IntroVideoNote } from '@/components/intro-video-note'
import { MobileBookBar } from '@/components/mobile-book-bar'
import { ConsultCta } from '@/components/consult-cta'
import { ProcessSection } from '@/components/process-section'
import { ProfileSection } from '@/components/profile-section'
import { SiteFooter } from '@/components/site-footer'

const paymentDestination = 'https://pages.razorpay.com/dtsimrankumawat'
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dieticiansimran.vercel.app'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Simran M. Kumawat',
      jobTitle: 'Clinical Dietician',
      description:
        'Clinical Dietician at Zydus Hospitals, Ahmedabad. Personalised nutrition guidance for weight management, diabetes, PCOS and gut health.',
      email: 'mailto:thenutristudio@gmail.com',
      url: siteUrl,
      sameAs: ['https://www.instagram.com/dietician_simran_kumawat/'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ahmedabad',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      worksFor: { '@type': 'Organization', name: 'Zydus Hospitals' },
      knowsLanguage: ['Hindi', 'English', 'Gujarati'],
      award: 'Gold Medallist in Food Science',
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
}

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-background pb-24 text-foreground sm:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="hero-wash section-grain relative overflow-hidden">
      {/* Soft glows as radial gradients, not filter:blur — iOS Safari rasterises a
          blurred layer as an opaque white box over the hero on some devices. */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-16 size-72 rounded-full bg-[radial-gradient(circle,oklch(0.62_0.12_150/0.5)_0%,oklch(0.62_0.12_150/0.26)_42%,transparent_72%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-40 size-80 rounded-full bg-[radial-gradient(circle,oklch(0.8_0.13_84/0.4)_0%,oklch(0.8_0.13_84/0.2)_42%,transparent_72%)]" />
      <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-2 sm:px-8 sm:py-3">
        <a href="https://www.instagram.com/dietician_simran_kumawat/" className="flex items-center gap-3" aria-label="Simran Kumawat on Instagram">
          <span className="flex flex-col gap-0.5">
            <span className="font-serif text-3xl font-semibold leading-none text-foreground/80">Simran Kumawat</span>
            <span className="text-xs font-normal text-muted-foreground">Dietitian &amp; lifestyle coach</span>
          </span>
        </a>
        <a className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:bg-secondary" href="https://www.instagram.com/dietician_simran_kumawat/" target="_blank" rel="noreferrer">
          <AtSign size={16} /> <span className="hidden sm:inline">Follow along</span><ArrowUpRight size={14} />
        </a>
      </header>

      <section id="quick-consultation" className="relative mx-auto flex w-full max-w-6xl scroll-mt-4 flex-col items-center px-5 pb-10 pt-5 text-center sm:px-8 sm:pb-12 sm:pt-4">
        <p className="mb-1 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-secondary px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-secondary-foreground"><span className="size-2 rounded-full bg-primary" /> Your next chapter starts here</p>
        <h1 className="w-full max-w-3xl font-sans text-[2.5rem] font-semibold leading-[1.12] tracking-tight text-balance sm:text-5xl lg:text-6xl min-[900px]:max-w-none min-[900px]:whitespace-nowrap">Thank you for choosing <span className="you-emphasis italic text-primary">you.</span><Flower2 className="you-flower ml-1 inline-block size-5 align-middle text-primary sm:size-6" aria-hidden="true" /></h1>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">Taking the first step toward a healthier lifestyle is something to be proud of. I&apos;m so glad to be part of your journey.</p>

        <div className="mt-3 flex w-full flex-col items-center justify-center gap-4 min-[900px]:mt-4 min-[900px]:flex-row min-[900px]:items-stretch min-[900px]:gap-6">
          <div className="hero-video-card w-[calc(100vw-2.25rem)] max-w-none overflow-hidden rounded-[1.75rem] border border-border bg-card p-0 shadow-[0_28px_72px_-36px_rgba(39,66,48,0.5)] sm:w-full sm:max-w-[16rem] sm:p-2 min-[900px]:max-w-[21rem] lg:max-w-[23rem]">
            <IntroVideoNote />
          </div>

          <div className="glow-frame mt-5 w-full max-w-md rounded-3xl shadow-[0_24px_60px_-40px_rgba(39,66,48,0.45)] sm:max-w-[21.5rem] min-[900px]:mt-0 min-[900px]:max-w-[26rem] lg:max-w-[29rem]">
          <div className="sheen-sweep surface-card rounded-[1.4rem] p-4 text-left sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.65rem] font-semibold uppercase leading-4 tracking-[0.14em] text-muted-foreground">Confused what to choose?</p>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><MessagesSquare size={14} aria-hidden="true" /></span>
          </div>
          <h2 className="mt-1.5 font-sans text-xl font-semibold leading-snug sm:text-2xl">Take a quick consultation</h2>
          <p className="mt-1 text-[0.82rem] leading-relaxed text-muted-foreground">Not sure which plan suits your concern? Let&apos;s talk first — a one-time consultation to point you in the right direction.</p>

          <div className="mt-3.5 rounded-2xl bg-secondary/70 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase leading-4 tracking-[0.14em] text-secondary-foreground">One-time quick consultation</p>
                <p className="mt-1 flex items-baseline gap-2">
                  <span className="font-sans text-[2.1rem] font-bold leading-none tracking-tight text-primary">₹199</span>
                  <span className="rounded-full bg-background px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-primary">one-time</span>
                </p>
              </div>
              <div className="hidden shrink-0 flex-col items-end sm:flex" aria-hidden="true">
                <span className="-rotate-6 font-serif text-lg font-semibold leading-none text-primary">start here</span>
                <svg viewBox="0 0 48 34" className="hero-arrow -mt-0.5 h-8 w-11 text-primary" fill="none">
                  <path d="M43 3C31 4 14 9 8 27" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M7 28L6 18M7 28L17 25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-3.5 rounded-2xl bg-secondary/50 p-3.5">
            <p className="text-[0.65rem] font-semibold uppercase leading-4 tracking-[0.14em] text-secondary-foreground">What you&apos;ll get</p>
            <ul className="mt-2.5 flex flex-col gap-2.5 text-[0.82rem] leading-relaxed text-foreground">
              <li className="flex items-start gap-2"><span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-background text-primary"><Check size={11} aria-hidden="true" /></span><span>Clarity on which plan fits your concern</span></li>
              <li className="flex items-start gap-2"><span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-background text-primary"><Check size={11} aria-hidden="true" /></span><span>Personalised guidance shaped around your routine</span></li>
              <li className="flex items-start gap-2"><span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-background text-primary"><Check size={11} aria-hidden="true" /></span><span>Practical next steps you can start right away</span></li>
            </ul>
          </div>
          <div className="mt-4 flex flex-col items-center gap-2">
            <span className="gold-hallmark inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase leading-none tracking-[0.06em] sm:text-[0.6rem] sm:tracking-[0.09em]">
              <Medal size={10} strokeWidth={2.4} className="shrink-0" aria-hidden="true" />
              Gold Medalist <span aria-hidden="true" className="opacity-50">·</span> Clinical Dietitian
            </span>
            <ConsultCta href={paymentDestination} ariaLabel="Book quick consultation for 199 rupees via Razorpay" className="payment-cta group flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-4 text-base font-semibold leading-none text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              Book Quick Consultation <ArrowRight size={20} className="cta-arrow shrink-0" aria-hidden="true" />
            </ConsultCta>
            <a href="#diet-plans" className="group mt-0.5 inline-flex items-center justify-center gap-1.5 text-[0.75rem] font-semibold text-primary underline-offset-4 hover:underline">
              Want a full diet plan? <span className="underline decoration-primary/40 decoration-dotted underline-offset-4">See plans below</span>
              <ArrowDown size={14} className="cta-arrow-down shrink-0" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[0.7rem] leading-relaxed text-muted-foreground"><LockKeyhole size={11} /> Secure checkout powered by Razorpay</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5" aria-label="Accepted payment methods">
            <span className="inline-flex h-6 items-center rounded border border-border bg-white px-2">
              <img src="/images/payments/upi.svg" alt="UPI" className="h-3 w-auto" />
            </span>
            <span className="inline-flex h-6 items-center rounded border border-border bg-white px-2">
              <img src="/images/payments/visa.svg" alt="Visa" className="h-2.5 w-auto" />
            </span>
            <span className="inline-flex h-6 items-center rounded border border-border bg-white px-2">
              <img src="/images/payments/mastercard.svg" alt="Mastercard" className="h-3.5 w-auto" />
            </span>
            <span className="inline-flex h-6 items-center gap-1 rounded border border-border bg-white px-2 text-[0.55rem] font-semibold text-slate-700">
              <Landmark size={10} className="text-slate-700" />
              Net Banking
            </span>
          </div>
          </div>
          </div>
        </div>
      </section>
      </div>

      {/* Sentinel: the sticky bar appears once this scrolls past the top of the viewport */}
      <div id="hero-end" aria-hidden="true" className="h-px w-full" />


      <DietPlans />


      <div className="w-full text-left">
        <ProfileSection destination={paymentDestination} />
      </div>


      <ProcessSection destination={paymentDestination} />


      <FaqSection />


      <div className="section-reels-bg section-grain w-full">
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-12 pt-12 text-center sm:px-8 sm:pb-16 sm:pt-16">
          <div className="w-full">
            <InstagramReelsCarousel />
          </div>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-foreground/70 sm:text-base">No extremes, no pressure. Just thoughtful guidance, small steps, and a plan that fits your real life.</p>
          <a href="https://www.instagram.com/dietician_simran_kumawat/" target="_blank" rel="noreferrer" className="payment-cta mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-[oklch(0.52_0.1_150)] px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_16px_34px_-18px_rgba(39,66,48,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <AtSign size={16} aria-hidden="true" /> Questions? Say hello on Instagram <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </section>
      </div>


      <SiteFooter destination={paymentDestination} />

      {/* Mobile sticky booking bar */}
      <MobileBookBar destination={paymentDestination} sentinelId="hero-end" />
    </main>
  )
}
