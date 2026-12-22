# Roadmap de segurança e impacto

Este roadmap prioriza segurança verificável e resultados reutilizáveis por
outros projetos open source. Datas e métricas só serão marcadas como concluídas
quando houver evidência pública no repositório ou no CI.

## Fase 1 — Fundação (concluída nesta branch)

- Licença MIT e política de divulgação responsável.
- CI com typecheck, lint, testes e build.
- Allowlist de origens para o motor e desenvolvimento.
- Auditoria estática documentada.
- Testes iniciais da política de senhas.

## Fase 2 — Segurança reproduzível

- Cobertura de testes para autenticação, sessões, autorização e rotas críticas.
- Threat model versionado com revisão a cada mudança de superfície.
- SBOM e verificação de dependências no CI.
- Testes de integração para Prisma e API.
- Publicação de resultados de segurança sem expor vulnerabilidades não corrigidas.

## Fase 3 — Impacto no ecossistema

- Extrair fixtures, checklists e workflows reutilizáveis em projetos web open source.
- Validar os artefatos em pelo menos um projeto externo autorizado.
- Registrar colaboradores, revisores e decisões de governança.
- Medir adoção, contribuições, cobertura de testes e tempo de correção.

## Critério de conclusão

Nenhuma fase é considerada concluída por intenção. Cada item precisa de código,
workflow, relatório ou link público que permita auditoria independente.
