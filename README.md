# CAPYBER

Plataforma open source de simulação, educação e defesa cibernética. O CAPYBER combina um dashboard web, cenários sintéticos de ameaça, trilhas práticas, certificados, uma base de conhecimento e um threat-engine opcional.

> O CAPYBER é uma plataforma de demonstração e aprendizagem. Não é um EDR, SOC gerenciado, certificação de segurança ou proteção garantida para ambientes de produção.

## O que existe hoje

- 8 cenários sintéticos mapeados para MITRE ATT&CK e kill chain.
- Dashboard de eventos, dispositivos, métricas e ações simuladas.
- Trilha de defesa com 7 fases, quizzes, terminal didático e certificado.
- Plano educacional com 40 medidas de segurança.
- Capy Fantasma: base de conhecimento local e integração opcional com LLM.
- VIGIA: voz, orientação e feedback dentro da experiência.
- Threat-engine separado em `mini-services/threat-engine`.

Todos os alvos, eventos e métricas são dados sintéticos. Nenhuma empresa ou infraestrutura real é monitorada pelo projeto.

## Propósito e impacto

O CAPYBER oferece um laboratório reproduzível para praticar segurança de aplicações, APIs, sessões, WebSockets e cadeia de dependências. O impacto pretendido vai além da aplicação: threat model, testes, checklists, workflows de CI e documentação devem ser reutilizáveis por outros projetos web open source. A adoção externa ainda precisa ser demonstrada e não é afirmada neste README.

## Licença e autoria

O código original é distribuído sob [MIT](LICENSE), com autoria atribuída a `sucloudflare`. Dependências e componentes de terceiros continuam sujeitos às suas próprias licenças e avisos.

## Stack

- Next.js 16, App Router, React 19 e TypeScript.
- Tailwind CSS 4 e componentes Radix/shadcn.
- Prisma com SQLite para desenvolvimento local.
- Three.js e Recharts para visualizações.
- Socket.IO no threat-engine opcional.
- Zod, bcryptjs, TOTP e rate limiting em memória.

## Instalação e desenvolvimento

Requisitos: Bun 1.3+ e Node.js compatível com a versão do Next.js.

```bash
git clone https://github.com/sucloudflare/capyber.git
cd capyber
cp .env.example .env
bun install --frozen-lockfile
bun run db:generate
bun run db:push
bun run dev
```

Abra `http://localhost:3000`. Para executar o threat-engine separadamente:

```bash
cd mini-services/threat-engine
bun install --frozen-lockfile
bun run dev
```

Configure `CAPYBER_ALLOWED_ORIGINS` quando o motor for acessado por origem que não seja localhost. Nunca coloque segredos no Git.

## Qualidade e segurança

```bash
bun run typecheck
bun run lint
bun run test
bun run check
bun run build
```

O CI executa Prisma generate, typecheck, lint, testes, typecheck do threat-engine, build e auditoria OSV. `db:push` não aceita perda de dados por padrão; `db:push:force` é excepcional e requer backup e autorização.

Controles documentados incluem cookies HttpOnly, hash de tokens no banco, bcrypt, MFA TOTP, rate limiting, validação de entradas, CSP/HSTS em produção e allowlists de origem. Consulte o [threat model](docs/THREAT_MODEL.md) e o [relatório de auditoria](AUDIT_REPORT.md).

## Arquitetura

```text
src/app              páginas e rotas HTTP
src/components       interface e componentes de domínio
src/lib              autenticação, conteúdo, validação e serviços
src/server           CAPYCORE embutido no ciclo do Next.js
mini-services/       threat-engine executável separadamente
prisma/              schema e persistência SQLite
examples/websocket/  exemplo didático isolado do núcleo
```

Veja [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para os limites de confiança.

## Governança e contribuição

- [CONTRIBUTING.md](CONTRIBUTING.md): fluxo local e Pull Requests.
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md): participação esperada.
- [SECURITY.md](SECURITY.md): divulgação responsável.
- [ROADMAP.md](ROADMAP.md): fases de segurança e impacto.
- [docs/IMPACT_METRICS.md](docs/IMPACT_METRICS.md): métricas com evidência.
- [docs/ALPHA_OMEGA_PROPOSAL.md](docs/ALPHA_OMEGA_PROPOSAL.md): proposta de trabalho.

Mudanças em autenticação, autorização, APIs, WebSockets, CI, dependências e Prisma exigem revisão e atualização do threat model quando necessário.

## Limitações conhecidas

- Rate limiting é local ao processo; múltiplas instâncias precisam de store compartilhado.
- SQLite é o banco padrão de desenvolvimento, não uma estratégia completa de produção, backup ou alta disponibilidade.
- A CSP ainda possui `unsafe-inline` em pontos necessários à interface; nonce por middleware é uma melhoria futura.
- Ainda não há evidência suficiente de comunidade, adoção externa ou criticidade de ecossistema para afirmar maturidade empresarial.

## Alpha-Omega

O CAPYBER está sendo preparado para uma possível candidatura, não para uma garantia de financiamento. A proposta precisa demonstrar licença OSI, impacto além do próprio projeto, trabalho pronto para execução, métricas e capacidade humana de manutenção. O [readiness review](docs/ALPHA_OMEGA_READINESS.md) mantém bloqueios e evidências pendentes explícitos.
