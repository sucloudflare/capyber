'use client'

// CAPYBER · Erro global — cartão cinematográfico de falha (vidro avermelhado).
// "Retomar operação" remonta a view sem recarregar; "Reiniciar painel"
// faz um reload completo da sessão. Nunca expõe detalhes sensíveis.

import { useEffect, useRef } from 'react'
import { LifeBuoy, RefreshCw, ShieldAlert } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const loggedRef = useRef(false)

  useEffect(() => {
    if (!loggedRef.current) {
      loggedRef.current = true
      console.error(error)
    }
  }, [error])

  return (
    <main className="cap-bg-grid flex min-h-screen items-center justify-center px-6 py-12 text-center">
      <section
        role="alert"
        className="cap-glass-card cap-fade-in relative w-full max-w-xl px-7 py-10 [--cap-glass-line:rgba(192,24,43,0.4)] sm:px-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[18px] bg-[radial-gradient(180px_90px_at_50%_0%,rgba(192,24,43,0.16),transparent_75%)]"
        />

        <div className="cap-stagger relative flex flex-col items-center gap-4">
          <span className="cap-skew-plate flex h-16 w-16 items-center justify-center">
            <ShieldAlert className="h-8 w-8 text-[var(--cap-danger)]" aria-hidden />
          </span>

          <p className="cap-eyebrow justify-center [--cap-cyan:var(--cap-danger)]">Falha de operação</p>

          <h1 className="font-heading text-2xl font-extrabold text-[var(--cap-bright)]">
            O painel encontrou uma falha crítica
          </h1>

          <p className="max-w-md text-base text-[var(--cap-text)]">
            O motor de defesa interrompeu esta operação para proteger a sessão. Você pode retomar de
            onde parou ou reiniciar o painel por completo.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={reset}
              className="cap-btn-primary inline-flex min-h-11 items-center gap-2 px-5 font-bold text-white"
            >
              <RefreshCw className="h-4 w-4" aria-hidden />
              Retomar operação
            </button>
            <button
              onClick={() => window.location.reload()}
              className="cap-btn-ghost inline-flex min-h-11 items-center gap-2 px-5 font-bold"
            >
              <LifeBuoy className="h-4 w-4" aria-hidden />
              Reiniciar painel
            </button>
          </div>

          <p className="cap-mono mt-2 text-xs text-[var(--cap-dim)]">
            Dica rápida: <kbd className="cap-kbd">Ctrl</kbd> + <kbd className="cap-kbd">Shift</kbd> +{' '}
            <kbd className="cap-kbd">R</kbd> força o recarregamento completo.
          </p>

          {error?.digest && (
            <p className="cap-mono cap-num text-xs text-[var(--cap-dim)]">digest: {error.digest}</p>
          )}
        </div>
      </section>
    </main>
  )
}
