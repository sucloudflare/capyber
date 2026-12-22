# Relatório de auditoria — CAPYBER

## Escopo e método

Auditoria estática da árvore versionada do repositório, com foco em scripts,
CI/CD, configuração, rotas de API, autenticação, serviço de ameaças, Prisma e
documentação. Não foram feitos ataques, chamadas a sistemas externos ou comandos
destrutivos.

## Achados confirmados

### Alto

- **Dependência de ambiente:** os comandos de qualidade definidos no workflow
  (`bun run typecheck`) não existiam no `package.json`. Isso fazia a etapa falhar
  antes de verificar o código. Corrigido com `typecheck` e `check`.

### Médio

- **Risco operacional de banco:** `db:push` incluía `--accept-data-loss` por
  padrão. Esse comportamento podia apagar ou alterar dados durante uma operação
  aparentemente normal. Corrigido: `db:push` agora é seguro; a variante explícita
  `db:push:force` preserva a operação excepcional.
- **CORS amplo no threat-engine:** o serviço declara `Access-Control-Allow-Origin:
  *` e Socket.IO com `origin: '*'`. O código também documenta escuta local, mas
  essa proteção depende da implantação. Se o serviço for exposto além de
  `127.0.0.1`, restringir a uma allowlist configurada por ambiente.
- **Dev origins amplo:** `next.config.ts` usa `allowedDevOrigins: ["**"]`.
  É uma configuração de desenvolvimento, mas deve ser restringida em ambientes
  compartilhados.

### Baixo / melhoria recomendada

- Não há suíte de testes automatizados identificável; `tests/` contém scripts de
  build/runtime. Adicionar testes unitários para autenticação, rate limiting,
  validação e rotas críticas.
- Não foi encontrado `LICENSE`; a licença MIT permanece pendente de confirmação
  de autoria/direitos, conforme a solicitação.

## Alterações realizadas

- Scripts `typecheck`, `check` e `db:push:force` adicionados.
- `db:push` deixou de aceitar perda de dados por padrão.
- Documentação de contribuição, conduta, arquitetura e template de PR adicionada.

## Verificações

- `git diff --check`: passou.
- Typecheck, lint, build, testes e auditoria de dependências: não executados;
  Bun/npm não estão instalados neste ambiente.

## Pendências

1. Instalar Bun em ambiente de CI/desenvolvimento e executar toda a matriz do
   workflow.
2. Confirmar a política de licença e os titulares dos direitos autorais.
3. Restringir CORS/origens de desenvolvimento conforme o domínio de implantação.
4. Criar testes automatizados e uma estratégia de migrações/backup para produção.
