# Templates de e-mail

E-mails enviados pelo Supabase Auth, com as cores de `apps/mobile/src/shared/theme/tokens.ts`. O projeto usa o Supabase na nuvem: estes arquivos são a cópia versionada, e cada mudança precisa ser colada no painel, em **Authentication → Emails**.

| Arquivo                              | Template no painel          | Assunto                              | Quando é enviado                                                                                            |
| ------------------------------------ | --------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `recovery.html`                      | Reset password              | Seu código para criar uma nova senha | "Esqueci minha senha" e "Enviar outro código", no app; também "Alterar senha", em Editar perfil             |
| `email_change.html`                  | Change email address        | Seu código para trocar de e-mail     | "Alterar e-mail", em Editar perfil, e "Enviar outro código" nessa tela                                      |
| `password_changed_notification.html` | Password changed (Security) | Sua senha do LibrasJá foi alterada   | Nova senha salva no app ou em "Minha senha" no CMS. Só com a notificação ativada no painel (vem desativada) |

- O app espera um código de 6 dígitos (`codeLength` em `features/auth/forms.ts`). O `recovery.html` e o `email_change.html` usam `{{ .Token }}`, nunca `{{ .ConfirmationURL }}`: o app não tem tela para o link.
- Com **Secure email change** ligado (Authentication → Providers → Email), o Supabase manda o `email_change.html` duas vezes, uma para o e-mail atual e outra para o novo, cada uma com o seu código, e o app pede os dois. Desligado, só o novo e-mail recebe código, e o app pede só esse.
- A senha temporária gerada em `/operadores` não dispara o aviso de senha alterada.
- Confirmação de cadastro, convite e magic link não têm template porque nenhum fluxo os envia.
