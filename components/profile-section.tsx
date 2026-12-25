import { BadgeCheck, Mail, MapPin, Phone, Stethoscope, Users } from 'lucide-react'
import { BookingCalendar } from '@/components/booking-calendar'
import { CredentialStrip } from '@/components/credential-strip'
import { PhoneReveal } from '@/components/phone-reveal'
import { VisitReasonsChart } from '@/components/visit-reasons-chart'

type ProfileSectionProps = {
  destination: string
}

export function ProfileSection({ destination }: ProfileSectionProps) {
  return (
    <section id="about" className="section-about-bg section-grain relative w-full overflow-hidden border-b border-border/60 py-12 sm:py-16" aria-labelledby="about-simran-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex items-center">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/35" />
        <span className="mx-3 size-1.5 rounded-full bg-sun shadow-[0_0_0_3px_rgba(245,200,76,0.2)]" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/35" />
      </div>
      <div className="relative mx-auto w-full max-w-[92rem] px-5 sm:px-8">
      <CredentialStrip />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)_minmax(0,22rem)] lg:gap-12">
        {/* Portrait + contact */}
        <div className="flex flex-col gap-5">
          <div className="relative">
            <div className="w-full rounded-[1.75rem] bg-gradient-to-br from-primary via-[oklch(0.72_0.11_125)] to-sun p-[3px] shadow-[0_28px_72px_-40px_rgba(39,66,48,0.5)]">
              <div className="overflow-hidden rounded-[1.65rem] bg-secondary">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/simran-about.jpeg"
                  alt="Simran Kumawat, clinical dietitian, at her desk"
                  className="h-[26rem] w-full object-cover object-[center_30%]"
                />
              </div>
            </div>
          </div>
          <ul className="flex flex-col gap-2 rounded-2xl border border-border bg-gradient-to-b from-secondary/60 to-card p-3 text-left text-[0.82rem] text-foreground">
            <li className="flex items-center gap-2.5">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin size={13} aria-hidden="true" />
              </span>
              <span className="font-medium">Ahmedabad, Gujarat</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone size={13} aria-hidden="true" />
              </span>
              <PhoneReveal />
            </li>
            <li className="flex items-center gap-2.5">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail size={13} aria-hidden="true" />
              </span>
              <a href="mailto:thenutristudio@gmail.com" className="break-all font-medium underline-offset-4 hover:text-primary hover:underline">thenutristudio@gmail.com</a>
            </li>
            <li className="mt-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-[oklch(0.52_0.1_150)] px-3 py-1.5 text-[0.7rem] font-semibold text-primary-foreground shadow-[0_10px_20px_-12px_rgba(39,66,48,0.9)]">
                <BadgeCheck size={13} aria-hidden="true" /> Clinical Dietician at Zydus Hospitals
              </span>
            </li>
          </ul>
          <div className="flex items-center gap-3 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/[0.08] via-primary/[0.04] to-transparent px-4 py-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_20px_-10px_rgba(39,66,48,0.8)]">
              <Users size={18} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-sans text-2xl font-bold leading-none tracking-tight text-foreground">200+</span>
              <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Patients treated</span>
            </span>
            <span className="ml-auto text-right font-serif text-base leading-none text-primary/80 -rotate-3" aria-hidden="true">with care</span>
          </div>
        </div>

        {/* Identity, education, visit reasons */}
        <div className="flex min-w-0 flex-col gap-7">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/10 via-primary/[0.06] to-transparent px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary">
              <span className="size-1.5 rounded-full bg-sun" aria-hidden="true" /> About your dietitian
            </p>
            <h2 id="about-simran-title" className="mt-2.5 font-sans text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              <span className="text-foreground">Simran M.</span>{' '}
              <span className="bg-gradient-to-r from-primary via-[oklch(0.48_0.1_145)] to-[oklch(0.66_0.13_125)] bg-clip-text text-transparent">Kumawat</span>
            </h2>
            <p className="mt-2.5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Qualified Nutritionist <span className="size-1 rounded-full bg-sun" aria-hidden="true" /> Clinical Dietitian
            </p>
            <div className="mt-4 max-w-xl border-l-4 border-sun pl-4">
              <p className="text-[0.92rem] leading-relaxed text-foreground/85">
                <span className="font-semibold text-foreground">Clinical Dietician at Zydus Hospitals, Ahmedabad.</span>{' '}
                I believe healthy eating should feel <span className="font-semibold text-primary">easy, not overwhelming</span>.
                No fad diets—just a simple, personalized plan that fits your routine and tastes.
                Together, I&apos;ll help you build habits that actually stick and help you feel your best every day.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-gradient-to-br from-card via-card to-secondary/60 p-4 shadow-[0_20px_46px_-34px_rgba(39,66,48,0.55)]">
            <div className="flex items-center gap-2">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Stethoscope size={14} aria-hidden="true" />
              </span>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-primary">Where I help most</p>
            </div>
            <div className="mt-3">
              <VisitReasonsChart />
            </div>
          </div>
        </div>

        {/* Booking */}
        <div className="flex justify-center lg:justify-end">
          <BookingCalendar destination={destination} />
        </div>
      </div>
      </div>
    </section>
  )
}
