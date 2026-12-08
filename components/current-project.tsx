import { SectionLabel } from './section-label'

const tags = ['Control-M', 'Batch', 'Docker']

const details = [
  { label: 'Rol', value: 'Técnico de sistemas' },
  { label: 'Empresa', value: 'Indra' },
  { label: 'Cliente', value: 'Movistar+' },
  { label: 'Función', value: 'Operador de CPD' },
]

export function CurrentProject() {
  return (
    <section id="proyecto" className="scroll-mt-14 border-b">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 border-x px-4 py-16 md:px-6 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <SectionLabel>Proyecto actual</SectionLabel>
            <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Operando el CPD que mantiene <span className="text-primary">Movistar+</span> en el aire.
            </h2>
          </div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
            <span className="size-2 rounded-full bg-primary animate-blink" aria-hidden="true" />
            En curso
          </p>
        </div>

        <div className="grid overflow-hidden rounded-md border md:grid-cols-4">
          {details.map((item, index) => (
            <div
              key={item.label}
              className={`flex flex-col gap-3 bg-card p-6 ${index > 0 ? 'border-t md:border-t-0 md:border-l' : ''}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {item.label}
              </p>
              <p className="text-xl font-medium tracking-tight">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Herramientas
          </span>
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border px-3 py-1 font-mono text-xs text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
