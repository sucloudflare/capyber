# Contribuindo com o CAPYBER

Obrigado por contribuir. Para mudanças relevantes, abra uma issue descrevendo o
problema ou a proposta antes de implementar.

## Fluxo local

1. Crie uma branch a partir de `main`.
2. Instale as dependências com `bun install --frozen-lockfile`.
3. Gere o Prisma Client com `bun run db:generate`.
4. Execute `bun run check` e os testes relacionados à mudança.
5. Abra um Pull Request com contexto, riscos e evidências dos comandos executados.

Não inclua `.env`, bancos locais, segredos ou artefatos gerados. Mudanças de
schema devem incluir a migração correspondente e explicar compatibilidade e
rollback.

## Segurança

Não publique vulnerabilidades em issues. Siga a política em [SECURITY.md](SECURITY.md).
