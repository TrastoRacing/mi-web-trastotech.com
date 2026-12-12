import { BrandMark } from './brand-mark'
import { ContactActions } from './contact-actions'
import { SectionLabel } from './section-label'
import { GitHubIcon, LinkedInIcon } from './social-icons'

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/TrastoRacing',
    label: 'GitHub de TrastoTech (abre en una nueva pestaña)',
    icon: GitHubIcon,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/antonio-sancho-valencia-10399637b/',
    label: 'LinkedIn de Antonio Sancho Valencia (abre en una nueva pestaña)',
    icon: LinkedInIcon,
  },
]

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
          <ContactActions />
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-x px-4 py-8 font-mono text-xs text-muted-foreground md:flex-row md:items-center md:px-6">
        <p className="inline-flex items-center gap-2">
          <BrandMark className="size-4 shrink-0 text-primary" />
          <span>
            <span className="text-foreground">TrastoTech</span> — Antonio Sancho Valencia
          </span>
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <nav aria-label="Redes sociales" className="flex items-center gap-1.5">
            {SOCIAL_LINKS.map(({ name, href, label, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={name}
                className="inline-flex size-8 items-center justify-center rounded-sm border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </nav>
          <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
          <p>Madrid, España · {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  )
}
