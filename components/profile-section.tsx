import { Briefcase, GraduationCap, Mail, MapPin, Phone, Stethoscope } from 'lucide-react'
import { BookingCalendar } from '@/components/booking-calendar'
import { PhoneReveal } from '@/components/phone-reveal'
import { VisitReasonsChart } from '@/components/visit-reasons-chart'

const education = [
  {
    qualification: 'Post Graduate Diploma in Clinical Dietetics',
    institute: 'CAM Institute, Bhaikaka University, Karamsad, Anand',
    period: 'Aug 2023 – Dec 2024',
    note: '',
  },
  {
    qualification: 'B.Sc. in Food Science & Quality Control (FSQC)',
    institute: 'Sardar Patel University, Vallabh Vidyanagar, Anand',
    period: '2017 – 2020',
    note: 'Gold Medallist · 9.5 CGPA',
  },
]

const experience = [
  {
    role: 'Clinical Dietician',
    organisation: 'Zydus Hospitals',
    period: 'Mar 2026 – Present',
    location: 'Ahmedabad, Gujarat · On-site',
    note: 'Present',
  },
  {
    role: 'Clinical Dietician',
    organisation: 'Lockstep Healthcare · Full-time',
    period: 'Aug 2024 – Mar 2026',
    location: 'Ahmedabad, Gujarat · On-site',
    note: '1 yr 8 mos',
  },
  {
    role: 'Dietician Intern',
    organisation: 'Shree Krishna Hospital & Medical Research Center · Full-time',
    period: 'Aug 2023 – Jul 2024',
    location: 'Karamsad',
    note: '1 yr',
  },
]

const languages = ['Hindi', 'English', 'Gujarati']

type ProfileSectionProps = {
  destination: string
}

export function ProfileSection({ destination }: ProfileSectionProps) {
  return (
    <section className="w-full border-y border-border bg-card py-12 sm:py-16" aria-labelledby="about-simran-title">
      <div className="mx-auto w-full max-w-[92rem] px-5 sm:px-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)_minmax(0,22rem)] lg:gap-12">
        {/* Portrait + contact */}
        <div className="flex flex-col gap-5">
          <div className="w-full overflow-hidden rounded-[1.75rem] border border-border bg-secondary shadow-[0_28px_72px_-40px_rgba(39,66,48,0.5)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/simran-about.jpeg"
              alt="Simran Kumawat, clinical dietitian, at her desk"
              className="h-[26rem] w-full object-cover object-[center_30%]"
            />
          </div>
          <ul className="flex flex-col gap-2.5 text-left text-[0.82rem] text-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <span>Ahmedabad, Gujarat</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <PhoneReveal />
            </li>
            <li className="flex items-start gap-2.5">
              <Mail size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <a href="mailto:thenutristudio@gmail.com" className="break-all underline-offset-4 hover:underline">thenutristudio@gmail.com</a>
            </li>
          </ul>
          <div className="flex flex-wrap gap-1.5">
            {languages.map((language) => (
              <span key={language} className="rounded-full bg-secondary px-2.5 py-1 text-[0.68rem] font-medium text-secondary-foreground">
                {language}
              </span>
            ))}
          </div>
        </div>

        {/* Identity, education, visit reasons */}
        <div className="flex min-w-0 flex-col gap-7">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">About your dietitian</p>
            <h2 id="about-simran-title" className="mt-1.5 font-sans text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Simran M. Kumawat
            </h2>
            <p className="mt-1 text-sm font-medium text-primary">Qualified Nutritionist · Clinical Dietitian</p>
            <p className="mt-3 max-w-xl text-[0.88rem] leading-relaxed text-muted-foreground">
              Gold Medallist in Food Science and a clinical dietetics postgraduate, Simran is a Clinical Dietician at Zydus
              Hospitals, Ahmedabad, with previous clinical roles at Lockstep Healthcare and Shree Krishna Hospital,
              Karamsad. She plans hospital- and home-based diets, runs OPD consultations across a wide range of
              conditions, and keeps a close follow-up on every patient&apos;s progress.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-card p-5">
            <div className="flex items-center gap-2">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <Briefcase size={14} aria-hidden="true" />
              </span>
              <h3 className="font-sans text-lg font-semibold leading-tight">Experience</h3>
            </div>
            <ol className="mt-4 flex flex-col gap-4">
              {experience.map((item) => (
                <li key={item.organisation} className="border-l-2 border-secondary pl-3.5">
                  <p className="text-[0.85rem] font-semibold leading-snug text-foreground">{item.role}</p>
                  <p className="mt-0.5 text-[0.78rem] leading-relaxed text-muted-foreground">{item.organisation}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.72rem] text-muted-foreground">
                    <span>{item.period}</span>
                    <span aria-hidden="true" className="opacity-40">·</span>
                    <span className="font-medium text-primary">{item.note}</span>
                  </p>
                  <p className="mt-0.5 text-[0.72rem] leading-relaxed text-muted-foreground">{item.location}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-border bg-card p-5">
            <div className="flex items-center gap-2">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <GraduationCap size={14} aria-hidden="true" />
              </span>
              <h3 className="font-sans text-lg font-semibold leading-tight">Education</h3>
            </div>
            <ol className="mt-4 flex flex-col gap-4">
              {education.map((item) => (
                <li key={item.qualification} className="border-l-2 border-secondary pl-3.5">
                  <p className="text-[0.85rem] font-semibold leading-snug text-foreground">{item.qualification}</p>
                  <p className="mt-0.5 text-[0.78rem] leading-relaxed text-muted-foreground">{item.institute}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.72rem] text-muted-foreground">
                    <span>{item.period}</span>
                    {item.note ? (
                      <>
                        <span aria-hidden="true" className="opacity-40">·</span>
                        <span className="font-medium text-primary">{item.note}</span>
                      </>
                    ) : null}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <Stethoscope size={14} aria-hidden="true" />
              </span>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Where I help most</p>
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
