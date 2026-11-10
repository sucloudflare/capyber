'use client'

// CAPYBER — Modo "Tela Livre" (OPCIONAL, nunca forçado):
// · Botão no header minimiza o menu do topo para ganhar espaço vertical.
// · Estado persistido (localStorage) e aplicado pós-mount (sem mismatch).
// · Tecla M e a paleta Ctrl+K também alternam.
// · Aviso recorrente e gentil ("não consegue ver bem? minimize o menu")
//   nas visões densas e quando a página rola fundo — some sozinho, tem
//   cooldown e NUNCA reaparece enquanto o menu já estiver minimizado.

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowDownFromLine, ArrowUpToLine, Lightbulb, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useToast } from '@/hooks/use-toast'
import type { View } from '@/components/overview'

const MENU_MIN_KEY = 'capy_menu_min'
const HINT_COOL_KEY = 'capy_menu_hint_cool'

/** Visões densas (3D, grafos, leitura longa) onde cada pixel de tela conta. */
const HEAVY_VIEWS: View[] = ['comando', 'osint', 'trilha', 'livro', 'pergaminho', 'ctf', 'stealth', 'celular', 'legado']

const MIN_INTERVAL_MS = 60_000 // intervalo mínimo entre dois avisos automáticos
const AUTO_HIDE_MS = 9_000 // o aviso some sozinho em 9s
const AUTO_HIDE_COOL_MS = 4 * 60_000 // após sumir sozinho, pausa de 4 min
const DISMISS_COOL_MS = 10 * 60_000 // X → silêncio por 10 min
const MINIMIZE_COOL_MS = 3 * 60_000 // ao minimizar, não insiste logo em seguida

/** Media query SSR-safe local (o aviso só faz sentido onde há menu do topo). */
function useIsCompact(): boolean {
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const update = (): void => setCompact(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return compact
}

function readCool(): number {
  try {
    return Number(localStorage.getItem(HINT_COOL_KEY)) || 0
  } catch {
    return 0
  }
}

function writeCool(ms: number): void {
  try {
    localStorage.setItem(HINT_COOL_KEY, String(ms))
  } catch {
    /* modo privado */
  }
}

/** Estado persistido do menu minimizado (aplicado pós-mount, sem mismatch de hidratação). */
export function useMenuMin() {
  const [menuMin, setMenuMinState] = useState(false)
  const ref = useRef(false)

  useEffect(() => {
    // restaura pós-mount (evita mismatch de hidratação); via timeout para
    // não violar a regra de setState síncrono dentro do corpo do efeito
    const t = setTimeout(() => {
      let v = false
      try {
        v = localStorage.getItem(MENU_MIN_KEY) === '1'
      } catch {
        /* modo privado */
      }
      ref.current = v
      setMenuMinState(v)
    }, 0)
    return () => clearTimeout(t)
  }, [])

  const setMenuMin = useCallback((v: boolean) => {
    ref.current = v
    setMenuMinState(v)
    try {
      localStorage.setItem(MENU_MIN_KEY, v ? '1' : '0')
    } catch {
      /* modo privado */
    }
    // reavalia offsets dependentes da altura do header (ex.: busca sticky do OSINT)
    window.dispatchEvent(new Event('resize'))
  }, [])

  const toggleMenuMin = useCallback(() => setMenuMin(!ref.current), [setMenuMin])

  return { menuMin, setMenuMin, toggleMenuMin }
}

/** Botão de alternância do header — visível nos DOIS estados (nunca prende o operador). */
export function MenuMinButton({
  min,
  onToggle,
  className = '',
}: {
  min: boolean
  onToggle: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={min}
      data-tut="menu-min"
      title={min ? 'Mostrar o menu (M)' : 'Minimizar o menu e ganhar tela (M)'}
      className={`cap-btn-ghost min-h-[36px] items-center gap-1.5 px-2.5 text-base font-bold ${className}`}
    >
      {min ? (
        <ArrowDownFromLine className="h-4 w-4" aria-hidden />
      ) : (
        <ArrowUpToLine className="h-4 w-4" aria-hidden />
      )}
      <span className="hidden sm:inline">{min ? 'Mostrar menu' : 'Minimizar'}</span>
    </button>
  )
}

/**
 * Aviso flutuante "não consegue ver bem? minimize o menu".
 * Aparece ao entrar em visões densas e quando a página rola fundo;
 * some sozinho, tem cooldown e respeita a escolha do operador.
 */
export function MenuHint({
  view,
  menuMin,
  onMinimize,
}: {
  view: View
  menuMin: boolean
  onMinimize: () => void
}) {
  const { toast } = useToast()
  const [show, setShow] = useState(false)
  const [top, setTop] = useState(72)
  const [portalHost, setPortalHost] = useState<HTMLElement | null>(null)
  const lastShow = useRef(0)
  const menuMinRef = useRef(menuMin)
  const isCompact = useIsCompact()
  useEffect(() => {
    menuMinRef.current = menuMin
  }, [menuMin])

  // resolve o host do portal só no cliente (à prova de SSR/HMR)
  useEffect(() => {
    const t = setTimeout(() => setPortalHost(document.body), 0)
    return () => clearTimeout(t)
  }, [])

  // encosta o aviso logo abaixo do header real (que quebra linha no mobile)
  useEffect(() => {
    const update = (): void => {
      const h = document.querySelector('header')
      if (h) setTop(Math.min(h.getBoundingClientRect().bottom + 10, window.innerHeight - 120))
    }
    update()
    const t = setTimeout(update, 400)
    window.addEventListener('resize', update)
    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', update)
    }
  }, [])

  const maybeShow = useCallback((): void => {
    if (menuMinRef.current) return // menu já minimizado: o aviso não tem função
    const now = Date.now()
    if (now < readCool() || now - lastShow.current < MIN_INTERVAL_MS) return
    lastShow.current = now
    setShow(true)
  }, [])
  // avisa ao entrar em visões densas (o menu grande rouba tela delas)
  useEffect(() => {
    if (menuMin || !HEAVY_VIEWS.includes(view)) return
    const t = setTimeout(maybeShow, 1400)
    return () => clearTimeout(t)
  }, [view, menuMin, maybeShow])

  // avisa também quando o conteúdo rola fundo (header sticky come espaço)
  useEffect(() => {
    const onScroll = (): void => {
      if (window.scrollY > 900) maybeShow()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [maybeShow])

  // some sozinho depois de alguns segundos
  useEffect(() => {
    if (!show) return
    const t = setTimeout(() => {
      setShow(false)
      writeCool(Date.now() + AUTO_HIDE_COOL_MS)
    }, AUTO_HIDE_MS)
    return () => clearTimeout(t)
  }, [show])

  // menu já minimizado → o aviso perdeu a graça (limpa no tick seguinte)
  useEffect(() => {
    if (!menuMin) return
    const t = setTimeout(() => setShow(false), 0)
    return () => clearTimeout(t)
  }, [menuMin])

  const minimizeNow = (): void => {
    setShow(false)
    writeCool(Date.now() + MINIMIZE_COOL_MS)
    onMinimize()
    toast({
      title: 'Menu minimizado — tela livre!',
      description: 'Volte quando quiser: botão “Mostrar menu” no topo (ou tecla M).',
      duration: 5000,
    })
  }

  const dismiss = (): void => {
    setShow(false)
    writeCool(Date.now() + DISMISS_COOL_MS)
  }

  // no celular o menu do topo já é minimalista (navegação fica na barra
  // inferior) — o aviso de "minimizar o menu" só existe em telas maiores
  useEffect(() => {
    if (!isCompact) return
    const t = setTimeout(() => setShow(false), 0)
    return () => clearTimeout(t)
  }, [isCompact])

  if (!show || menuMin || !portalHost) return null

  return createPortal(
    <div className="pointer-events-none fixed left-1/2 z-[95] -translate-x-1/2" style={{ top }}>
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        role="status"
        aria-live="polite"
        className="pointer-events-auto flex max-w-[min(92vw,600px)] items-center gap-2.5 rounded-2xl border-2 border-[#f5920b]/55 bg-[#fff8ec]/95 py-2 pl-3.5 pr-1.5 shadow-[0_10px_34px_rgba(16,49,92,0.30)] backdrop-blur"
      >
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--cap-orange)]/18 text-[var(--cap-orange-deep)]"
          aria-hidden
        >
          <Lightbulb className="h-[18px] w-[18px]" aria-hidden />
        </span>
        <p className="text-[0.88rem] font-semibold leading-snug text-[var(--cap-bright)]">
          Não está conseguindo ver bem?{' '}
          <strong className="font-extrabold text-[var(--cap-orange-deep)]">Minimize o menu</strong>{' '}
          para ganhar mais espaço de tela.
        </p>
        <button
          type="button"
          onClick={minimizeNow}
          className="cap-btn-primary ml-1 inline-flex h-9 shrink-0 items-center gap-1 px-3 text-[0.85rem] font-extrabold"
          data-tut="menu-min-hint"
        >
          <ArrowUpToLine className="h-4 w-4" aria-hidden />
          Minimizar
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dispensar este aviso por 10 minutos"
          title="Dispensar por 10 min"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--cap-dim)] transition-colors hover:bg-[var(--cap-orange)]/12 hover:text-[var(--cap-bright)]"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </motion.div>
    </div>,
    portalHost,
  )
}