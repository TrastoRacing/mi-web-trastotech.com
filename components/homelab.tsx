import Image from 'next/image'
import { Boxes, FlaskConical, ShieldCheck } from 'lucide-react'
import { SectionLabel } from './section-label'

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Soberanía de datos',
    text: 'Mis datos, y los de quienes confían en mí, permanecen siempre bajo control.',
  },
  {
    icon: Boxes,
    title: 'Contenedores',
    text: 'Servidor Linux propio orquestando decenas de aplicaciones y servicios con Docker.',
  },
  {
    icon: FlaskConical,
    title: 'Campo de pruebas',
    text: 'Un laboratorio personal donde todo se rompe aquí antes de llegar a producción.',
  },
]

export function Homelab() {
  return (
    <section id="homelab" className="scroll-mt-14 border-b">
      <div className="mx-auto grid max-w-7xl border-x lg:grid-cols-12">
        <div className="relative min-h-96 overflow-hidden border-b lg:col-span-7 lg:border-b-0 lg:border-r">
          <Image
            src="/images/homelab.webp"
            alt="Rack de servidores de un homelab con LEDs de estado encendidos en una habitación oscura"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" aria-hidden="true" />
          <p className="absolute bottom-6 left-6 max-w-sm text-balance text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
            Self-hosting como filosofía, no como hobby.
          </p>
        </div>

        <div className="flex flex-col gap-10 px-4 py-16 md:px-6 md:py-20 lg:col-span-5">
          <div className="flex flex-col gap-6">
            <SectionLabel>Homelab</SectionLabel>
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Mi laboratorio, mi manera de aprender.
            </h2>
          </div>
          <ul className="flex flex-col">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="flex gap-4 border-t py-6">
                <pillar.icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-medium">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
