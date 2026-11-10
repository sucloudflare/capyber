import { ShieldHalf } from 'lucide-react'

// CAPYBER · Splash de restauração — halo + escudo girando + chips de sistemas.
// Server component: sem hooks, apenas apresentação enquanto o setor carrega.

export default function Loading() {
  return (
    <div
      className="cap-bg-grid flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center"
      role="status"
      aria-label="Carregando o Forte CAPYBER"
    >
      <div className="cap-splash-halo flex h-24 w-24 items-center justify-center">
        <ShieldHalf
          className="cap-fade-in h-14 w-14 animate-spin text-[var(--cap-cyan)] [animation-duration:2.2s]"
          strokeWidth={1.75}
          aria-hidden
        />
      </div>

      <p className="cap-fade-in font-heading text-lg font-extrabold tracking-wide text-[var(--cap-bright)]">
        Estabelecendo link seguro…
      </p>

      <div className="cap-stagger flex flex-wrap items-center justify-center gap-2" aria-hidden>
        <span className="cap-badge-soft [--badge-dot:var(--cap-cyan)]">
          <i />
          Motor de defesa
        </span>
        <span className="cap-badge-soft [--badge-dot:var(--cap-orange)]">
          <i />
          Síntese de voz
        </span>
        <span className="cap-badge-soft [--badge-dot:var(--cap-dim)]">
          <i />
          Mapa do forte
        </span>
      </div>
    </div>
  )
}
