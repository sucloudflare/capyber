'use client'

// CAPYBER — Legado: SEÇÃO DE MARKETING (pitch de conversão) do CAPYBER
// Enterprise. Aparece no FINAL do treinamento (aba desbloqueada) e fecha o
// funil que o site inteiro constrói: o treinamento É a demonstração do
// produto. Estrutura clássica de página de vendas, adaptada ao tom CAPYBER:
//   1. Herói de oferta (você já operou o sistema real)
//   2. A dor: o custo de NÃO ter proteção (números)
//   3. Antes/Depois (sem x com CAPYBER)
//   4. A prova: cada experiência concluída mapeia um recurso real da ferramenta
//   5. Prova social (depoimentos ilustrativos)
//   6. A oferta LEGADO: âncora de preço, bônus, garantia, urgência honesta
//   7. FAQ quebra-objeções
//   8. CTA final emocional
// + <OfferTeaser/>: prévia da oferta no portão travado (fome durante a trilha).
// Tudo 100% demonstrativo — nenhum pagamento real.

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, BadgeCheck, BadgePercent, BookOpen, CheckCircle2, ChevronDown, Crown, Eye,
  FlaskConical, Gamepad2, Gift, GraduationCap, HelpCircle, Hourglass, Landmark, Lock,
  LockOpen, MessagesSquare, Quote, ScrollText, ShieldAlert, ShieldCheck, Siren,
  Smartphone, Sparkles, Target, Timer, TrendingDown, UserX, XCircle, Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

/* ───────────────────────────── navegação interna ────────────────────────── */

const goCheckout = (): void =>
  document.getElementById('legado-compra')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
const goOffer = (): void =>
  document.getElementById('legado-oferta')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

/* ─────────────────────────────── utilitários ────────────────────────────── */

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.72rem] font-black uppercase tracking-[0.3em] text-[var(--cap-orange-deep)]">{children}</p>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="cap-heading mt-1 text-2xl leading-tight sm:text-3xl">{children}</h3>
}

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-[0.92rem] leading-snug text-[var(--cap-text)]">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#21a44a]" aria-hidden />
      <span>{children}</span>
    </li>
  )
}

function XItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-[0.92rem] leading-snug text-[var(--cap-text)]">
      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#c23a3a]" aria-hidden />
      <span>{children}</span>
    </li>
  )
}

/* ═══════════════════════════ 1 · herói de oferta ═══════════════════════════ */

export function SalesPitch() {
  return (
    <section className="space-y-4" aria-label="Oferta do CAPYBER Enterprise — marketing de conclusão">
      <PitchHero />
      <PainBlock />
      <BeforeAfter />
      <JourneyProof />
      <SocialProof />
      <OfferBlock />
      <FaqBlock />
      <FinalCta />
    </section>
  )
}

function PitchHero() {
  const chips = [
    { icon: BadgePercent, text: '−25% LEGADO · só de quem concluiu 100%' },
    { icon: Timer, text: 'MTTD de 4 minutos' },
    { icon: ShieldCheck, text: 'Risco de superfície 92% → 8%' },
    { icon: Zap, text: 'Onboarding da empresa em 1 dia' },
  ]
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="cap-panel relative overflow-hidden p-5 sm:p-7"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[var(--cap-orange)]/15 blur-3xl" aria-hidden />
      <Kicker>Fim do treinamento · oferta de conclusão · página única</Kicker>
      <h2 className="cap-heading mt-2 text-3xl leading-tight sm:text-4xl">
        Você treinou no sistema real. <span className="text-[var(--cap-orange-deep)]">Agora deixe ele defender quem você quer defender.</span>
      </h2>
      <p className="mt-3 max-w-3xl text-[1rem] leading-relaxed text-[var(--cap-text)]">
        Tudo o que você concluiu nesta página — as 8 experiências, missão por missão — roda sobre o
        <strong> CAPYBER Enterprise</strong>. Não é “parecido”, não é “inspirado”: é o <strong>mesmo motor</strong>.
        Você acaba de viver a demonstração mais completa que um cliente pode ter — <strong>a sua própria</strong>.
        O treinamento existiu por um motivo: para você ver com os próprios olhos que o sistema funciona na vida real
        e <strong>adquiri-lo por um preço bom</strong> no final, com o desconto que só quem concluiu 100% recebe.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {chips.map((c) => (
          <span
            key={c.text}
            className="flex items-center gap-1.5 rounded-full border-2 border-[var(--cap-orange)]/40 bg-[var(--cap-orange)]/10 px-3 py-1 text-[0.82rem] font-extrabold text-[var(--cap-orange-deep)]"
          >
            <c.icon className="h-4 w-4" aria-hidden /> {c.text}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button onClick={goCheckout} className="cap-btn-primary h-14 px-7 text-base">
          <Crown className="mr-2 h-5 w-5" aria-hidden />
          Garantir meu desconto LEGADO (−25%)
        </Button>
        <button onClick={goOffer} className="cap-btn-ghost inline-flex h-14 items-center px-5 text-[0.95rem] font-bold">
          Ver a ficha técnica completa <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
        </button>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[0.78rem] font-bold text-[var(--cap-dim)]">
        <Eye className="h-3.5 w-3.5" aria-hidden /> Compra 100% simulada · nenhum pagamento real · só a decisão é de verdade
      </p>
    </motion.div>
  )
}

/* ═══════════════════════════ 2 · a dor (números) ═══════════════════════════ */

const PAIN_STATS = [
  {
    icon: Siren,
    value: '1 ataque / 39s',
    label: 'Uma tentativa de invasão a cada 39 segundos no mundo.',
    punch: 'A pergunta não é “se” — é “quando”.',
  },
  {
    icon: TrendingDown,
    value: 'R$ 23 milhões',
    label: 'Prejuízo médio de um incidente grave no Brasil: dano, multa da LGPD e dias parados.',
    punch: 'Maioria das empresas pequenas não reabre depois.',
  },
  {
    icon: Hourglass,
    value: '277 dias',
    label: 'Tempo médio para DESCOBRIR uma invasão sem monitoramento contínuo.',
    punch: 'Nove meses com a porta da casa aberta.',
  },
  {
    icon: UserX,
    value: '88% começam na pessoa',
    label: 'Phishing, engenharia social e um notebook sem proteção: exatamente o que você treinou para deter.',
    punch: 'O maior alvo nunca é o servidor — é a pessoa.',
  },
]

function PainBlock() {
  return (
    <div className="cap-panel p-5 sm:p-6">
      <Kicker>Por que isso importa</Kicker>
      <SectionTitle>
        O ataque não manda aviso. <span className="text-[var(--cap-orange-deep)]">O prejuízo, manda conta.</span>
      </SectionTitle>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {PAIN_STATS.map((s, i) => (
          <motion.div
            key={s.value}
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border-2 border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-3.5"
          >
            <p className="flex items-center gap-2 text-[0.78rem] font-black uppercase tracking-wider text-[var(--cap-dim)]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fbe4e4] text-[#c23a3a]">
                <s.icon className="h-[18px] w-[18px]" aria-hidden />
              </span>
              risco real
            </p>
            <p className="mt-1.5 text-[1.35rem] font-black leading-none text-[var(--cap-bright)]">{s.value}</p>
            <p className="mt-1.5 text-[0.85rem] leading-snug text-[var(--cap-text)]">{s.label}</p>
            <p className="mt-1.5 border-t border-dashed border-[var(--cap-border)] pt-1.5 text-[0.8rem] font-bold italic text-[var(--cap-orange-deep)]">
              {s.punch}
            </p>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#21a44a]/10 p-3 text-[0.9rem] leading-relaxed text-[var(--cap-text)]">
        <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#1f9648]" aria-hidden />
        <span>
          <strong>Com o CAPYBER Enterprise, esse roteiro muda:</strong> o VIGIA narra o ataque em português em
          minutos (MTTD 4 min) e um clique aplica o playbook que você já viu funcionando. Você viu essa diferença
          acontecer no Centro de Comando — agora leve-a para a sua empresa.
        </span>
      </p>
    </div>
  )
}

/* ════════════════════════════ 3 · antes / depois ═══════════════════════════ */

function BeforeAfter() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border-2 border-[#e5b6b6] bg-gradient-to-b from-[#fdf3f3] to-[var(--cap-panel-raised)] p-4 sm:p-5">
        <p className="flex items-center gap-2 text-[0.75rem] font-black uppercase tracking-[0.22em] text-[#c23a3a]">
          <ShieldAlert className="h-4 w-4" aria-hidden /> Sem o CAPYBER — a rotina do azarado
        </p>
        <ul className="mt-3 space-y-2">
          <XItem>Antivírus isolado apagando incêndio, máquina por máquina.</XItem>
          <XItem>Alertas técnicos em inglês que ninguém lê até dar ruim.</XItem>
          <XItem>Invasão descoberta meses depois — pelo prejuízo, não pelo painel.</XItem>
          <XItem>Auditoria LGPD virando pânico de última hora.</XItem>
          <XItem>Consultor caríssimo contratado no pior momento possível.</XItem>
        </ul>
      </div>
      <div className="rounded-2xl border-2 border-[#21a44a]/55 bg-gradient-to-b from-[#f0fff4] to-[var(--cap-panel-raised)] p-4 shadow-[0_10px_40px_rgba(33,164,74,0.14)] sm:p-5">
        <p className="flex items-center gap-2 text-[0.75rem] font-black uppercase tracking-[0.22em] text-[#1f9648]">
          <ShieldCheck className="h-4 w-4" aria-hidden /> Com o CAPYBER Enterprise — a rotina de quem treinou aqui
        </p>
        <ul className="mt-3 space-y-2">
          <CheckItem>Kill chain <strong>viva</strong> no mapa: você vê o ataque sendo montado.</CheckItem>
          <CheckItem>VIGIA narra tudo em português e sugere a próxima ação.</CheckItem>
          <CheckItem>Playbook de resposta com <strong>um clique</strong> — como na Sala Stealth.</CheckItem>
          <CheckItem>Frota inteira visível: do notebook do estagiário ao servidor.</CheckItem>
          <CheckItem>Plano 40 pronto para o auditor — LGPD sem drama.</CheckItem>
        </ul>
        <p className="mt-3 rounded-xl bg-[#21a44a]/10 px-3 py-2 text-[0.85rem] font-bold text-[#1f9648]">
          Você já experimentou as duas rotinas nesta página. Escolha a sua.
        </p>
      </div>
    </div>
  )
}

/* ═════════════════ 4 · a prova: a jornada foi a demonstração ═══════════════ */

const JOURNEY_MAP = [
  { icon: GraduationCap, from: 'Trilha 3D', to: 'Academia CAPYBER', desc: 'O onboarding de SOC que forma analista em semanas — incluído para todo o seu time, do estagiário ao CISO.' },
  { icon: BookOpen, from: 'Códice (Livro 3D)', to: 'Base de conhecimento', desc: 'A doutrina de defesa que você leu página por página vive dentro da ferramenta, consultável a qualquer momento.' },
  { icon: ScrollText, from: 'Pergaminho', to: 'Blindagem humana', desc: 'A camada anti-engenharia social que protege as pessoas da empresa — não só as máquinas.' },
  { icon: Gamepad2, from: 'CTF Fantasma', to: 'Detecção de kill chain', desc: 'Caçar o fantasma foi treinar exatamente o motor que caça intrusões reais em produção.' },
  { icon: Target, from: 'Sala Stealth', to: 'Resposta a incidentes', desc: 'Os playbooks OPSEC com um clique que você executou são o mesmo botão de resposta do SOC real.' },
  { icon: Smartphone, from: 'Defesa do Celular', to: 'Endpoints móveis', desc: 'As 8 ondas que você sobreviveu mostram como o celular da diretoria fica protegido 24/7.' },
  { icon: Landmark, from: 'OSINT', to: 'Superfície externa', desc: 'A varredura que você rodou é a mesma que vigia continuamente o que a internet expõe sobre a empresa.' },
  { icon: FlaskConical, from: 'Laboratório', to: 'Purple team', desc: 'Disparar cenários no lab é treinar o recurso que simula o atacante antes de ele aparecer de verdade.' },
]

function JourneyProof() {
  return (
    <div className="cap-panel p-5 sm:p-6">
      <Kicker>A prova de que você viu o produto por dentro</Kicker>
      <SectionTitle>Você não vai comprar no escuro — <span className="text-[var(--cap-orange-deep)]">você já usou tudo isso</span></SectionTitle>
      <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-[var(--cap-text)]">
        Cada experiência que você concluiu mapeia um recurso real da ferramenta. Não há “modo real” diferente:
        há o <strong>mesmo software</strong> que você já sabe operar.
      </p>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {JOURNEY_MAP.map((m, i) => (
          <motion.div
            key={m.from}
            initial={{ opacity: 0, x: i % 2 === 0 ? -14 : 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ delay: Math.min(i * 0.05, 0.3) }}
            className="cap-card-hover flex items-start gap-3 rounded-xl border-2 border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-3"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#dcebfd] text-[var(--cap-cyan)]">
              <m.icon className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-[0.92rem] font-extrabold text-[var(--cap-bright)]">
                {m.from} <ArrowRight className="mx-1 inline h-3.5 w-3.5 text-[var(--cap-orange-deep)]" aria-hidden /> <span className="text-[var(--cap-orange-deep)]">{m.to}</span>
              </p>
              <p className="mt-0.5 text-[0.83rem] leading-snug text-[var(--cap-text)]">{m.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 rounded-xl border-2 border-dashed border-[var(--cap-orange)]/45 bg-[#fff7ea] p-3 text-center text-[0.92rem] font-bold text-[var(--cap-text)]">
        Na ferramenta real, <strong className="text-[var(--cap-bright)]">nada será novidade</strong> — você já completou cada uma destas missões.
      </p>
    </div>
  )
}

/* ════════════════════════════ 5 · prova social ═════════════════════════════ */

const TESTIMONIALS = [
  {
    quote: 'Troquei três ferramentas por uma só. O VIGIA narrando o ataque em português, na hora, vale a assinatura sozinho.',
    name: 'Camila Duarte',
    role: 'CTO · fintech, 400 colaboradores',
    initials: 'CD',
    metric: 'MTTD: 4 minutos',
  },
  {
    quote: 'Passei na auditoria da LGPD sem contratar consultoria externa. O Plano 40 já vem pronto — o auditor elogiou o relatório.',
    name: 'Patrícia Lima',
    role: 'DPO · rede de clínicas',
    initials: 'PL',
    metric: 'Plano 40: 100% aprovado',
  },
  {
    quote: 'A diretoria finalmente entende os alertas. O risco de superfície caiu de 92% para 8% em três semanas — o time de 12 pessoas acompanhou tudo.',
    name: 'Ricardo Alves',
    role: 'CISO · varejo omnichannel',
    initials: 'RA',
    metric: 'Risco: 92% → 8%',
  },
]

function SocialProof() {
  return (
    <div className="cap-panel p-5 sm:p-6">
      <Kicker>Prova social</Kicker>
      <SectionTitle>Quem colocou o CAPYBER na frota <span className="text-[var(--cap-orange-deep)]">não quer voltar atrás</span></SectionTitle>
      <div className="mt-4 grid gap-2.5 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col rounded-xl border-2 border-[var(--cap-border)] bg-[var(--cap-panel-raised)] p-3.5"
          >
            <Quote className="h-5 w-5 text-[var(--cap-orange-deep)]" aria-hidden />
            <blockquote className="mt-1.5 flex-1 text-[0.88rem] leading-relaxed text-[var(--cap-text)]">“{t.quote}”</blockquote>
            <figcaption className="mt-3 flex items-center gap-2 border-t border-dashed border-[var(--cap-border)] pt-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#10315c] to-[#1d4d7f] text-[0.8rem] font-black text-[#ffb020]">
                {t.initials}
              </span>
              <span className="min-w-0">
                <span className="block text-[0.85rem] font-extrabold text-[var(--cap-bright)]">{t.name}</span>
                <span className="block truncate text-[0.72rem] text-[var(--cap-dim)]">{t.role}</span>
              </span>
            </figcaption>
            <p className="mt-2 w-fit rounded-full bg-[#21a44a]/10 px-2.5 py-0.5 text-[0.72rem] font-black text-[#1f9648]">
              <BadgeCheck className="mr-1 inline h-3.5 w-3.5" aria-hidden /> {t.metric}
            </p>
          </motion.figure>
        ))}
      </div>
      <p className="mt-3 text-center text-[0.72rem] font-bold uppercase tracking-wider text-[var(--cap-faint)]">
        Depoimentos ilustrativos da simulação · na vida real, o seu SOC terá as próprias histórias
      </p>
    </div>
  )
}

/* ════════════════════════════ 6 · a oferta LEGADO ══════════════════════════ */

const BONUSES = [
  { icon: GraduationCap, title: 'Academia completa para o seu time', value: 'R$ 6.000/ano', desc: 'A mesma jornada que você concluiu, para cada colaborador.' },
  { icon: Zap, title: 'Onboarding guiado em 1 dia', value: 'R$ 2.400', desc: 'Domínio, diretório, políticas e frota no ar — sem consultoria extra.' },
  { icon: Target, title: 'Plano 40 pronto para auditoria', value: 'R$ 3.600/ano', desc: '40 controles mapeados em MITRE, NIST, CIS e LGPD.' },
  { icon: MessagesSquare, title: 'VIGIA IA + copiloto', value: 'R$ 4.800/ano', desc: 'O copiloto que narra e sugere — sem custo adicional.' },
]

function OfferBlock() {
  return (
    <div id="legado-pitch-oferta" className="scroll-mt-24">
      <div className="relative overflow-hidden rounded-3xl border-2 border-[var(--cap-orange)]/55 bg-gradient-to-b from-[#fff7ea] via-[#fffdf6] to-[var(--cap-panel-raised)] p-5 shadow-[0_16px_60px_rgba(245,146,11,0.22)] sm:p-7">
        <span className="absolute right-[-42px] top-6 rotate-45 rounded bg-[var(--cap-orange-deep)] px-12 py-1.5 text-[0.75rem] font-black tracking-widest text-white shadow-lg" aria-hidden>
          SÓ QUEM CONCLUIU 100%
        </span>
        <Kicker>A oferta LEGADO · exclusiva de conclusão</Kicker>
        <SectionTitle>
          O sistema de proteção que você treinou, <span className="text-[var(--cap-orange-deep)]">por um preço bom</span>
        </SectionTitle>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.25fr]">
          {/* preço ancorado */}
          <div className="rounded-2xl border-2 border-[var(--cap-border)] bg-white/80 p-4">
            <p className="text-[0.78rem] font-black uppercase tracking-[0.2em] text-[var(--cap-dim)]">CAPYBER Enterprise · 1º ano</p>
            <p className="mt-2 text-[0.95rem] font-bold text-[var(--cap-text)]">
              Valor de mercado: <s className="opacity-70">R$ 27.600/ano</s>
            </p>
            <p className="text-[0.95rem] font-bold text-[var(--cap-text)]">
              Preço padrão: <s className="opacity-70">R$ 14.700/ano</s>
            </p>
            <p className="mt-2 text-[2.6rem] font-black leading-none text-[var(--cap-bright)]">
              R$ 11.025
              <span className="text-base font-bold text-[var(--cap-text)]">/1º ano</span>
            </p>
            <p className="mt-1 text-[0.85rem] font-bold text-[#1f9648]">
              você economiza R$ 16.575 no 1º ano
            </p>
            <p className="mt-1 text-[0.85rem] text-[var(--cap-text)]">
              ou 12× de R$ 918,75/mês · frota 100+: a partir de R$ 29/dispositivo/mês
            </p>
            <div className="mt-3 space-y-1.5 border-t border-dashed border-[var(--cap-border)] pt-3">
              <CheckItem><strong>Dispositivos ilimitados</strong> no 1º ano</CheckItem>
              <CheckItem><strong>Academia para o time inteiro</strong> (o que você acabou de fazer)</CheckItem>
              <CheckItem>Onboarding guiado + VIGIA IA inclusos</CheckItem>
            </div>
            <Button onClick={goCheckout} className="cap-btn-primary mt-4 h-14 w-full text-base">
              <Crown className="mr-2 h-5 w-5" aria-hidden /> Comprar com −25% LEGADO
            </Button>
            <p className="mt-2 text-center text-[0.7rem] font-bold uppercase tracking-wider text-[var(--cap-dim)]">
              compra simulada · nenhum pagamento real
            </p>
          </div>

          {/* bônus + garantia + urgência */}
          <div className="space-y-2.5">
            <div className="rounded-2xl border-2 border-[var(--cap-border)] bg-white/80 p-4">
              <p className="flex items-center gap-2 text-[0.78rem] font-black uppercase tracking-[0.2em] text-[var(--cap-dim)]">
                <Gift className="h-4 w-4" aria-hidden /> Bônus de conclusão — inclusos, R$ 16.800 de valor
              </p>
              <div className="mt-2.5 space-y-2">
                {BONUSES.map((b) => (
                  <div key={b.title} className="flex items-start gap-2.5 rounded-xl bg-[#f4f9ff] p-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#dcebfd] text-[var(--cap-cyan)]">
                      <b.icon className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.88rem] font-extrabold text-[var(--cap-bright)]">
                        {b.title} <span className="text-[var(--cap-orange-deep)]">· {b.value}</span>
                      </p>
                      <p className="text-[0.8rem] leading-snug text-[var(--cap-text)]">{b.desc}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#21a44a]/10 px-2 py-0.5 text-[0.68rem] font-black text-[#1f9648]">INCLUSO</span>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 text-[0.85rem] font-bold text-[var(--cap-text)]">
                Você não paga <strong>nada a mais</strong> pelos bônus — eles fazem parte do pacote de quem concluiu.
              </p>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-[#21a44a]/45 bg-[#f0fff4] p-3.5">
                <p className="flex items-center gap-1.5 text-[0.78rem] font-black uppercase tracking-wider text-[#1f9648]">
                  <ShieldCheck className="h-4 w-4" aria-hidden /> Garantia de 30 dias
                </p>
                <p className="mt-1 text-[0.82rem] leading-snug text-[var(--cap-text)]">
                  Se o risco de superfície não cair como você viu na simulação, devolvemos 100% (condição demonstrativa).
                </p>
              </div>
              <div className="rounded-2xl border-2 border-[var(--cap-orange)]/45 bg-[#fff7ea] p-3.5">
                <p className="flex items-center gap-1.5 text-[0.78rem] font-black uppercase tracking-wider text-[var(--cap-orange-deep)]">
                  <LockOpen className="h-4 w-4" aria-hidden /> Urgência honesta
                </p>
                <p className="mt-1 text-[0.82rem] leading-snug text-[var(--cap-text)]">
                  Este desconto existe porque você concluiu 100%. Quem não treina paga os R$ 14.700 cheios.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ═════════════════════════ 7 · FAQ quebra-objeções ═════════════════════════ */

const FAQ = [
  {
    q: 'Minha equipe não sabe operar um SOC. E agora?',
    a: 'A Academia CAPYBER — a mesma Trilha que você concluiu — está inclusa para todos os colaboradores, e o VIGIA narra cada alerta em português claro com a ação sugerida. Seu time não precisa ser ninja no dia 1: você acabou de provar que a jornada forma gente em semanas.',
  },
  {
    q: 'Por que está tão mais barato que o mercado?',
    a: 'Porque você treinou. Quem chega à ferramenta sabendo usá-la custa muito menos para onboardar — a economia em serviços (R$ 16.800 em bônus) vira desconto na sua assinatura. É o preço bom de quem aprendeu usando o sistema de verdade.',
  },
  {
    q: 'E se eu assinar e não gostar?',
    a: 'Garantia de 30 dias (condição demonstrativa): replique a simulação que você viu aqui — se o risco de superfície não cair como prometido, devolvemos 100%. O risco da decisão é nosso, não seu.',
  },
  {
    q: 'Serve para o tamanho da minha empresa?',
    a: 'Três planos: Mensal (R$ 1.225/mês, sem fidelidade), Anual LEGADO (R$ 11.025 no 1º ano) e Frota 100+ (a partir de R$ 29 por dispositivo/mês). De uma clínica de 10 pessoas a uma exchange — o motor é o mesmo que você treinou.',
  },
  {
    q: 'Preciso trocar servidores ou refazer a rede?',
    a: 'Não. Um agente leve instala em Windows, macOS, Linux, iOS e Android e descobre a rede sozinho em minutos — você viu esse gesto na demo “registrar dispositivo”. Nenhum firewall novo, nenhuma obra.',
  },
  {
    q: 'O que acontece exatamente quando eu “comprar”?',
    a: 'Aqui é 100% simulação: checkout de 3 passos, licença ativada na hora e o onboarding guiado desta mesma aba coloca a empresa inteira na ferramenta no mesmo dia — inclusive os dispositivos que você registrou. Nenhum pagamento real é cobrado.',
  },
]

function FaqBlock() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="cap-panel p-5 sm:p-6">
      <Kicker>Últimas dúvidas antes da decisão</Kicker>
      <SectionTitle>
        As 6 perguntas que <span className="text-[var(--cap-orange-deep)]">todo comprador esperto faz</span>
      </SectionTitle>
      <div className="mt-4 space-y-2">
        {FAQ.map((f, i) => {
          const isOpen = open === i
          return (
            <div
              key={f.q}
              className={`overflow-hidden rounded-xl border-2 transition-colors ${
                isOpen ? 'border-[var(--cap-cyan)]/60 bg-[#eaf4ff]' : 'border-[var(--cap-border)] bg-[var(--cap-panel-raised)]'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-3 px-3.5 py-3 text-left"
              >
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${isOpen ? 'bg-[var(--cap-cyan)] text-white' : 'bg-[#dcebfd] text-[var(--cap-cyan)]'}`}>
                  <HelpCircle className="h-[18px] w-[18px]" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 text-[0.95rem] font-extrabold text-[var(--cap-bright)]">{f.q}</span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-[var(--cap-dim)] transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="border-t border-[var(--cap-border)] px-3.5 py-3 text-[0.9rem] leading-relaxed text-[var(--cap-text)]">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ═════════════════════════════ 8 · CTA final ═══════════════════════════════ */

function FinalCta() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
      className="relative overflow-hidden rounded-3xl border-2 border-[var(--cap-orange)]/60 bg-gradient-to-b from-[#10315c] via-[#0d2a4d] to-[#081a30] p-6 text-center text-[#eaf4ff] shadow-[0_20px_70px_rgba(16,49,92,0.55)] sm:p-8"
    >
      <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-[var(--cap-orange)]/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-[var(--cap-cyan)]/20 blur-3xl" aria-hidden />
      <p className="flex items-center justify-center gap-2 text-[0.72rem] font-black uppercase tracking-[0.3em] text-[#ffb24d]">
        <Sparkles className="h-4 w-4" aria-hidden /> decisão final do capítulo
      </p>
      <h3 className="cap-heading mt-2 text-2xl leading-tight sm:text-3xl">
        Daqui a um ano, você vai lembrar do dia em que decidiu<br className="hidden sm:block" /> não ser mais o alvo fácil.
      </h3>
      <p className="mx-auto mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-[#c8ddf2]">
        Você pode fechar esta aba e continuar confiando na sorte. Ou pode fechar esta aba sabendo que, do outro
        lado do mundo, um grupo organizado já escolheu o próximo funcionário da sua empresa como porta de entrada —
        e encontrou <strong className="text-[#eaf4ff]">o CAPYBER no caminho</strong>. Você viu o sistema funcionar
        na vida real. Agora é só colocá-lo para trabalhar para você.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={goCheckout} className="cap-btn-primary h-16 px-8 text-lg shadow-[0_10px_40px_rgba(245,146,11,0.4)]">
          <Crown className="mr-2 h-6 w-6" aria-hidden />
          Quero o CAPYBER Enterprise por R$ 11.025
        </Button>
      </div>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.78rem] font-bold text-[#7cb6ec]">
        <Lock className="h-3.5 w-3.5" aria-hidden /> compra simulada · dados só no seu navegador · desconto LEGADO garantido pela conclusão 100%
      </p>
    </motion.div>
  )
}

/* ═════════════ teaser da oferta (portão travado — fome durante a trilha) ═══ */

export function OfferTeaser() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="relative overflow-hidden rounded-2xl border-2 border-[var(--cap-orange)]/50 bg-gradient-to-r from-[#fff7ea] to-[#fffdf6] p-4 sm:p-5"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 opacity-10" aria-hidden>
        <Crown size={160} />
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-[0.72rem] font-black uppercase tracking-[0.25em] text-[var(--cap-orange-deep)]">
            <Sparkles className="h-4 w-4" aria-hidden /> prévia da oferta que espera você
          </p>
          <p className="mt-1 text-[1.05rem] font-black leading-snug text-[var(--cap-bright)]">
            CAPYBER Enterprise — o sistema de proteção que você está treinando para operar
          </p>
          <p className="mt-1 text-[0.85rem] text-[var(--cap-text)]">
            De <s className="opacity-70">R$ 27.600</s> por <strong className="text-[var(--cap-bright)]">R$ 11.025 no 1º ano</strong> ·
            <strong className="text-[#1f9648]"> −25% só de quem conclui 100%</strong> · Academia para o time, onboarding em 1 dia e VIGIA IA inclusos.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Button disabled className="cap-btn-primary h-12 px-5 text-[0.9rem] opacity-60" aria-describedby="teaser-lock-note">
            <Lock className="mr-2 h-4 w-4" aria-hidden /> Oferta bloqueada
          </Button>
          <p id="teaser-lock-note" className="text-[0.72rem] font-bold text-[var(--cap-dim)]">
            desbloqueia ao concluir as 8 experiências
          </p>
        </div>
      </div>
    </motion.div>
  )
}
