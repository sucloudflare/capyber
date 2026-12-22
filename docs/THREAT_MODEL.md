# Threat model do CAPYBER

## Ativos

- Contas, sessões, segredos e dados do banco SQLite.
- Rotas de autenticação, certificados, IA e ações do threat-engine.
- Integridade do código, dependências, releases e artefatos públicos.
- Disponibilidade do dashboard e do serviço de simulação.

## Limites de confiança

1. Navegador do usuário → rotas Next.js.
2. Rotas Next.js → Prisma/SQLite.
3. Aplicação → APIs de IA e serviços auxiliares.
4. Gateway público → threat-engine e WebSocket.
5. Maintainers/CI → repositório e artefatos de release.

## Ameaças prioritárias

| Ameaça | Controle atual | Evidência necessária |
|---|---|---|
| Abuso de login e password spraying | rate limit, bcrypt, resposta equalizada | testes de integração e métricas |
| Sequestro de sessão | cookie HttpOnly, token hash no DB, revogação | testes de sessão e rotação |
| Entrada malformada em APIs | Zod/regex, limite de corpo | cobertura por rota |
| Origem indevida em WebSocket/REST | allowlist configurável | teste de origem permitida/bloqueada |
| Dependência comprometida | lockfile, osv-scanner, revisão | SBOM e política de atualização |
| Mudança sem revisão | branch/PR, CI e CODEOWNERS | revisão humana registrada |

## Fora de escopo

O CAPYBER não é um EDR real, não recebe telemetria de produção de terceiros e
não deve ser descrito como proteção certificada ou garantia de segurança.

## Processo de revisão

Mudanças que alterem autenticação, autorização, API, WebSocket, dependências ou
CI devem atualizar este documento ou justificar por que o modelo permanece válido.
