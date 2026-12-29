import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { PhoneReveal } from '@/components/phone-reveal'
import { ConsultCta } from '@/components/consult-cta'

export function SiteFooter({ destination }: { destination: string }) {
  return (
    <footer className="section-footer-bg section-grain relative w-full overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[oklch(0.86_0.11_84/0.75)] to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-10 size-56 rounded-full bg-[radial-gradient(circle,oklch(0.78_0.12_84/0.16)_0%,oklch(0.78_0.12_84/0.08)_42%,transparent_72%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 left-8 size-56 rounded-full bg-[radial-gradient(circle,oklch(0.55_0.09_150/0.22)_0%,oklch(0.55_0.09_150/0.11)_42%,transparent_72%)]" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)_minmax(0,1fr)] md:gap-12">
          <div>
            <p className="font-serif text-4xl font-semibold leading-none tracking-tight text-[oklch(0.98_0.01_100)] sm:text-[2.6rem]">
              Simran Kumawat
            </p>
            <p className="mt-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[oklch(0.88_0.1_86)]">
              Dietitian &amp; lifestyle coach
            </p>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-[oklch(0.88_0.018_108)]">
              Clinical Dietician at Zydus Hospitals, Ahmedabad. Helping you build simple, sustainable habits that fit your real life.
            </p>
            <ConsultCta
              href={destination}
              className="footer-cta payment-cta mt-7 inline-flex items-center gap-2 rounded-full bg-[oklch(0.86_0.11_84)] px-6 py-3.5 text-sm font-semibold leading-none text-[oklch(0.24_0.04_150)] shadow-[0_14px_30px_-16px_rgba(0,0,0,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(0.86_0.11_84)]"
            >
              Book Consultation <ArrowUpRight size={16} aria-hidden="true" />
            </ConsultCta>
          </div>

          <nav aria-label="Explore">
            <p className="footer-label text-[0.68rem] font-semibold uppercase tracking-[0.18em]">Explore</p>
            <ul className="mt-5 flex flex-col gap-3 text-[0.95rem]">
              <li><a href="#about" className="footer-link">About Simran</a></li>
              <li><a href="#diet-plans" className="footer-link">Diet plans</a></li>
              <li><a href="#how-it-works" className="footer-link">How it works</a></li>
              <li><a href="#faq" className="footer-link">FAQs</a></li>
              <li>
                <a
                  href="https://www.instagram.com/dietician_simran_kumawat/"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link"
                >
                  Instagram <ArrowUpRight size={14} className="opacity-80" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="footer-label text-[0.68rem] font-semibold uppercase tracking-[0.18em]">Get in touch</p>
            <ul className="mt-5 flex flex-col gap-4 text-[0.95rem]">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/12">
                  <MapPin size={15} className="footer-icon" aria-hidden="true" />
                </span>
                <span className="pt-1 text-[oklch(0.92_0.015_102)]">Ahmedabad, Gujarat</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/12">
                  <Phone size={15} className="footer-icon" aria-hidden="true" />
                </span>
                <span className="pt-1">
                  <PhoneReveal />
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/12">
                  <Mail size={15} className="footer-icon" aria-hidden="true" />
                </span>
                <a
                  href="mailto:thenutristudio@gmail.com"
                  className="footer-contact-link break-all pt-1 underline underline-offset-4"
                >
                  thenutristudio@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-divider mt-12 flex flex-col items-center justify-between gap-3 border-t pt-6 text-[0.76rem] text-[oklch(0.8_0.018_110)] sm:flex-row">
          <p>© {new Date().getFullYear()} Simran Kumawat. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block size-1 rounded-full bg-[oklch(0.86_0.11_84)]" aria-hidden="true" />
            <span>Made with care · Your wellbeing, your pace</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
