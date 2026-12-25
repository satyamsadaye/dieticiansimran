'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Baby,
  Droplets,
  Flower2,
  Heart,
  HeartPulse,
  Leaf,
  Scale,
  ShieldCheck,
  Sparkles,
  TicketPercent,
  type LucideIcon,
} from 'lucide-react'
import { CouponCode } from '@/components/coupon-code'

type DietPlan = {
  name: string
  category: string
  label: string
  description: string
  icon: LucideIcon
  poster: { from: string; to: string; accent: string }
  image: string
  imageAlt: string
}

const DIET_PLANS: DietPlan[] = [
  {
    name: 'The Weight-Off Plan',
    category: 'Weight Loss',
    label: 'Weight Loss',
    description:
      'Lose weight the sustainable way. A personalised plan that fits your routine — no starving, no crash diets.',
    icon: Scale,
    poster: { from: '#c98c7e', to: '#a8695b', accent: '#f0c9b8' },
    image: '/images/diet-plans/weight-loss.jpg',
    imageAlt: 'A colourful bowl of grains, roasted vegetables and fresh salad for sustainable weight loss',
  },
  {
    name: 'The Sugar-Balance Plan',
    category: 'Diabetes Care',
    label: 'Diabetes Care',
    description:
      'Take charge of your blood sugar with balanced meals, smart swaps and eating habits that fit real life.',
    icon: Droplets,
    poster: { from: '#7fa487', to: '#5c8068', accent: '#cfe0cf' },
    image: '/images/diet-plans/diabetes-care.jpg',
    imageAlt: 'A traditional Indian thali with chapati, dal, curd and seasonal vegetables portioned for balanced blood sugar',
  },
  {
    name: 'The PCOS Harmony Plan',
    category: 'PCOS & Hormonal Health',
    label: 'PCOS Care',
    description:
      'Support your hormones, energy and cycles with food-first nutrition made for everyday Indian kitchens.',
    icon: Flower2,
    poster: { from: '#bb8fa9', to: '#966b87', accent: '#ecd5e3' },
    image: '/images/diet-plans/pcos-care.jpg',
    imageAlt: 'A chickpea and roasted pumpkin salad with seeds and leafy greens for PCOS and hormonal health',
  },
  {
    name: 'The PressurePro Plan',
    category: 'Hypertension',
    label: 'Hypertension',
    description:
      'Say goodbye to high blood pressure with a heart-friendly diet, less salt and steady lifestyle changes.',
    icon: HeartPulse,
    poster: { from: '#c98374', to: '#a45e52', accent: '#f2cfc2' },
    image: '/images/diet-plans/hypertension.jpg',
    imageAlt: 'A vibrant beetroot salad with leafy greens and lemon for a heart-healthy, low-salt diet',
  },
  {
    name: 'The Liver-It-Up Plan',
    category: 'Liver Care',
    label: 'Liver Care',
    description:
      'Care for your liver with a balanced diet, hydration and daily habits that help you feel lighter and brighter.',
    icon: ShieldCheck,
    poster: { from: '#a3ad72', to: '#7d8a52', accent: '#dfe3bb' },
    image: '/images/diet-plans/liver-care.jpg',
    imageAlt: 'Fresh organic beetroots and carrots at a market, liver-friendly foods rich in antioxidants',
  },
  {
    name: 'The Beauty Glow Plan',
    category: 'Skin & Hair Health',
    label: 'Skin & Hair Health',
    description:
      'Healthy skin and hair begin on your plate. Nourishing meals that help you glow from the inside out.',
    icon: Sparkles,
    poster: { from: '#d5a874', to: '#b38551', accent: '#f3dcb9' },
    image: '/images/diet-plans/skin-hair.jpg',
    imageAlt: 'Oranges and ripe avocado, vitamin C and healthy fats for glowing skin and strong hair',
  },
  {
    name: 'The Maternity Nutrition Plan',
    category: 'Maternity Care',
    label: 'Maternity Care',
    description:
      'For a healthy motherhood journey. Eat well through every stage of pregnancy — for you and your baby.',
    icon: Baby,
    poster: { from: '#cd948c', to: '#aa7069', accent: '#f0d4cd' },
    image: '/images/diet-plans/maternity-care.jpg',
    imageAlt: 'An expectant mother preparing a fresh salad in a bright kitchen for maternity nutrition',
  },
  {
    name: 'The Gut-Reset Plan',
    category: 'Gut & Digestive Health',
    label: 'Gut Health',
    description:
      'Calm bloating, support digestion and feel lighter with gut-friendly meals made for Indian kitchens.',
    icon: Leaf,
    poster: { from: '#7fa9a0', to: '#5c8a81', accent: '#cfe5df' },
    image: '/images/diet-plans/gut-health.jpg',
    imageAlt: 'A bowl of yogurt with blueberries, chia seeds and walnuts for gut-friendly probiotics and fibre',
  },
]

const CARD_GAP = 16

export function DietPlans({ destination }: { destination: string }) {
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
      className="diet-plans-bg relative w-full scroll-mt-4 overflow-hidden border-y border-border/60 py-14 text-center sm:py-20"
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
            that fits your goal — and get <span className="font-semibold text-foreground">20% off</span>{' '}
            with code <span className="font-semibold text-foreground">Diet20</span> at checkout.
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
                    className="group/plan flex w-[16.5rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-[oklch(0.955_0.02_92)] shadow-[0_22px_50px_-34px_rgba(39,66,48,0.55)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(39,66,48,0.5)] sm:w-[16.8rem]"
                  >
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

                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[0.56rem] font-bold uppercase tracking-[0.08em] text-primary-foreground shadow-[0_8px_18px_-10px_rgba(0,0,0,0.7)]">
                          <TicketPercent size={10} aria-hidden="true" /> 20% off · Diet20
                        </span>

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
                        <a
                          href={destination}
                          aria-label={`Get ${plan.name} — apply Diet20 at checkout for 20% off`}
                          className="group/planlink inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-white px-4 py-2 text-[0.74rem] font-semibold leading-none text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          Get this plan
                          <ArrowUpRight
                            size={14}
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover/planlink:-translate-y-0.5 group-hover/planlink:translate-x-0.5"
                          />
                        </a>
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
