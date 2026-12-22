# Arquitetura

O CAPYBER é uma aplicação Next.js com App Router. A interface e as rotas HTTP
ficam em `src/app`; componentes reutilizáveis ficam em `src/components`; regras
de domínio e integrações ficam em `src/lib`.

O Prisma persiste os dados em SQLite conforme `prisma/schema.prisma`. O serviço
didático de ameaças fica isolado em `mini-services/threat-engine` e comunica-se
com a aplicação por Socket.IO. `examples/websocket/` é um exemplo independente,
não parte do núcleo de produção.

As rotas de API devem validar entradas, aplicar autenticação/autorização quando
necessário e limitar respostas de erro a informações apropriadas para o cliente.
