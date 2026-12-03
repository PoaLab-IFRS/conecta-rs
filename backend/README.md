# Backend

## Pré-requisitos

- [NVM](https://github.com/nvm-sh/nvm)
- Node.js **24** (definido em `.nvmrc`)
- [Yarn](https://yarnpkg.com/) 1.x
- MySQL 8 (local ou via Docker)

## Rodar com NVM

1. Ative o Node e instale as dependências:

```bash
cd backend
nvm install
nvm use
yarn install --frozen-lockfile
```

2. Prepare o MySQL e o `backend/.env` seguindo a [configuração do banco local](../docs/implantacao-e-continuidade.md#banco-para-execução-local).

3. Gere o client do Prisma e aplique as migrations versionadas:

```bash
yarn prisma:generate
yarn prisma:deploy
```

4. Inicie a API:

```bash
yarn dev
```

A API sobe em http://localhost:3000 (ou na porta definida em `PORT` no `.env`).

### Scripts úteis

| Comando                 | Descrição                         |
| ----------------------- | --------------------------------- |
| `yarn dev`              | API em modo watch                 |
| `yarn build`            | Compila TypeScript                |
| `yarn start`            | Roda o build (`dist/`)            |
| `yarn prisma:generate`  | Gera o Prisma Client              |
| `yarn prisma:migrate`   | Cria e aplica migrations com [banco auxiliar](../docs/implantacao-e-continuidade.md#criar-migrations-durante-o-desenvolvimento) |
| `yarn prisma:deploy`    | Aplica migrations versionadas     |
| `yarn prisma:studio`    | Interface visual do Prisma        |
| `yarn lint`             | Lint                              |
| `yarn format`           | Formatação                        |
| `yarn validate`         | Lint + checagem de formato        |

## Bibliotecas principais

| Biblioteca | Uso |
| ---------- | --- |
| [Fastify](https://fastify.dev/) | Framework HTTP da API |
| [Zod](https://zod.dev/) | Validação de schemas e dados de entrada |
| [Prisma](https://www.prisma.io/) | ORM e migrations (`@prisma/client` + CLI) |
| [dotenv](https://github.com/motdotla/dotenv) | Carregamento de variáveis de ambiente |

## Lint e formatação

As ferramentas estão instaladas na **raiz** do repositório. Na primeira vez:

```bash
cd ..   # raiz do projeto
yarn install
```

A partir de `backend/`:

```bash
yarn lint          # analisa o código
yarn lint:fix      # corrige o que for possível
yarn format        # formata o código
yarn format:check  # só verifica a formatação
yarn validate      # lint + checagem de formato
```

Equivalente na raiz:

```bash
yarn lint:backend
yarn lint:backend:fix
yarn format:backend
yarn format:backend:check
```

### Variáveis de ambiente

Veja [`.env.example`](./.env.example):

| Variável                | Descrição                             | Valor no exemplo |
| ----------------------- | ------------------------------------- | ---------------- |
| `DATABASE_URL`          | Conexão MySQL                         | Preencher conforme o banco |
| `PORT`                  | Porta da API                          | `3000` |
| `HOST`                  | Host de bind                          | `0.0.0.0` |
| `NODE_ENV`              | Ambiente                              | `development` |
| `SHADOW_DATABASE_URL`   | Banco auxiliar de `prisma migrate dev` | Preencher ao criar migrations |
| `SWAGGER_ENABLED`       | Exibe Swagger UI em `/docs`            | `false` |
| `SWAGGER_GENERATE_FILE` | Grava `docs/swagger.json` com Swagger ativo | `false` |

## Rodar com Docker Compose

Na raiz do repositório, copie `.env.example` para `.env` e preencha as senhas antes de iniciar:

```bash
docker compose up --build backend
```

Isso sobe o MySQL (dependência) e o backend. As migrations rodam automaticamente na inicialização do container.

Acesso padrão da API no host: http://localhost:3001 (`BACKEND_PORT` no `.env` da raiz).

Para a stack completa (MySQL + backend + frontend):

```bash
docker compose up --build
```
