import { SectionLabel } from './section-label'

const terminalLines = [
  { cmd: 'whoami', out: 'trasto — Antonio Sancho Valencia' },
  { cmd: 'cat /etc/role', out: 'Técnico de sistemas' },
  { cmd: 'uptime', out: 'up 10+ years, load average: alta, estable' },
  { cmd: 'cat /etc/location', out: 'Madrid, España · trabajo remoto' },
  { cmd: 'echo $LEMA', out: 'Mis datos, bajo mi control.' },
]

export function About() {
  return (
    <section id="perfil" className="scroll-mt-14 border-b">
      <div className="mx-auto grid max-w-7xl border-x lg:grid-cols-2">
        <div className="flex flex-col gap-8 px-4 py-16 md:px-6 md:py-24">
          <SectionLabel>Perfil</SectionLabel>
          <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Una década convirtiendo infraestructura en tranquilidad.
          </h2>
          <div className="flex flex-col gap-4 text-pretty leading-relaxed text-muted-foreground">
            <p>
              Profesional de TI con una década de experiencia y un enfoque claro: transformar la
              tecnología en soluciones seguras, eficientes y adaptadas a cada necesidad.
            </p>
            <p>
              Autodidacta empedernido, llevo años explorando el universo del self-hosting y el
              homelab: gestiono mi propio servidor Linux y orquesto contenedores Docker con decenas
              de aplicaciones y servicios.
            </p>
          </div>
        </div>

        <div className="flex items-center border-t bg-card px-4 py-16 md:px-6 lg:border-t-0 lg:border-l">
          <div className="w-full overflow-hidden rounded-md border bg-background">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-border" />
                <span className="size-2.5 rounded-full bg-border" />
                <span className="size-2.5 rounded-full bg-primary" />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">trasto@homelab: ~</span>
            </div>
            <div className="flex flex-col gap-4 p-5 font-mono text-sm">
              {terminalLines.map((line) => (
                <div key={line.cmd} className="flex flex-col gap-1">
                  <p>
                    <span className="text-primary">$</span> {line.cmd}
                  </p>
                  <p className="text-muted-foreground">{line.out}</p>
                </div>
              ))}
              <p>
                <span className="text-primary">$</span>{' '}
                <span className="inline-block h-4 w-2 translate-y-0.5 bg-foreground animate-blink" aria-hidden="true" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
