'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Heart, Star } from 'lucide-react'
import { CouponCode } from '@/components/coupon-code'
import { DIET_PLANS } from '@/lib/diet-plans'

const CARD_GAP = 16

export function DietPlans() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const refreshArrows = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const maxScroll = track.scrollWidth - track.clientWidth
    setCanScrollPrev(track.scrollLeft > 8)
    setCanScrollNext(track.scrollLeft < maxScroll - 8)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    refreshArrows()
    track.addEventListener('scroll', refreshArrows, { passive: true })
    window.addEventListener('resize', refreshArrows)
    return () => {
      track.removeEventListener('scroll', refreshArrows)
      window.removeEventListener('resize', refreshArrows)
    }
  }, [refreshArrows])

  const scrollPlans = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>('[data-plan-card]')
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || CARD_GAP
    const step = card ? card.offsetWidth + gap : Math.round(track.clientWidth * 0.8)
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const arrowButtonClasses =
    'size-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-white text-primary shadow-[0_14px_30px_-20px_rgba(39,66,48,0.7)] transition hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-primary/20 disabled:hover:bg-white disabled:hover:text-primary'

  return (
    <section
      id="diet-plans"
      aria-labelledby="diet-plans-title"
      className="diet-plans-bg section-grain relative w-full scroll-mt-4 overflow-hidden py-14 text-center sm:py-20"
    >
      <div className="mx-auto w-full max-w-[92rem] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary shadow-[0_8px_20px_-16px_rgba(39,66,48,0.6)] backdrop-blur">
            <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" /> Full diet plan packages
          </p>
          <h2
            id="diet-plans-title"
            className="mt-3 font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Diet Plans by <span className="font-serif italic text-primary">Dt. Simran Kumawat</span>
          </h2>
          <div className="mt-3 flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="size-1 rounded-full bg-primary/35" />
            <span className="size-1 rounded-full bg-primary/55" />
            <span className="h-[3px] w-16 rounded-full bg-primary/55" />
          </div>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Condition-specific nutrition packages, personalised to your body and routine. Pick the plan
            that fits your goal.
          </p>
        </div>

        <div className="relative mt-9">
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => scrollPlans(-1)}
              disabled={!canScrollPrev}
              aria-label="Scroll diet plans left"
              aria-controls="diet-plans-track"
              className={`hidden ${arrowButtonClasses} sm:inline-flex`}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>

            <div
              id="diet-plans-track"
              ref={trackRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Diet plans"
              tabIndex={0}
              className="no-scrollbar flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden scroll-smooth py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {DIET_PLANS.map((plan) => {
                const Icon = plan.icon
                return (
                  <article
                    key={plan.name}
                    data-plan-card
                    aria-label={`${plan.name} — ${plan.category}`}
                    className="group/plan plan-card flex w-[16.5rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-[oklch(0.985_0.012_92)] transition duration-300 hover:-translate-y-1.5 sm:w-[16.8rem]"
                  >
                    {plan.ribbon ? (
                      <span className="plan-ribbon">
                        <Star size={10} aria-hidden="true" />
                        {plan.ribbon}
                      </span>
                    ) : null}
                    <div className="p-2 pb-0">
                      <div
                        className="relative h-56 overflow-hidden rounded-[1.35rem] sm:h-60"
                        style={{
                          backgroundImage: `linear-gradient(145deg, ${plan.poster.from}, ${plan.poster.to})`,
                        }}
                      >
                        <img
                          src={plan.image}
                          alt={plan.imageAlt}
                          width={900}
                          height={720}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 size-full object-cover transition duration-500 ease-out group-hover/plan:scale-[1.06]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#24130b]/75 via-[#24130b]/10 to-black/20"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#24130b]/60 to-transparent"
                        />

                        <div className="absolute bottom-3 left-3 flex size-[1.75rem] -rotate-3 items-center justify-center rounded-[0.5rem] border border-white/60 bg-[#fdf6ea] shadow-[0_8px_16px_-10px_rgba(44,24,16,0.55)] transition duration-300 group-hover/plan:-rotate-1 group-hover/plan:scale-[1.06]">
                          <Icon size={13} strokeWidth={2} className="text-primary" aria-hidden="true" />
                        </div>

                        <div className="absolute right-3 top-11 flex flex-col items-end gap-1.5 sm:right-4">
                          <span className="-rotate-1 rounded-md bg-[#fdf6ea] px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-[#6a4535] shadow-[0_8px_16px_-10px_rgba(0,0,0,0.6)]">
                            {plan.label}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-serif text-base font-semibold leading-none text-[#fdf6ea] drop-shadow-[0_1px_5px_rgba(0,0,0,0.6)]">
                            <span className="h-px w-4 bg-current opacity-70" aria-hidden="true" />
                            with
                            <span className="h-px w-4 bg-current opacity-70" aria-hidden="true" />
                          </span>
                          <span className="rotate-1 rounded-md bg-[#fdf6ea] px-2.5 py-1 text-[0.56rem] font-bold uppercase tracking-[0.08em] text-[#6a4535] shadow-[0_8px_16px_-10px_rgba(0,0,0,0.6)]">
                            Dt Simran Kumawat
                          </span>
                          <span className="mt-0.5 inline-flex items-center gap-1 text-[#fdf6ea]/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)]" aria-hidden="true">
                            <span className="h-px w-5 bg-current opacity-50" />
                            <Heart size={9} fill="currentColor" />
                            <span className="h-px w-5 bg-current opacity-50" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col items-center px-5 pb-5 pt-4">
                      <p className="text-[0.84rem] leading-relaxed text-foreground/85">{plan.description}</p>
                      <h3 className="mt-3.5 font-sans text-[1.12rem] font-bold leading-snug text-primary">
                        {plan.name}
                      </h3>
                      <p className="mt-1 text-[0.72rem] font-medium text-muted-foreground">{plan.category}</p>
                      <div className="mt-auto pt-4">
                        <Link
                          href={`/plans/${plan.slug}`}
                          aria-label={`Get ${plan.name} — see details and start intake`}
                          className="group/planlink inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-white px-4 py-2 text-[0.74rem] font-semibold leading-none text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          Get this plan
                          <ArrowUpRight
                            size={14}
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover/planlink:-translate-y-0.5 group-hover/planlink:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollPlans(1)}
              disabled={!canScrollNext}
              aria-label="Scroll diet plans right"
              aria-controls="diet-plans-track"
              className={`hidden ${arrowButtonClasses} sm:inline-flex`}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2 flex items-center justify-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => scrollPlans(-1)}
              disabled={!canScrollPrev}
              aria-label="Scroll diet plans left"
              aria-controls="diet-plans-track"
              className="inline-flex size-10 items-center justify-center rounded-full border border-primary/20 bg-white text-primary shadow-[0_12px_26px_-18px_rgba(39,66,48,0.7)] transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <span className="text-[0.68rem] font-medium text-muted-foreground">Swipe to see more plans</span>
            <button
              type="button"
              onClick={() => scrollPlans(1)}
              disabled={!canScrollNext}
              aria-label="Scroll diet plans right"
              aria-controls="diet-plans-track"
              className="inline-flex size-10 items-center justify-center rounded-full border border-primary/20 bg-white text-primary shadow-[0_12px_26px_-18px_rgba(39,66,48,0.7)] transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mx-auto mt-7 w-full max-w-md text-center">
          <p className="font-serif text-2xl font-semibold leading-none text-primary">
            A little treat for your checkout
          </p>
          <div className="mt-1 text-left">
            <CouponCode
              code="Diet20"
              description="Get 20% off on all diet plans at checkout with coupon"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
