import { ArrowDownRight } from 'lucide-react'
import { BashFeed } from './bash-feed'

const facts = [
  { label: 'Ubicación', value: 'Madrid, ES' },
  { label: 'Modalidad', value: 'Remoto' },
  { label: 'Experiencia', value: '10+ años' },
  { label: 'Respuesta', value: '< 24h' },
]

export function Hero() {
  return (
    <section id="top" className="border-b">
      <div className="mx-auto grid max-w-7xl border-x lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-12 px-4 py-16 md:px-6 md:py-24 lg:col-span-7">
          <div className="flex flex-col gap-8">
            <p
              className="flex animate-rise items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground"
              style={{ animationDelay: '0ms' }}
            >
              <span className="size-2 rounded-full bg-primary animate-blink" aria-hidden="true" />
              Disponible para nuevos proyectos
            </p>
            <h1
              className="animate-rise text-balance text-5xl font-semibold leading-none tracking-tighter sm:text-6xl lg:text-7xl xl:text-8xl"
              style={{ animationDelay: '120ms' }}
            >
              Sistemas que <span className="text-primary">no se caen</span>.
            </h1>
            <p
              className="max-w-xl animate-rise text-pretty text-lg leading-relaxed text-muted-foreground"
              style={{ animationDelay: '240ms' }}
            >
              Soy <span className="text-foreground">Antonio Sancho Valencia</span>, aunque todos me
              conocen como <span className="text-foreground">Trasto</span>. Técnico de sistemas que
              transforma la tecnología en soluciones seguras, eficientes y adaptadas a cada
              necesidad.
            </p>
            <div
              className="flex animate-rise flex-wrap items-center gap-3"
              style={{ animationDelay: '360ms' }}
            >
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Hablemos
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#stack"
                className="inline-flex items-center rounded-sm border px-5 py-3 font-mono text-sm transition-colors hover:bg-secondary"
              >
                Ver stack
              </a>
            </div>
          </div>

          <dl
            className="grid animate-rise grid-cols-2 border-t pt-6 sm:grid-cols-4"
            style={{ animationDelay: '480ms' }}
          >
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1 py-2">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="font-mono text-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative flex min-h-80 items-center justify-center overflow-hidden border-t bg-card lg:col-span-5 lg:border-t-0 lg:border-l">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
            aria-hidden="true"
          />
          <div className="relative w-full px-6 py-14">
            <BashFeed />
          </div>
          <p
            aria-hidden="true"
            className="absolute bottom-4 left-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground"
          >
            uptime: 10+ años
          </p>
          <p
            aria-hidden="true"
            className="absolute top-4 right-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground"
          >
            node://trasto
          </p>
        </div>
      </div>
    </section>
  )
}
