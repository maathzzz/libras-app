import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import { TextField } from '@/shared/ui';

import { codeLength, EmailForm, fieldErrors, type EmailValues, type FieldErrors } from '../forms';
import { useAuthStore } from '../store/authStore';
import { AuthScreen } from './AuthScreen';
import { CodeScreen } from './CodeScreen';

export function ChangeEmailScreen() {
  const current = useAuthStore((state) => state.accountEmail);
  const loadAccountEmail = useAuthStore((state) => state.loadAccountEmail);
  const requestEmailChange = useAuthStore((state) => state.requestEmailChange);
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<FieldErrors<EmailValues>>({});

  useEffect(() => {
    void loadAccountEmail();
  }, [loadAccountEmail]);

  const submit = async () => {
    const result = EmailForm.safeParse({ email });
    if (!result.success) {
      setErrors(fieldErrors(result.error));
      return;
    }
    setErrors({});
    if (await requestEmailChange(result.data.email)) router.push('/change-email-code');
  };

  return (
    <AuthScreen
      title="Alterar e-mail"
      description={
        current
          ? `Seu e-mail agora é ${current}. Vamos enviar um código para confirmar o novo.`
          : 'Vamos enviar um código para confirmar o novo e-mail.'
      }
      action="Enviar código"
      busyAction="Enviando…"
      onAction={() => void submit()}
    >
      <TextField
        label="Novo e-mail"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
        icon="mail"
        placeholder="seu@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="go"
        onSubmitEditing={() => void submit()}
      />
    </AuthScreen>
  );
}

// With "Secure email change" on, Supabase also sends a code to the current address, and the
// e-mail only changes after both. The new address's code comes first; the second step shows
// only when Supabase says one is still missing.
export function ChangeEmailCodeScreen() {
  const step = useAuthStore((state) => state.emailChangeStep);
  const pendingEmail = useAuthStore((state) => state.pendingEmail);
  const current = useAuthStore((state) => state.accountEmail);
  const verifyEmailChangeCode = useAuthStore((state) => state.verifyEmailChangeCode);
  const resendEmailChange = useAuthStore((state) => state.resendEmailChange);

  const onConfirmed = () => {
    if (useAuthStore.getState().emailChangeStep === 'done') router.dismissTo('/edit-profile');
  };

  if (step === 'currentCode') {
    return (
      <CodeScreen
        // A new screen, with an empty field, for the second code.
        key="currentCode"
        title="Confirme pelo e-mail atual"
        email={current}
        description={`Por segurança, também enviamos um código de ${codeLength} números para ${current ?? 'o e-mail atual da sua conta'}. Digite esse código para concluir.`}
        action="Alterar e-mail"
        busyAction="Conferindo…"
        onConfirm={verifyEmailChangeCode}
        onResend={resendEmailChange}
        onConfirmed={onConfirmed}
      />
    );
  }

  return (
    <CodeScreen
      key="newCode"
      title="Confirme o novo e-mail"
      email={pendingEmail}
      action="Continuar"
      busyAction="Conferindo…"
      onConfirm={verifyEmailChangeCode}
      onResend={resendEmailChange}
      onConfirmed={onConfirmed}
    />
  );
}
