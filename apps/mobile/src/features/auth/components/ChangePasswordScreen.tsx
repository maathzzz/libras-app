import { router } from 'expo-router';
import { useEffect } from 'react';

import { codeLength } from '../forms';
import { useAuthStore } from '../store/authStore';
import { AuthScreen } from './AuthScreen';
import { CodeScreen } from './CodeScreen';

// Signed in, the password changes the way it is recovered: a code sent to the account's
// e-mail proves the learner still owns it, so a phone left unlocked is not enough.
export function ChangePasswordScreen() {
  const email = useAuthStore((state) => state.accountEmail);
  const loadAccountEmail = useAuthStore((state) => state.loadAccountEmail);
  const startPasswordChange = useAuthStore((state) => state.startPasswordChange);

  useEffect(() => {
    void loadAccountEmail();
  }, [loadAccountEmail]);

  const send = async () => {
    if (await startPasswordChange()) router.push('/change-password-code');
  };

  return (
    <AuthScreen
      title="Alterar senha"
      description={`Vamos enviar um código de ${codeLength} números para ${email ?? 'o e-mail da sua conta'}. Com ele, você cria a nova senha.`}
      action="Enviar código"
      busyAction="Enviando…"
      onAction={() => void send()}
    >
      {null}
    </AuthScreen>
  );
}

export function ChangePasswordCodeScreen() {
  const email = useAuthStore((state) => state.resetEmail);
  const verifyResetCode = useAuthStore((state) => state.verifyResetCode);
  const resendResetCode = useAuthStore((state) => state.resendResetCode);

  return (
    <CodeScreen
      title="Digite o código"
      email={email}
      action="Continuar"
      busyAction="Conferindo…"
      onConfirm={verifyResetCode}
      onResend={resendResetCode}
      onConfirmed={() => router.push('/change-password-new')}
    />
  );
}
