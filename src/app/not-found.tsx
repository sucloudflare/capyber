import { Compass, Crosshair, Ghost } from 'lucide-react'

// CAPYBER · Setor 404 — "sala inexistente do forte".
// Server component: navegação apenas por âncoras hash (single-page hash-nav).

export default function NotFound() {
  return (
    <main className="cap-bg-grid flex min-h-screen items-center justify-center px-6 py-12 text-center">
      <section className="cap-glass-card cap-scanline cap-fade-in relative w-full max-w-xl px-7 py-12 sm:px-10">
        <div className="cap-stagger flex flex-col items-center gap-4">
          <p className="cap-eyebrow justify-center">Setor não localizado</p>

          <div className="cap-splash-halo flex h-20 w-20 items-center justify-center">
            <Ghost
              className="cap-float-slow h-12 w-12 text-[var(--cap-dim)]"
              strokeWidth={1.75}
              aria-hidden
            />
          </div>

          <h1 className="cap-hero-title font-heading text-7xl font-extrabold tracking-tight" aria-label="Erro 404">
            404
          </h1>

          <p className="max-w-md text-base text-[var(--cap-text)]">
            Este setor do forte não existe ou foi movido.
          </p>
          <p className="cap-mono text-xs text-[var(--cap-dim)]">
            Confira o endereço ou retorne a uma área operacional.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projeto"
              className="cap-btn-primary inline-flex min-h-11 items-center gap-2 px-5 font-bold text-white"
            >
              <Compass className="h-4 w-4" aria-hidden />
              Voltar ao Forte
            </a>
            <a href="#comando" className="cap-btn-ghost inline-flex min-h-11 items-center gap-2 px-5 font-bold">
              <Crosshair className="h-4 w-4" aria-hidden />
              Centro de comando
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
