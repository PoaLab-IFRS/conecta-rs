# Implantação e continuidade do projeto

Este kit orienta a equipe que assume o Conecta RS a subir uma instância, atualizar o banco de dados e identificar o que está disponível para uso. Consulte os [pré-requisitos e comandos de execução](../README.md#pré-requisitos) e o [guia para Windows](./ambientes/windows.md) conforme o ambiente.

## Arquivos de ambiente

| Exemplo | Destino | Uso |
| ------- | ------- | --- |
| [`.env.example`](../.env.example) | `.env` na raiz | Banco, usuário, senhas e portas da stack Docker Compose |
| [`backend/.env.example`](../backend/.env.example) | `backend/.env` | Conexão MySQL e configuração da API executada com Node.js |
| [`frontend/.env.example`](../frontend/.env.example) | `frontend/.env` | Endereço da API para o proxy `/api` do Vite |

Substitua os marcadores `PREENCHA_SENHA_*` nos arquivos locais, que são ignorados pelo Git. No Compose, a senha `MYSQL_PASSWORD` entra diretamente na URL do Prisma. Use uma senha forte formada por letras, números ou caracteres seguros para URL (`-`, `.`, `_`, `~`). No `backend/.env`, codifique em formato URL os caracteres especiais de usuário e senha nas URLs de conexão. Se alterar `PORT` no backend local, ajuste `BACKEND_PORT` no `frontend/.env` e reinicie o Vite.

## Banco de dados e migrations

### Com Docker Compose

Ao subir a stack com o `.env` da raiz preenchido, o MySQL 8.4 inicializa o banco e o usuário da aplicação na primeira subida de um volume vazio. O backend aguarda o banco e executa `prisma migrate deploy` antes de iniciar a API. Na raiz do repositório, confira a subida.

```bash
docker compose ps
docker compose logs backend
```

O log `Starting API...` indica que o comando de migrations terminou com sucesso. A rota `/api/health` confirma que a API está respondendo. Abrir a listagem de **Consumo** ou **Capital** no frontend também verifica o acesso ao banco.

O volume `mysql_data` guarda os dados entre reinícios e após `docker compose down`. Use `docker compose down` sem `-v` para preservar o volume. Alterar as credenciais no `.env` depois que o volume foi inicializado exige atualizar também as contas no MySQL.

### Banco para execução local

Use uma das opções abaixo e configure o `backend/.env` antes de iniciar a API.

1. **MySQL instalado no host.** Com o MySQL 8 em execução, conecte-se com uma conta autorizada a criar bancos e usuários, por exemplo, `mysql -u root -p`. Em uma instalação nova, substitua `PREENCHA_SENHA_APP` por uma senha própria antes de executar o SQL.

   ```sql
   CREATE DATABASE conecta_rs CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'poalab'@'localhost' IDENTIFIED BY 'PREENCHA_SENHA_APP';
   GRANT ALL PRIVILEGES ON conecta_rs.* TO 'poalab'@'localhost';
   ```

2. **Só o MySQL via Compose.** Na raiz, copie `.env.example` para `.env`, preencha as senhas, execute `docker compose up -d mysql` e confira em `docker compose ps` se o serviço está `healthy`. Use o banco, o usuário e a senha definidos na raiz e a porta publicada em `MYSQL_PORT`.

Em ambos os casos, copie `backend/.env.example` para `backend/.env` e ajuste `DATABASE_URL` para o banco criado. Para aplicar as migrations já versionadas, execute `yarn prisma:deploy` em `backend/` conforme os [comandos de execução](../README.md#local-com-nvm).

### Criar migrations durante o desenvolvimento

Para criar migrations a partir de mudanças no schema, use `yarn prisma:migrate` em `backend/`. Esse script executa `prisma migrate dev` e requer um banco auxiliar separado e descartável. Aponte `SHADOW_DATABASE_URL` para esse banco. Usando a conta de administração do MySQL, crie o banco auxiliar e conceda acesso ao usuário de desenvolvimento.

```sql
CREATE DATABASE conecta_rs_shadow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
GRANT ALL PRIVILEGES ON conecta_rs_shadow.* TO 'poalab'@'localhost';
```

Se o MySQL estiver no Compose, acesse o cliente com `docker compose exec mysql mysql -u root -p` e use a conta `'poalab'@'%'` no `GRANT` (ajuste `poalab` se mudou `MYSQL_USER`). `yarn prisma:deploy` aplica as migrations existentes sem usar o banco auxiliar.

### Atualizar uma instalação existente

Faça um backup do banco e aplique primeiro as migrations em uma cópia da base. As migrations de Capital tornam alguns campos obrigatórios e acrescentam índices únicos para patrimônio e número de série. Uma base de versão anterior pode exigir tratamento de valores nulos ou duplicados antes da atualização. Confira as [migrations versionadas](../backend/prisma/migrations/) e preserve os dados ao resolver divergências. Na instalação com Compose, subir o backend da nova versão já dispara a aplicação das migrations.

## Primeiro usuário administrador

A criação da primeira conta administrativa depende da implementação de autenticação e autorização. O modelo `User` atual guarda e-mail e nome, além do identificador e das datas do registro. O cadastro abaixo cria o primeiro registro de usuário.

Com a aplicação em um ambiente restrito e o banco migrado, faça um `POST /api/users/` na URL da API. O exemplo usa a porta padrão do Compose. Para execução local, use `3000` ou a porta que configurou.

```bash
curl -i -X POST http://localhost:3001/api/users/ \
  -H 'Content-Type: application/json' \
  --data '{"email":"operacao@example.com","name":"Equipe de operação"}'
```

Use o e-mail da pessoa responsável ao criar o registro real. `email` é obrigatório e único, e `name` é opcional. A resposta esperada é `201 Created` com o `id` do registro. Confira o cadastro com `GET /api/users/<id>` na mesma API.

## Estado das funcionalidades

| Situação | Funcionalidade | O que está disponível |
| -------- | -------------- | --------------------- |
| Implementada | Materiais de consumo | Cadastro, listagem com busca e paginação, edição, exclusão, atributos e ajuste de estoque pela interface `/consumo` |
| Implementada | Bens de capital | Cadastro, listagem com busca e paginação, edição e exclusão pela interface `/capital`, com unicidade de patrimônio e número de série |
| Implementada | Registros de usuários | Cadastro, consulta, edição e exclusão pela API em `/api/users/` |
| Pendente | Acesso e administração de usuários | Implementar login, autorização por perfil, criação do primeiro administrador e telas de gestão de usuários |

As rotas da versão atual não exigem autenticação. Mantenha frontend e API acessíveis apenas em ambiente local ou rede restrita até que o controle de acesso esteja disponível.
