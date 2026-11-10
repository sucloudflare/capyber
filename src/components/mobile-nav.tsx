'use client'

// CAPYBER — Navegação mobile (OPÇÃO PRINCIPAL de menu no celular):
// · Barra inferior fixa com os 5 destinos principais + botão "Mais".
// · "Mais" abre uma gaveta (bottom sheet) com TODAS as visões em cartões
//   grandes de 60px+ — alvos fáceis para o polegar (padrão mobile nativo).
// · Segue o mesmo roteamento por hash do menu do topo (deep links e botão
//   voltar do navegador continuam funcionando).
// · Respeita a safe area do iPhone (env(safe-area-inset-bottom)), dá
//   micro-feedback tátil (vibrate) e anima o selo da aba ativa.
// · No desktop (lg+) nada muda: o menu completo continua no topo.

import { useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutGrid, Lock, Sparkles } from 'lucide-react'
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { SIDE_NAV, type View } from '@/components/overview'
import { cn } from '@/lib/utils'

/** Destinos de 1 toque na barra. Os demais ficam na gaveta "Mais". */
const PRIMARY: View[] = ['projeto', 'trilha', 'comando', 'osint', 'legado']

/** Micro-feedback tátil (Android/Chrome; iOS ignora — falha em silêncio). */
function buzz(): void {
  try {
    navigator.vibrate?.(8)
  } catch {
    /* sem vibração disponível */
  }
}

/** Navega pelo mesmo canal de hash do menu do topo (deep links + botão voltar).
 *  Fora do escopo do componente: mutação de global só em função de módulo. */
function setHash(id: View): void {
  window.location.hash = id
}

export function MobileBottomNav({
  view,
  legacyUnlocked,
}: {
  view: View
  legacyUnlocked: boolean
}) {
  const [sheetOpen, setSheetOpen] = useState(false)

  const go = (id: View): void => {
    buzz()
    setHash(id)
    setSheetOpen(false)
  }

  const primary = PRIMARY.map((id) => SIDE_NAV.find((n) => n.id === id)).filter(
    (n): n is (typeof SIDE_NAV)[number] => Boolean(n),
  )

  return (
    <>
      {/* ===== barra inferior fixa (só < lg) ===== */}
      <nav
        aria-label="Navegação mobile"
        className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[var(--cap-border)] bg-[#f4f9ff]/92 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(13,32,56,0.16)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-[560px] grid-cols-6">
          {primary.map((n) => {
            const active = view === n.id
            const locked = n.id === 'legado' && !legacyUnlocked
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => go(n.id)}
                aria-current={active ? 'page' : undefined}
                aria-label={n.label}
                data-tut={`mnav-${n.id}`}
                className="relative flex min-h-[58px] flex-col items-center justify-center gap-0.5 px-0.5 pt-1.5 active:scale-95"
              >
                {active && (
                  <motion.span
                    layoutId="cap-mnav-pill"
                    transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                    aria-hidden
                    className="absolute inset-x-1 top-1 bottom-1.5 rounded-xl bg-gradient-to-b from-[#d6ebff] to-[#b2d8fa] shadow-[0_0_0_2px_rgba(93,155,216,0.5),0_3px_10px_rgba(47,127,209,0.28)]"
                  />
                )}
                <span className={cn('relative z-[1] flex h-6 items-center justify-center', active ? 'text-[#0d4b8f]' : 'text-[var(--cap-dim)]')}>
                  <n.icon className="h-[21px] w-[21px]" aria-hidden />
                  {locked && (
                    <span className="absolute -right-1.5 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#10315c]/80 text-[#ffb020]">
                      <Lock className="h-2 w-2" aria-hidden />
                    </span>
                  )}
                </span>
                <span
                  className={cn(
                    'relative z-[1] max-w-full truncate px-0.5 text-[0.62rem] font-bold leading-tight',
                    active ? 'text-[#0d4b8f]' : 'text-[var(--cap-dim)]',
                  )}
                >
                  {n.id === 'ctf' ? 'CTF' : n.label}
                </span>
              </button>
            )
          })}

          {/* botão "Mais" — abre a gaveta com TODAS as visões */}
          <button
            type="button"
            onClick={() => {
              buzz()
              setSheetOpen(true)
            }}
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            aria-label="Mais seções"
            data-tut="mnav-more"
            className="relative flex min-h-[58px] flex-col items-center justify-center gap-0.5 px-0.5 pt-1.5 active:scale-95"
          >
            <span className="flex h-6 items-center justify-center text-[var(--cap-dim)]">
              <LayoutGrid className="h-[21px] w-[21px]" aria-hidden />
            </span>
            <span className="text-[0.62rem] font-bold leading-tight text-[var(--cap-dim)]">Mais</span>
          </button>
        </div>
      </nav>

      {/* ===== gaveta "Mais": todas as visões em cartões grandes ===== */}
      <Drawer open={sheetOpen} onOpenChange={setSheetOpen}>
        <DrawerContent className="bg-[#f4f9ff]">
          <DrawerHeader className="pb-1 pt-2 text-left">
            <DrawerTitle className="cap-heading flex items-center gap-2 text-[1.05rem]">
              <LayoutGrid className="h-[18px] w-[18px] text-[var(--cap-cyan)]" aria-hidden />
              Todas as seções
            </DrawerTitle>
            <DrawerDescription className="text-[0.8rem]">
              Toque para navegar · a seção atual fica destacada
            </DrawerDescription>
          </DrawerHeader>
          <div className="cap-scroll-slim max-h-[62vh] overflow-y-auto px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <div className="grid grid-cols-3 gap-2">
              {SIDE_NAV.map((n, i) => {
                const active = view === n.id
                const locked = n.id === 'legado' && !legacyUnlocked
                return (
                  <motion.button
                    key={n.id}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03, type: 'spring', stiffness: 380, damping: 30 }}
                    whileTap={{ scale: 0.93 }}
                    onClick={() => go(n.id)}
                    aria-current={active ? 'page' : undefined}
                    data-tut={`msheet-${n.id}`}
                    className={cn(
                      'relative flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-xl border-2 p-2 text-center transition-colors',
                      active
                        ? 'border-[var(--cap-cyan)] bg-[#d6ebff]/80 shadow-[0_0_0_2px_rgba(93,155,216,0.35)]'
                        : 'border-[var(--cap-border)] bg-white/75 active:bg-[#e3f0ff]',
                    )}
                  >
                    <span className="relative flex items-center justify-center">
                      <n.icon
                        className={cn('h-6 w-6', active ? 'text-[#0d4b8f]' : 'text-[#2569b8]')}
                        aria-hidden
                      />
                      {locked && (
                        <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#10315c]/80 text-[#ffb020]">
                          <Lock className="h-2.5 w-2.5" aria-hidden />
                        </span>
                      )}
                      {n.id === 'legado' && legacyUnlocked && (
                        <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#21a44a] text-white">
                          <Sparkles className="h-2.5 w-2.5" aria-hidden />
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        'text-[0.72rem] font-extrabold leading-tight',
                        active ? 'text-[#0d4b8f]' : 'text-[var(--cap-bright)]',
                      )}
                    >
                      {n.label}
                    </span>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  )
}

export default MobileBottomNav
