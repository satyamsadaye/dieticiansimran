import Image from 'next/image'
import { Apple, ArrowUpRight, AtSign, Check, CreditCard, Flower2, Landmark, LockKeyhole, Medal, Play, Smartphone } from 'lucide-react'
import { InstagramReelsCarousel } from '@/components/reels-carousel'
import { CouponCode } from '@/components/coupon-code'

const paymentDestination = 'https://pages.razorpay.com/dtsimrankumawat'

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-2 sm:px-8 sm:py-3">
        <a href="https://www.instagram.com/dietician_simran_kumawat/" className="flex items-center gap-3" aria-label="Simran Kumawat on Instagram">
          <span className="flex flex-col gap-0.5">
            <span className="font-serif text-3xl font-semibold leading-none text-foreground">Simran Kumawat</span>
            <span className="text-xs font-normal text-muted-foreground">Dietitian &amp; lifestyle coach</span>
          </span>
        </a>
        <a className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:bg-secondary" href="https://www.instagram.com/dietician_simran_kumawat/" target="_blank" rel="noreferrer">
          <AtSign size={16} /> <span className="hidden sm:inline">Follow along</span><ArrowUpRight size={14} />
        </a>
      </header>

      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-8 pt-5 text-center sm:px-8 sm:pb-10 sm:pt-2">
        <p className="mb-1 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-secondary px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-secondary-foreground"><span className="size-2 rounded-full bg-primary" /> Your next chapter starts here</p>
        <h1 className="w-full max-w-3xl font-sans text-4xl font-semibold leading-[1.12] tracking-tight text-balance sm:text-5xl lg:text-6xl min-[900px]:max-w-none min-[900px]:whitespace-nowrap">Thank you for choosing <span className="you-emphasis italic text-primary">you.</span><Flower2 className="you-flower ml-1 inline-block size-5 align-middle text-primary sm:size-6" aria-hidden="true" /></h1>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">Taking the first step toward a healthier lifestyle is something to be proud of. I&apos;m so glad to be part of your journey.</p>

        <div className="mt-3 flex w-full flex-col items-center justify-center gap-4 min-[900px]:mt-4 min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-5">
          <div className="w-[calc(100vw-2.25rem)] max-w-none overflow-hidden rounded-[1.75rem] border border-border bg-card p-0 shadow-[0_28px_72px_-36px_rgba(39,66,48,0.5)] sm:w-full sm:max-w-[16rem] sm:p-2 min-[900px]:max-w-[17.5rem] lg:max-w-[19.5rem]">
          <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] bg-secondary">
            <Image src="/images/simran-welcome-frame.png" alt="Simran at her desk, smiling as she writes in a notebook" fill priority className="object-cover object-center" sizes="(max-width: 640px) 100vw, 384px" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-foreground/10" />
            <div className="absolute inset-x-0 bottom-0 p-3 text-left text-white">
              <div><p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">A little note from me</p><p className="mt-1 whitespace-nowrap font-sans text-sm font-semibold">Let&apos;s make this yours.</p></div>
            </div>
            <span className="absolute right-3 top-3 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/20 text-white backdrop-blur" aria-hidden="true">
                <Play size={19} fill="currentColor" className="ml-0.5" />
              </span>
            </div>
          </div>

          <div className="mt-5 w-full max-w-md rounded-3xl border border-border bg-card p-4 text-left sm:p-5 min-[900px]:mt-0 min-[900px]:max-w-[21.5rem] lg:max-w-[24rem]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.65rem] font-semibold uppercase leading-4 tracking-[0.14em] text-muted-foreground">One small step</p>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Apple size={14} aria-hidden="true" /></span>
          </div>
          <h2 className="mt-1.5 whitespace-nowrap font-sans text-lg font-semibold leading-snug sm:text-xl">Complete your payment</h2>
          <div className="mt-3.5 rounded-2xl bg-secondary/70 p-3.5">
            <p className="text-[0.65rem] font-semibold uppercase leading-4 tracking-[0.14em] text-secondary-foreground">What you&apos;ll get</p>
            <ul className="mt-2.5 flex flex-col gap-2.5 text-[0.8rem] leading-relaxed text-foreground">
              <li className="flex items-start gap-2"><span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-background text-primary"><Check size={11} aria-hidden="true" /></span><span>Nutrition guidance shaped around your routine</span></li>
              <li className="flex items-start gap-2"><span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-background text-primary"><Check size={11} aria-hidden="true" /></span><span>Practical food choices for everyday life</span></li>
              <li className="flex items-start gap-2"><span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-background text-primary"><Check size={11} aria-hidden="true" /></span><span>Small, sustainable lifestyle steps</span></li>
            </ul>
          </div>
          <div className="mt-4 flex flex-col items-center gap-2">
            <span className="gold-hallmark inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.5rem] font-bold uppercase leading-none tracking-[0.06em] sm:text-[0.55rem] sm:tracking-[0.09em]">
              <Medal size={10} strokeWidth={2.4} className="shrink-0" aria-hidden="true" />
              Gold Medalist <span aria-hidden="true" className="opacity-50">·</span> Clinical Dietitian
            </span>
            <a href={paymentDestination} aria-label="Book consultation via Razorpay" className="payment-cta flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-4 text-base font-semibold leading-none text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Book Consultation <ArrowUpRight size={20} /></a>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.7rem] leading-relaxed text-muted-foreground"><LockKeyhole size={11} /> Secure checkout powered by Razorpay</p>
          <div className="mt-4">
            <p className="text-[0.65rem] font-semibold uppercase leading-4 tracking-[0.14em] text-muted-foreground">Choose how to pay</p>
            <div className="mt-2 flex flex-wrap gap-2" aria-label="Accepted payment methods">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-[0.7rem] font-medium leading-none"><Smartphone size={13} /> UPI</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-[0.7rem] font-medium leading-none"><CreditCard size={13} /> Cards</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-[0.7rem] font-medium leading-none"><Landmark size={13} /> Net banking</span>
            </div>
          </div>
          <CouponCode code="Diet20" />
          </div>
        </div>

        <div className="mt-16 flex w-full max-w-4xl items-center gap-4" aria-hidden="true">
          <span className="h-px flex-1 bg-border" />
          <Apple size={17} className="text-primary" />
          <span className="h-px flex-1 bg-border" />
        </div>
        <div className="mt-6 w-full">
          <InstagramReelsCarousel />
        </div>
        <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">No extremes, no pressure. Just thoughtful guidance, small steps, and a plan that fits your real life.</p>
        <a href="https://www.instagram.com/dietician_simran_kumawat/" target="_blank" rel="noreferrer" className="mt-5 text-sm font-semibold text-primary underline-offset-4 hover:underline">Questions? Say hello on Instagram</a>
      </section>
      <footer className="border-t border-border/70 px-5 py-5 text-center text-xs text-muted-foreground">Made with care by Simran Kumawat <span aria-hidden="true">·</span> Your wellbeing, your pace</footer>
    </main>
  )
}
