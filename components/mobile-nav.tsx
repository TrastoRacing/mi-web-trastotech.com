'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type NavLink = {
  href: string
  label: string
}

/** Accessible mobile drawer/dropdown navigation shown only below the md breakpoint. */
export function MobileNav({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-sm border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
      >
        {open ? (
          <X className="size-4" aria-hidden="true" />
        ) : (
          <Menu className="size-4" aria-hidden="true" />
        )}
      </button>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="absolute inset-x-0 top-full border-b bg-background/95 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col border-x px-4 py-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors last:border-b-0 hover:text-primary focus-visible:outline-none focus-visible:text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </>
  )
}
