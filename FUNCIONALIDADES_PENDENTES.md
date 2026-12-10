# Funcionalidades não implementadas ou parcialmente implementadas

Este documento consolida as funcionalidades pendentes com base no backlog do projeto, no CHANGELOG e na implementação atualmente encontrada no código.


## Funcionalidades não implementadas

### Movimento de estoque

O sistema não possui um modelo ou fluxo para registrar entradas e saídas de estoque.

Faltam:

- Registrar entrada de materiais.
- Registrar saída de materiais.
- Atualizar o saldo automaticamente a partir do movimento.
- Informar data e quantidade movimentada.
- Exibir o tipo da movimentação no histórico.


### Histórico de movimentações

Não existe histórico persistente de entradas e saídas de consumíveis.

Faltam:

- Registrar cada movimentação separadamente.
- Exibir data da movimentação.
- Exibir quantidade movimentada.
- Permitir consultar movimentações anteriores.
- Diferenciar entradas de saídas.

## Funcionalidades parcialmente implementadas

### Recuperação de senha sem servidor SMTP configurado

O fluxo de troca de senha já possui interface e integração com o Better Auth, incluindo:

- Solicitação de redefinição de senha.
- Geração do link de redefinição.
- Página para informar a nova senha.
- Envio do e-mail por meio do Nodemailer.

Porém, o recurso não fica operacional em ambientes sem um servidor SMTP acessível. O backend exige as configurações `SMTP_HOST`, `SMTP_USER` e `SMTP_PASSWORD` para enviar o e-mail.

Faltam ou dependem de configuração externa:

- Disponibilizar um servidor SMTP próprio ou de um provedor.
- Configurar host, porta, autenticação e remetente válidos.
- Garantir entrega real dos e-mails de redefinição.
- Validar o funcionamento em ambiente de produção.
- Fornecer tratamento adequado quando o SMTP estiver indisponível.

Sem essa configuração, o envio da troca de senha falha com a configuração SMTP incompleta ou com erros de conexão/autenticação do servidor de e-mail.

