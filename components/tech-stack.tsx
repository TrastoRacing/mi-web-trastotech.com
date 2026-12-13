import { SectionLabel } from './section-label'

const groups = [
  { name: 'Sistemas operativos', items: ['Linux', 'Unix', 'OpenVMS', 'Windows'] },
  { name: 'Contenedores y orquestación', items: ['Docker', 'k8s', 'OpenShift', 'Portainer'] },
  { name: 'Automatización y scheduling', items: ['Ansible', 'Bash', 'Control-M', 'TIBCO', 'BONITA', 'Bhome'] },
  { name: 'Monitorización', items: ['Grafana', 'Splunk', 'Patrol', 'MRTG'] },
  { name: 'Backup y gestión', items: ['EMC NetWorker', 'Jira', 'Remedy'] },
]

const allTools = groups.flatMap((group) => group.items)

export function TechStack() {
  return (
    <section id="stack" className="scroll-mt-14 border-b">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 border-x px-4 pt-16 md:px-6 md:pt-24">
        <div className="flex flex-col gap-6">
          <SectionLabel>Tech stack</SectionLabel>
          <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Las herramientas con las que mantengo todo en pie.
          </h2>
        </div>

        <div className="grid overflow-hidden rounded-md border sm:grid-cols-2 lg:grid-cols-5">
          {groups.map((group) => (
            <div
              key={group.name}
              className="flex flex-col gap-5 border-b bg-card p-6 last:border-b-0 sm:border-r lg:border-b-0 lg:last:border-r-0"
            >
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {group.name}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-lg font-medium tracking-tight">
                    <span className="size-1 bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl overflow-hidden border-x border-t py-8" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-12">
          {[...allTools, ...allTools].map((tool, index) => (
            <span
              key={`${tool}-${index}`}
              className="flex items-center gap-12 text-4xl font-semibold tracking-tighter text-muted-foreground/40 md:text-6xl"
            >
              {tool}
              <span className="text-primary">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
