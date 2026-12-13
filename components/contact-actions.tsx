'use client'

import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

// Split character codes deter naive regex scrapers over SSR HTML and raw JS bundles.
// Not a cryptographic defense: a bot executing JS or decoding fromCharCode can recover the address.
const USER_CODES = [105, 110, 102, 111]
const DOMAIN_CODES = [116, 114, 97, 115, 116, 111, 116, 101, 99, 104, 46, 99, 111, 109]

function resolveContactEmail(): string {
  return `${String.fromCharCode(...USER_CODES)}${String.fromCharCode(64)}${String.fromCharCode(...DOMAIN_CODES)}`
}

/** Interactive contact buttons that reconstruct the email only on explicit user action. */
export function ContactActions() {
  const [copied, setCopied] = useState(false)
  const [fallbackEmail, setFallbackEmail] = useState<string | null>(null)
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  function handleSendEmail() {
    const scheme = ['mail', 'to:'].join('')
    window.location.href = `${scheme}${resolveContactEmail()}`
  }

  async function handleCopyEmail() {
    const email = resolveContactEmail()
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setFallbackEmail(null)
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current)
      }
      resetTimerRef.current = setTimeout(() => setCopied(false), 2500)
    } catch {
      setFallbackEmail(email)
    }
  }

  return (
    <div className="flex flex-col items-start gap-3 md:items-end">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleSendEmail}
          className="group inline-flex cursor-pointer items-center gap-3 rounded-sm bg-primary px-6 py-4 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Enviar email
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex cursor-pointer items-center gap-2 rounded-sm border px-5 py-4 font-mono text-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {copied ? (
            <>
              <Check className="size-4 text-primary" aria-hidden="true" />
              Copiado
            </>
          ) : (
            <>
              <Copy className="size-4 text-muted-foreground" aria-hidden="true" />
              Copiar email
            </>
          )}
        </button>
      </div>
      {fallbackEmail && (
        <p className="font-mono text-xs text-muted-foreground">
          Correo: <code className="select-all text-foreground">{fallbackEmail}</code>
        </p>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? 'Dirección de correo copiada al portapapeles' : ''}
      </span>
    </div>
  )
}
