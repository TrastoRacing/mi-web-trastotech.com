import { BrandMark } from './brand-mark'
import { MobileNav } from './mobile-nav'

const links = [
  { href: '#perfil', label: 'Perfil' },
  { href: '#proyecto', label: 'Proyecto' },
  { href: '#homelab', label: 'Homelab' },
  { href: '#stack', label: 'Stack' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between border-x px-4 md:px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-mono text-sm font-medium tracking-tight"
        >
          <BrandMark className="size-4.5 shrink-0 text-primary" />
          TrastoTech
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contacto"
            className="flex items-center gap-2 rounded-sm border border-primary/40 bg-primary/10 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
            Contacto
          </a>
          <MobileNav links={links} />
        </div>
      </div>
    </header>
  )
}
