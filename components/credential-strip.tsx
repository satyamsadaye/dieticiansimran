import { Award, GraduationCap, MapPin, Stethoscope, Users } from 'lucide-react'

const credentials = [
  { icon: Award, title: 'Gold Medallist', detail: 'Food Science' },
  { icon: GraduationCap, title: 'PG Diploma', detail: 'Clinical Dietetics' },
  { icon: Stethoscope, title: 'Clinical Dietician', detail: 'Zydus Hospitals' },
  { icon: Users, title: '200+ Patients Treated', detail: 'Personalised nutrition care' },
  { icon: MapPin, title: 'Ahmedabad', detail: 'Gujarat, India' },
]

export function CredentialStrip() {
  return (
    <ul
      className="mb-10 grid grid-cols-2 gap-x-4 gap-y-5 border-b border-border/70 pb-8 sm:grid-cols-3 lg:grid-cols-5"
      aria-label="Credentials and quick facts"
    >
      {credentials.map(({ icon: Icon, title, detail }, index) => (
        <li
          key={title}
          className={[
            'flex items-center gap-3',
            index === credentials.length - 1 ? 'col-span-2 sm:col-span-1' : '',
          ].join(' ')}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Icon size={17} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.82rem] font-semibold leading-tight text-foreground">{title}</span>
            <span className="mt-0.5 block text-[0.7rem] leading-snug text-muted-foreground">{detail}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
