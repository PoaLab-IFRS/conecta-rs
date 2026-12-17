# Continuidade do Projeto — Conecta RS

## 1. Apresentação
O Conecta RS é um sistema web de gerenciamento de inventário e patrimônio para FabLabs, desenvolvido com o objetivo de facilitar o controle de materiais consumíveis, variantes, estoques e bens permanentes.

Este documento tem como finalidade orientar as próximas equipes responsáveis pela continuidade do desenvolvimento, reunindo informações sobre o estado do projeto, sua documentação, funcionalidades pendentes e recomendações para evolução do sistema.

Repositório: https://github.com/PoaLab-IFRS/conecta-rs

Versão de referência: 1.0

## 2. Estrutura e documentação do projeto
O desenvolvimento do Conecta RS possui documentação e arquivos organizados no repositório GitHub.

Antes de iniciar novas implementações, a próxima equipe deverá:

Consultar o README.md para conhecer o projeto e suas instruções de execução.
Consultar o CHANGELOG.md para identificar alterações realizadas.
Analisar a documentação disponível na pasta docs/.
Consultar os diagramas existentes para compreender a modelagem do sistema.
Verificar as implementações presentes nas pastas backend/ e frontend/.
Consultar o arquivo LOGIN.md para conhecer a documentação relacionada à autenticação.
Verificar as configurações do Docker Compose.
A documentação existente deve ser considerada como ponto de partida, sendo atualizada sempre que houver mudanças na implementação.

## 3. Backlog do produto
O backlog do Conecta RS está organizado em sete épicos, contemplando 28 histórias de usuário:

EP01 — Gestão de consumíveis.
EP02 — Gerenciamento de atributos e variantes.
EP03 — Controle de estoque.
EP04 — Gestão de patrimônio.
EP05 — Interface e navegação.
EP06 — Validação e segurança.
EP07 — Infraestrutura e manutenção.
O backlog contém histórias classificadas como implementadas e documentadas, parcialmente implementadas, a validar e planejadas.

A próxima equipe deverá consultar o backlog atualizado e conferir os critérios de aceite diretamente no código e na interface antes de alterar o status das histórias.

## 4. Funcionalidades que necessitam de continuidade
Com base no levantamento de pendências disponível, destacam-se as seguintes funcionalidades:

## 4.1. Movimentações de estoque
O sistema ainda necessita de um fluxo completo para registrar movimentações de entrada e saída de materiais.

Atividades necessárias:

Implementar o registro de entradas.
Implementar o registro de saídas.
Atualizar automaticamente o saldo do estoque.
Registrar data e quantidade movimentada.
Identificar o tipo de movimentação.

## 4.2. Histórico de movimentações
É necessário desenvolver um histórico persistente das movimentações realizadas.

Atividades necessárias:

Armazenar individualmente cada movimentação.
Apresentar a data da movimentação.
Apresentar a quantidade movimentada.
Diferenciar entradas e saídas.
Permitir consultar movimentações anteriores.

## 4.3. Recuperação de senha
O fluxo de recuperação de senha possui interface e integração com Better Auth e Nodemailer, mas depende de configuração SMTP válida para realizar o envio dos e-mails.

Atividades necessárias:

Configurar um servidor SMTP ou serviço de envio de e-mails.
Configurar host, porta, usuário, senha e remetente.
Testar o envio real dos e-mails.
Validar o funcionamento em ambiente de produção.
Tratar falhas de conexão e autenticação do serviço SMTP.

## 4.4. Autenticação e controle de acesso
O backlog prevê funcionalidades de autenticação e gerenciamento de permissões por usuário.

A próxima equipe deverá verificar e dar continuidade aos seguintes pontos:

Garantir a autenticação dos usuários.
Identificar individualmente os usuários.
Definir permissões para Administradores e Usuários.
Restringir operações administrativas aos usuários autorizados.
Proteger rotas e operações do backend.
Verificar o controle de sessões.
Testar acessos não autorizados.
Esses recursos devem ser conferidos na implementação atual antes de serem classificados como ausentes ou parcialmente implementados.

## 5. Orientações para execução e ambiente
Antes de realizar alterações no sistema, recomenda-se:

Clonar o repositório oficial.
Consultar as instruções de instalação do README.md.
Verificar as versões e dependências utilizadas.
Configurar as variáveis de ambiente necessárias.
Verificar a configuração do banco de dados MySQL.
Executar os serviços conforme as instruções do Docker Compose.
Verificar a comunicação entre frontend, backend e banco de dados.
Confirmar o funcionamento das funcionalidades existentes.
Não devem ser utilizados arquivos .env contendo credenciais reais em commits ou repositórios públicos.

## 6. Organização e preservação dos registros
Os documentos relacionados ao desenvolvimento devem permanecer separados conforme sua finalidade:

Exportação original do Trello: preservar integralmente os dados originais do quadro.
CONVERSAO_TRELLO_(time1).json: registrar as atividades executadas pelo Time 1.
backlog.json: registrar as histórias de usuário, requisitos e critérios de aceite do produto.
Documento de funcionalidades pendentes: registrar os recursos não implementados ou que necessitam de validação.
Relatórios de sprint: registrar atividades, decisões e entregas de cada período.
Os arquivos originais não devem ser sobrescritos durante atualizações da documentação.

## 7. Recomendações para a próxima equipe
Para garantir a continuidade do Conecta RS, recomenda-se:

Analisar a implementação existente antes de iniciar novas funcionalidades.
Evitar reescrever componentes que já funcionam adequadamente.
Priorizar as funcionalidades pendentes conforme o backlog.
Atualizar os critérios de aceite quando houver mudanças nos requisitos.
Realizar testes após cada implementação.
Atualizar a documentação técnica.
Registrar as alterações no CHANGELOG.md.
Manter o repositório Git organizado.
Documentar problemas encontrados e decisões técnicas.
Preservar o histórico de desenvolvimento e os registros das equipes anteriores.

## 8. Considerações finais
O Conecta RS possui uma base de desenvolvimento, documentação, modelagem e funcionalidades que devem ser aproveitadas pelas próximas equipes.

A continuidade do projeto deve priorizar a conclusão das funcionalidades pendentes, a validação dos recursos existentes e a melhoria dos mecanismos de autenticação e controle de acesso.

Este documento funciona como referência para a transição entre equipes, permitindo que o desenvolvimento prossiga de maneira organizada, preservando o conhecimento técnico e o histórico produzido durante as etapas anteriores do projeto.

As próximas equipes deverão atualizar este documento conforme novas funcionalidades forem implementadas, testadas e documentadas.