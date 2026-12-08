import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import { TextField } from '@/shared/ui';

import { fieldErrors, NewPasswordForm, type FieldErrors, type NewPasswordValues } from '../forms';
import { useAuthStore } from '../store/authStore';
import { AuthScreen } from './AuthScreen';

// Saving the password signs the learner in, and the session guard takes them to the home.
export function NewPasswordScreen() {
  const setNewPassword = useAuthStore((state) => state.setNewPassword);
  const cancelPasswordReset = useAuthStore((state) => state.cancelPasswordReset);

  // Leaving by any way (button, gesture, Android back) without a new password ends the
  // session the code opened. After a successful save there is nothing left to cancel.
  useEffect(() => () => void cancelPasswordReset(), [cancelPasswordReset]);

  return (
    <PasswordEntry
      description="Depois de salvar, você já entra no app com ela."
      onSave={setNewPassword}
      // The code was already used: going back to it would lead nowhere.
      onBack={() => router.dismissTo('/sign-in')}
    />
  );
}

// Signed in, from "Editar perfil": the learner stays signed in, also when leaving halfway.
export function ChangePasswordNewScreen() {
  const changePassword = useAuthStore((state) => state.changePassword);
  const cancelPasswordChange = useAuthStore((state) => state.cancelPasswordChange);

  useEffect(() => cancelPasswordChange, [cancelPasswordChange]);

  const backToProfile = () => router.dismissTo('/edit-profile');

  return (
    <PasswordEntry
      description="Depois de salvar, use a nova senha para entrar no app."
      onSave={changePassword}
      onSaved={backToProfile}
      onBack={backToProfile}
    />
  );
}

type PasswordEntryProps = {
  description: string;
  /** Resolves to true when the password was saved. */
  onSave: (password: string) => Promise<boolean>;
  onSaved?: () => void;
  onBack: () => void;
};

function PasswordEntry({ description, onSave, onSaved, onBack }: PasswordEntryProps) {
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors<NewPasswordValues>>({});

  const submit = async () => {
    const result = NewPasswordForm.safeParse({ password });
    if (!result.success) {
      setErrors(fieldErrors(result.error));
      return;
    }
    setErrors({});
    if (await onSave(result.data.password)) onSaved?.();
  };

  return (
    <AuthScreen
      title="Crie uma nova senha"
      description={description}
      action="Salvar nova senha"
      busyAction="Salvando…"
      onAction={() => void submit()}
      onBack={onBack}
    >
      <TextField
        label="Nova senha"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
        icon="password"
        placeholder="Pelo menos 6 caracteres"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={() => void submit()}
      />
    </AuthScreen>
  );
}
