import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from './section-label'

const CONTACT_EMAIL = 'contacto@trastotech.com'

export function Contact() {
  return (
    <section id="contacto" className="scroll-mt-14 border-b">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 border-x px-4 py-20 md:px-6 md:py-32">
        <SectionLabel>Contacto</SectionLabel>
        <h2 className="text-balance text-5xl font-semibold leading-none tracking-tighter md:text-8xl">
          ¿Tienes un sistema que <span className="text-primary">domar</span>?
        </h2>
        <div className="flex flex-col justify-between gap-8 border-t pt-8 md:flex-row md:items-center">
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Disponible para nuevos proyectos, en Madrid o en remoto. Respondo en menos de 24 horas.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group inline-flex items-center gap-3 rounded-sm bg-primary px-6 py-4 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {CONTACT_EMAIL}
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-x px-4 py-8 font-mono text-xs text-muted-foreground md:flex-row md:px-6">
        <p>
          <span className="text-foreground">TrastoTech</span> — Antonio Sancho Valencia
        </p>
        <p>Madrid, España · {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
