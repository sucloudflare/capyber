'use client'

// CAPYBER — painéis do Centro de Comando: stats, feed, workbench, radar, origens, frota.

import { useMemo, useState, useEffect, type CSSProperties } from 'react'
import {
  Radio,
  ShieldCheck,
  Activity,
  Globe2,
  Zap,
  HelpCircle,
  ShieldAlert,
  ListChecks,
  Check,
  SearchX,
  Search,
  ArrowUpRight,
  MonitorSmartphone,
} from 'lucide-react'
import {
  KILL_CHAIN,
  SEVERITY_COLOR,
  type Device,
  type Stats,
  type ThreatEvent,
  type Severity,
  type EventStatus,
} from '@/lib/types'

export function fmtBRL(v: number): string {
  if (v >= 1_000_000_000) return `R$ ${(v / 1_000_000_000).toFixed(2).replace('.', ',')} bi`
  if (v >= 1_000_000) return `R$ ${(v / 1_000_000).toFixed(1).replace('.', ',')} mi`
  if (v >= 1000) return `R$ ${(v / 1000).toFixed(1).replace('.', ',')} mil`
  return `R$ ${v}`
}

export function fmtUptime(s: number): string {
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

type StatItem = {
  icon: typeof ShieldCheck
  label: string
  value: string
  line: string
  accent: string
  numColor: string
  numClass?: string
}

export function StatsBar({ stats, connected }: { stats: Stats | null; connected: boolean }) {
  const items: StatItem[] = [
    {
      icon: ShieldCheck,
      label: 'Ataques neutralizados',
      value: stats ? stats.blockedTotal.toLocaleString('pt-BR') : '—',
      line: '#21a44a',
      accent: 'rgba(33, 164, 74, 0.18)',
      numColor: '#123a6b',
    },
    {
      icon: Globe2,
      label: 'Valor protegido',
      value: stats ? fmtBRL(stats.protectedBRL) : '—',
      line: '#2569b8',
      accent: 'rgba(37, 105, 184, 0.16)',
      numColor: '#123a6b',
    },
    {
      icon: Activity,
      label: 'Ameaças ativas',
      value: stats ? String(stats.activeThreats) : '—',
      line: '#c0182b',
      accent: 'rgba(192, 24, 43, 0.16)',
      numColor: stats && stats.activeThreats > 0 ? '#c0182b' : '#21a44a',
    },
    {
      icon: Zap,
      label: 'Frota segura',
      value: stats ? `${stats.devicesSecure}/${stats.devicesTotal}` : '—',
      line: '#54708f',
      accent: 'rgba(84, 112, 143, 0.16)',
      numColor: '#123a6b',
    },
    {
      icon: Radio,
      label: 'Motor CAPYCORE',
      value: connected ? 'ONLINE' : 'OFFLINE',
      line: '#8b5cf6',
      accent: 'rgba(139, 92, 246, 0.16)',
      numColor: connected ? '#21a44a' : '#c0182b',
      numClass: 'text-xl tracking-[0.14em]',
    },
  ]
  return (
    <div className="cap-stagger grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((it) => (
        <div
          key={it.label}
          className="cap-panel cap-stat-card cap-card-hover flex flex-col gap-2.5 p-4"
          style={{ '--stat-accent': it.accent, '--stat-line': it.line } as CSSProperties}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="cap-mono text-[0.68rem] font-bold uppercase leading-snug tracking-[0.14em] text-[var(--cap-dim)]">
              {it.label}
            </span>
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border shadow-[0_6px_14px_-8px_rgba(16,49,92,0.5)]"
              style={{
                borderColor: `${it.line}55`,
                background: `linear-gradient(160deg, ${it.line}26, ${it.line}0d)`,
              }}
            >
              <it.icon className="h-[18px] w-[18px]" style={{ color: it.line }} aria-hidden />
            </span>
          </div>
          {!stats && it.label !== 'Motor CAPYCORE' ? (
            <div className="cap-skeleton h-7 w-24" aria-hidden />
          ) : (
            <div
              key={it.value}
              className={`cap-stat-num cap-num cap-num-pop leading-none ${it.numClass ?? 'text-[1.6rem]'}`}
              style={{ color: it.numColor }}
            >
              {it.value}
            </div>
          )}
        </div>
      ))}
      {!connected && (
        <div className="col-span-2 flex items-center sm:col-span-3 lg:col-span-5">
          <span
            role="status"
            className="cap-mono inline-flex min-h-[36px] items-center gap-2 rounded-full border border-[rgba(217,119,6,0.45)] bg-[rgba(217,119,6,0.08)] px-3.5 py-1.5 text-sm font-bold text-[var(--cap-warn)]"
          >
            <Radio className="h-3.5 w-3.5 shrink-0" aria-hidden />
            exibindo último snapshot — dados podem estar desatualizados
          </span>
        </div>
      )}
    </div>
  )
}

export function SeverityChip({ s }: { s: Severity }) {
  const label = s === 'CRITICA' ? 'CRÍTICA' : s === 'MEDIA' ? 'MÉDIA' : s
  return <span className={`cap-sev cap-sev-${s.toLowerCase()}`}>{label}</span>
}

export function StatusChip({ status }: { status: EventStatus }) {
  const map: Record<EventStatus, { c: string; label: string }> = {
    DETECTADO: { c: '#ff5d78', label: 'DETECTADO' },
    MITIGANDO: { c: '#ffc94d', label: 'MITIGANDO' },
    NEUTRALIZADO: { c: '#3fe37e', label: 'NEUTRALIZADO' },
  }
  const { c, label } = map[status]
  return (
    <span
      className={`cap-mono inline-block rounded-lg border-2 px-2 py-0.5 text-base font-bold tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] ${status !== 'NEUTRALIZADO' ? 'cap-blink' : ''}`}
      style={{ color: c, borderColor: `${c}66`, background: `${c}14` }}
    >
      {label}
    </span>
  )
}

export function ThreatFeed({
  events,
  selectedId,
  onSelect,
}: {
  events: ThreatEvent[]
  selectedId: string | null
  onSelect: (e: ThreatEvent) => void
}) {
  const [sev, setSev] = useState<'TODAS' | Severity>('TODAS')
  const [status, setStatus] = useState<'TODOS' | 'ATIVOS' | EventStatus>('TODOS')
  const [q, setQ] = useState('')

  const filtered = useMemo(
    () =>
      events.filter(
        (e) =>
          (sev === 'TODAS' || e.severity === sev) &&
          (status === 'TODOS' ||
            (status === 'ATIVOS' ? e.status !== 'NEUTRALIZADO' : e.status === status)) &&
          (!q ||
            e.title.toLowerCase().includes(q.toLowerCase()) ||
            e.target?.name?.toLowerCase().includes(q.toLowerCase()) ||
            e.origin?.country?.toLowerCase().includes(q.toLowerCase()) ||
            e.mitre?.id?.toLowerCase().includes(q.toLowerCase()))
      ),
    [events, sev, status, q]
  )

  return (
    <div className="cap-panel flex min-h-0 flex-col p-4">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <span className="cap-eyebrow">Ao vivo</span>
          <h3 className="cap-heading">Alertas em tempo real</h3>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span
            aria-live="polite"
            className="cap-mono cap-num rounded-full border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] px-2.5 py-1 text-xs font-bold text-[var(--cap-dim)]"
          >
            {filtered.length} alerta(s)
          </span>
          <span className="cap-dot-live" aria-hidden />
        </div>
      </div>

      <div className="relative mb-2.5">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--cap-faint)]"
          aria-hidden
        />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por título, endpoint, país ou MITRE…"
          className="cap-input h-11 w-full pl-9 pr-3 text-base"
          aria-label="Buscar alertas"
        />
      </div>

      <div className="mb-2.5 flex flex-wrap gap-1.5">
        {(['TODAS', 'CRITICA', 'ALTA', 'MEDIA'] as const).map((s) => {
          const active = sev === s
          return (
            <button
              key={s}
              onClick={() => setSev(s)}
              className="cap-badge-soft cap-mono min-h-[44px] cursor-pointer select-none px-3.5 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
              style={active ? FILTER_CHIP_ON : FILTER_CHIP_OFF}
              aria-pressed={active}
            >
              <i aria-hidden />
              {s === 'TODAS' ? 'Todas' : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          )
        })}
        <span className="mx-1 w-px self-stretch bg-[var(--cap-border)]" aria-hidden />
        {(['ATIVOS', 'DETECTADO', 'MITIGANDO', 'NEUTRALIZADO'] as const).map((s) => {
          const active = status === s
          return (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className="cap-badge-soft cap-mono min-h-[44px] cursor-pointer select-none px-3.5 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
              style={active ? FILTER_CHIP_ON : FILTER_CHIP_OFF}
              aria-pressed={active}
            >
              <i aria-hidden />
              {s === 'ATIVOS' ? 'Ativos' : s === 'NEUTRALIZADO' ? 'Resolvidos' : s === 'DETECTADO' ? 'Detectados' : 'Mitigando'}
            </button>
          )
        })}
      </div>

      <div className="cap-scroll-slim h-[300px] min-h-0 overflow-y-auto pr-1 lg:h-[400px]">
        <ul className="cap-stagger space-y-1.5">
          {filtered.length === 0 && (
            <li className="cap-fade-in flex flex-col items-center gap-2 py-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] shadow-[inset_0_2px_8px_rgba(16,49,92,0.07)]">
                <SearchX className="h-6 w-6 text-[var(--cap-faint)]" aria-hidden />
              </span>
              <p className="text-base font-bold text-[var(--cap-dim)]">Nenhum alerta neste filtro</p>
              <p className="text-sm text-[var(--cap-faint)]">Ajuste a busca ou os filtros para ver mais resultados.</p>
            </li>
          )}
          {filtered.map((ev) => (
            <li key={ev.id}>
              <button
                onClick={() => onSelect(ev)}
                data-state={selectedId === ev.id ? 'selected' : undefined}
                className="cap-feed-row w-full border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-3 text-left"
                aria-pressed={selectedId === ev.id}
              >
                <div className="flex items-center gap-2">
                  <SeverityChip s={ev.severity} />
                  <StatusChip status={ev.status} />
                  <span className="cap-mono cap-num ml-auto text-xs font-bold text-[var(--cap-faint)]">
                    {new Date(ev.ts).toLocaleTimeString('pt-BR')}
                  </span>
                  <span className="cap-kbd">{ev.mitre.id}</span>
                </div>
                <div className="mt-1.5 truncate text-base font-bold text-[var(--cap-bright)]">
                  {ev.title}
                </div>
                <div className="mt-0.5 truncate text-base text-[var(--cap-dim)]">
                  {ev.origin.country} · {ev.origin.city} → {ev.target.name} · {ev.phaseName}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function AlertWorkbench({
  event,
  onGoPlan,
}: {
  event: ThreatEvent | null
  onGoPlan: (ref: string) => void
}) {
  const [tab, setTab] = useState<'perguntas' | 'prevenir' | 'agir'>('perguntas')
  const [done, setDone] = useState<Set<string>>(new Set())
  // relógio local para o T+ sem chamar Date.now() durante o render (pureza)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  if (!event) {
    return (
      <div className="cap-panel cap-fade-in flex h-full min-h-[260px] flex-col items-center justify-center gap-3 p-8 text-center">
        <span className="cap-scanline flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[var(--cap-border)] bg-[var(--cap-panel-raised)] shadow-[0_10px_24px_-14px_rgba(16,49,92,0.5)]">
          <ShieldAlert className="h-8 w-8 text-[var(--cap-faint)]" aria-hidden />
        </span>
        <p className="text-base text-[var(--cap-dim)]">
          Selecione um alerta para abrir o <strong className="text-[var(--cap-bright)]">workbench de resposta</strong>.
        </p>
        <p className="cap-mono text-xs uppercase tracking-[0.14em] text-[var(--cap-faint)]">
          dica · use os filtros do feed para achar eventos críticos
        </p>
      </div>
    )
  }

  const pb = event.playbook
  const toggleDone = (k: string) =>
    setDone((prev) => {
      const next = new Set(prev)
      if (next.has(k)) next.delete(k)
      else next.add(k)
      return next
    })

  const elapsed = Math.max(0, Math.round((now - event.ts) / 1000))

  return (
    <div className="cap-panel flex min-h-0 flex-col p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h3 className="cap-heading">Workbench de resposta</h3>
        <SeverityChip s={event.severity} />
        <StatusChip status={event.status} />
        <span className="cap-mono cap-num ml-auto text-base font-bold text-[var(--cap-dim)]">
          T+{elapsed}s
        </span>
      </div>

      <div className="cap-divider mb-3" />

      <div className="mb-4 grid grid-cols-3 gap-1 sm:grid-cols-6">
        {KILL_CHAIN.map((phase, i) => {
          const passed = event.phase >= i
          const current = event.phase === i && event.status !== 'NEUTRALIZADO'
          return (
            <div key={phase} className="text-center">
              <div
                className={`mx-auto mb-1.5 h-1.5 w-full rounded-full transition-colors duration-300 ${
                  current
                    ? 'cap-blink bg-[var(--cap-danger)]'
                    : passed
                      ? 'bg-[var(--cap-glow)]'
                      : 'bg-[#0d2038]/10'
                }`}
              />
              <div
                className={`text-[0.72rem] leading-snug ${current ? 'font-bold text-[var(--cap-warn)]' : passed ? 'text-[var(--cap-bright)]' : 'text-[var(--cap-faint)]'}`}
              >
                {phase}
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-lg font-bold text-[var(--cap-bright)]">{event.title}</p>
      <p className="mt-1 text-base leading-relaxed text-[var(--cap-text)]">{event.description}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <span className="cap-badge-soft cap-mono" style={{ '--badge-dot': 'var(--cap-cyan)' } as CSSProperties}>
          <i aria-hidden />
          {event.origin.city} ({event.origin.countryCode})
        </span>
        <span className="cap-badge-soft" style={{ '--badge-dot': 'var(--cap-cyan-soft)' } as CSSProperties}>
          <i aria-hidden />
          alvo: {event.target.org}
        </span>
        <span className="cap-badge-soft" style={{ '--badge-dot': 'var(--cap-glow)' } as CSSProperties}>
          <i aria-hidden />
          contramedida: {event.mitigation}
        </span>
        <span className="cap-badge-soft cap-mono" style={{ '--badge-dot': 'var(--cap-violet)' } as CSSProperties}>
          <i aria-hidden />
          {event.mitre.id} · {event.mitre.name}
        </span>
      </div>

      <div className="mt-4 inline-flex flex-wrap gap-1 self-start rounded-2xl border-2 border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-1">
        {([
          ['perguntas', 'Perguntas de triagem', HelpCircle],
          ['prevenir', 'Como prevenir', ShieldCheck],
          ['agir', 'Como agir', ListChecks],
        ] as const).map(([key, label, Icon]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 text-sm font-bold transition-all duration-150 ${
              tab === key
                ? 'bg-[var(--cap-panel)] text-[var(--cap-bright)] shadow-[0_4px_12px_-6px_rgba(16,49,92,0.55),inset_0_1px_0_rgba(255,255,255,0.9)]'
                : 'text-[var(--cap-dim)] hover:text-[var(--cap-bright)]'
            }`}
            aria-pressed={tab === key}
          >
            <Icon className="h-[18px] w-[18px]" aria-hidden />
            {label}
          </button>
        ))}
      </div>

      <div className="pt-3">
        {tab === 'perguntas' && (
          <ul className="cap-stagger space-y-2">
            {pb.questions.map((qa, i) => (
              <li
                key={i}
                className="cap-list-item flex items-start gap-2.5 rounded-xl border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-3"
              >
                <span className="cap-kbd mt-0.5 shrink-0">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-bold text-[var(--cap-bright)]">{qa.q}</p>
                  <p className="mt-0.5 text-base text-[var(--cap-dim)]">{qa.why}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {tab === 'prevenir' && (
          <ul className="cap-stagger space-y-1.5">
            {pb.prevent.map((p, i) => (
              <li
                key={i}
                className="cap-list-item flex items-start gap-2.5 rounded-xl border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-2.5 text-base text-[var(--cap-text)]"
              >
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: 'rgba(33, 164, 74, 0.12)' }}
                >
                  <ShieldCheck className="h-4 w-4 text-[var(--cap-glow)]" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">{p}</span>
              </li>
            ))}
          </ul>
        )}

        {tab === 'agir' && (
          <ol className="cap-stagger space-y-1.5">
            {pb.actions.map((a, i) => {
              const key = `${event.id}-${i}`
              const isDone = done.has(key)
              return (
                <li
                  key={i}
                  className="cap-list-item flex items-start gap-2.5 rounded-xl border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-2.5"
                >
                  <button
                    onClick={() => toggleDone(key)}
                    className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 transition-all duration-150 ${
                      isDone
                        ? 'border-[var(--cap-glow)] bg-[rgba(33,164,74,0.16)] text-[var(--cap-glow)] shadow-[0_0_12px_rgba(33,164,74,0.25)]'
                        : 'border-[var(--cap-border-strong)] text-transparent hover:border-[var(--cap-cyan)] hover:bg-[rgba(37,105,184,0.08)]'
                    }`}
                    aria-label={`Marcar passo ${i + 1} como executado`}
                    aria-pressed={isDone}
                  >
                    <Check className="h-5 w-5" aria-hidden />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className={`text-base font-bold ${isDone ? 'text-[var(--cap-dim)] line-through' : 'text-[var(--cap-bright)]'}`}>
                      {a.step}
                    </p>
                    <p className="text-base text-[var(--cap-dim)]">{a.detail}</p>
                  </div>
                  {a.planRef && (
                    <button
                      onClick={() => {
                        if (a.planRef) onGoPlan(a.planRef)
                      }}
                      title="Abrir o plano relacionado"
                      className="cap-btn-ghost cap-mono flex min-h-[44px] shrink-0 items-center gap-1 px-3 text-sm"
                    >
                      {a.planRef}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </button>
                  )}
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </div>
  )
}

const SEV_LABEL: Record<Severity, string> = {
  CRITICA: 'Crítica',
  ALTA: 'Alta',
  MEDIA: 'Média',
  BAIXA: 'Baixa',
}

const FILTER_CHIP_ON = {
  background: 'rgba(245, 146, 11, 0.16)',
  borderColor: 'rgba(245, 146, 11, 0.65)',
  color: 'var(--cap-bright)',
  boxShadow: '0 0 12px rgba(245, 146, 11, 0.22)',
  '--badge-dot': 'var(--cap-orange)',
} as CSSProperties

const FILTER_CHIP_OFF = { '--badge-dot': 'rgba(84, 112, 143, 0.4)' } as CSSProperties

export function RadarPanel({ events, stats }: { events: ThreatEvent[]; stats: Stats | null }) {
  const active = useMemo(() => events.filter((e) => e.status !== 'NEUTRALIZADO'), [events])
  const blips = useMemo(
    () =>
      active.map((ev) => {
        let hash = 0
        for (let i = 0; i < ev.id.length; i++) hash = (hash * 31 + ev.id.charCodeAt(i)) % 360
        const angle = (hash * Math.PI) / 180
        const radius = ev.severity === 'CRITICA' ? 18 : ev.severity === 'ALTA' ? 34 : 50
        return {
          ev,
          x: 50 + Math.cos(angle) * radius,
          y: 50 + Math.sin(angle) * radius,
          color: SEVERITY_COLOR[ev.severity],
        }
      }),
    [active]
  )
  const defconDot = !stats
    ? 'rgba(84, 112, 143, 0.4)'
    : stats.defcon <= 2
      ? 'var(--cap-danger)'
      : stats.defcon === 3
        ? 'var(--cap-orange)'
        : 'var(--cap-glow)'
  return (
    <div className="cap-panel p-4">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <span className="cap-eyebrow">Varredura</span>
          <h3 className="cap-heading">Radar de setores</h3>
        </div>
        <span className="cap-badge-soft cap-mono cap-num shrink-0" style={{ '--badge-dot': defconDot } as CSSProperties}>
          <i aria-hidden />
          DEFCON {stats?.defcon ?? '—'}
        </span>
      </div>
      <div className="cap-scanline relative mx-auto aspect-square w-full max-w-[240px] rounded-full">
        <div className="cap-radar absolute inset-0 rounded-full">
          <div className="cap-radar-sweep" aria-hidden />
          {blips.map((b) => (
            <div
              key={b.ev.id}
              className={`cap-blink absolute h-2.5 w-2.5 rounded-full ${b.ev.severity === 'CRITICA' ? 'cap-pulse-ring' : ''}`}
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                background: b.color,
                boxShadow: `0 0 10px ${b.color}`,
                transform: 'translate(-50%, -50%)',
              }}
              title={`${b.ev.title} — ${b.ev.status}`}
            />
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1">
        {(['CRITICA', 'ALTA', 'MEDIA', 'BAIXA'] as const).map((s) => (
          <div key={s} className="cap-list-item flex items-center gap-2 rounded-lg px-1.5 py-1">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ background: SEVERITY_COLOR[s], boxShadow: `0 0 8px ${SEVERITY_COLOR[s]}` }}
              aria-hidden
            />
            <span className="cap-mono text-xs font-bold tracking-wide text-[var(--cap-dim)]">{SEV_LABEL[s]}</span>
          </div>
        ))}
      </div>
      <div className="cap-divider my-3" />
      <p className="text-center text-base text-[var(--cap-dim)]">
        <span className="cap-num font-bold text-[var(--cap-bright)]">{active.length}</span> sinal(is) na área
      </p>
    </div>
  )
}

export function OriginPanel({ stats }: { stats: Stats | null }) {
  const rows = useMemo(() => {
    if (!stats?.byCountry) return []
    return Object.entries(stats.byCountry)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
  }, [stats])
  const max = rows[0]?.[1] ?? 1
  return (
    <div className="cap-panel p-4">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <span className="cap-eyebrow">Origens</span>
          <h3 className="cap-heading">Top origens detectadas</h3>
        </div>
        <span
          className="cap-badge-soft cap-mono cap-num shrink-0"
          style={{ '--badge-dot': 'var(--cap-orange)' } as CSSProperties}
        >
          <i aria-hidden />
          {stats?.eventsTotal ?? 0} eventos
        </span>
      </div>
      <ul className="cap-stagger space-y-2">
        {rows.map(([cc, n], idx) => (
          <li
            key={cc}
            className="cap-list-item flex items-center gap-2 rounded-lg px-1 py-0.5 text-base transition-colors hover:bg-[rgba(143,196,242,0.1)]"
          >
            <span className="cap-kbd w-9 shrink-0">{idx + 1}</span>
            <span className="cap-mono w-9 shrink-0 font-bold text-[var(--cap-bright)]">{cc}</span>
            <div className="cap-xpbar h-2.5 flex-1">
              <i
                style={{
                  width: `${(n / max) * 100}%`,
                  background: 'linear-gradient(90deg, rgba(47,127,209,0.45), #2f7fd1)',
                }}
              />
            </div>
            <span className="cap-mono cap-num w-16 text-right text-base text-[var(--cap-dim)]">{n.toLocaleString('pt-BR')}</span>
          </li>
        ))}
        {rows.length === 0 && (
          <li className="cap-fade-in flex flex-col items-center gap-2 py-8 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] shadow-[inset_0_2px_8px_rgba(16,49,92,0.07)]">
              <Globe2 className="h-6 w-6 text-[var(--cap-faint)]" aria-hidden />
            </span>
            <p className="text-base font-bold text-[var(--cap-dim)]">Sem dados de origem ainda</p>
            <p className="text-sm text-[var(--cap-faint)]">As detecções aparecem aqui assim que o motor reportar.</p>
          </li>
        )}
      </ul>
    </div>
  )
}

const DEVICE_DOT: Record<Device['status'], string> = {
  SEGURO: 'var(--cap-glow)',
  ALERTA: 'var(--cap-yellow)',
  ISOLADO: 'var(--cap-danger)',
}

export function FleetMini({ devices }: { devices: Device[] }) {
  const iso = devices.filter((d) => d.status === 'ISOLADO').length
  const alert = devices.filter((d) => d.status === 'ALERTA').length
  const seguro = devices.filter((d) => d.status === 'SEGURO').length
  return (
    <div className="cap-panel p-4">
      <div className="mb-3">
        <span className="cap-eyebrow">Frota</span>
        <h3 className="cap-heading">Frota monitorada</h3>
      </div>
      <div className="cap-stagger grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-2">
          <div
            key={seguro}
            className="cap-stat-num cap-num cap-num-pop text-2xl leading-none"
            style={{ color: 'var(--cap-glow)' }}
          >
            {seguro}
          </div>
          <div className="cap-mono mt-1 text-xs uppercase tracking-wider text-[var(--cap-dim)]">Seguras</div>
        </div>
        <div className="rounded-xl border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-2">
          <div
            key={alert}
            className="cap-stat-num cap-num cap-num-pop text-2xl leading-none"
            style={{ color: alert ? 'var(--cap-warn)' : 'var(--cap-faint)' }}
          >
            {alert}
          </div>
          <div className="cap-mono mt-1 text-xs uppercase tracking-wider text-[var(--cap-dim)]">Em alerta</div>
        </div>
        <div className="rounded-xl border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-2">
          <div
            key={iso}
            className="cap-stat-num cap-num cap-num-pop text-2xl leading-none"
            style={{ color: iso ? 'var(--cap-danger)' : 'var(--cap-faint)' }}
          >
            {iso}
          </div>
          <div className="cap-mono mt-1 text-xs uppercase tracking-wider text-[var(--cap-dim)]">Isoladas</div>
        </div>
      </div>
      <div className="cap-divider my-3" />
      <div className="cap-mono mb-1.5 flex items-center justify-between text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[var(--cap-faint)]">
        <span>endpoints</span>
        <span className="cap-num">{devices.length}</span>
      </div>
      <div className="cap-scroll-slim max-h-[176px] min-h-0 overflow-y-auto pr-1">
        <ul className="cap-stagger space-y-1" aria-label="Dispositivos monitorados">
          {devices.map((d) => (
            <li
              key={d.id}
              className="cap-list-item flex items-center gap-2 rounded-lg px-1 py-1 transition-colors hover:bg-[rgba(143,196,242,0.1)]"
            >
              <span
                className="cap-badge-soft min-w-0 flex-1"
                style={{ '--badge-dot': DEVICE_DOT[d.status] } as CSSProperties}
              >
                <i aria-hidden />
                <span className="truncate">{d.name}</span>
              </span>
              <span className="cap-mono cap-num shrink-0 text-xs font-bold text-[var(--cap-dim)]">
                risco {d.threatScore}
              </span>
            </li>
          ))}
          {devices.length === 0 && (
            <li className="cap-fade-in flex flex-col items-center gap-2 py-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--cap-border)] bg-[var(--cap-panel-raised)] shadow-[inset_0_2px_8px_rgba(16,49,92,0.07)]">
                <MonitorSmartphone className="h-6 w-6 text-[var(--cap-faint)]" aria-hidden />
              </span>
              <p className="text-base font-bold text-[var(--cap-dim)]">Sem dispositivos na frota</p>
              <p className="text-sm text-[var(--cap-faint)]">Os endpoints aparecem aqui assim que o agente conectar.</p>
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
