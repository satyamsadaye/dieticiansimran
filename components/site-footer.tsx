import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { PhoneReveal } from '@/components/phone-reveal'

export function SiteFooter({ destination }: { destination: string }) {
  return (
    <footer className="section-footer-bg section-grain relative w-full overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="font-serif text-3xl font-semibold leading-none text-foreground/80">Simran Kumawat</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">Dietitian &amp; lifestyle coach</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Clinical Dietician at Zydus Hospitals, Ahmedabad. Helping you build simple, sustainable habits that fit your real life.
            </p>
            <a
              href={destination}
              className="payment-cta mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold leading-none text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Book Consultation <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Explore">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary">Explore</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
              <li><a href="#about" className="transition hover:text-primary">About Simran</a></li>
              <li><a href="#diet-plans" className="transition hover:text-primary">Diet plans</a></li>
              <li><a href="#how-it-works" className="transition hover:text-primary">How it works</a></li>
              <li><a href="#faq" className="transition hover:text-primary">FAQs</a></li>
              <li>
                <a
                  href="https://www.instagram.com/dietician_simran_kumawat/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-primary"
                >
                  Instagram <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary">Get in touch</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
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
                <a href="mailto:thenutristudio@gmail.com" className="break-all underline-offset-4 transition hover:text-primary hover:underline">
                  thenutristudio@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border/70 pt-6 text-[0.7rem] text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Simran Kumawat. All rights reserved.</p>
          <p>Made with care <span aria-hidden="true">·</span> Your wellbeing, your pace</p>
        </div>
      </div>
    </footer>
  )
}
