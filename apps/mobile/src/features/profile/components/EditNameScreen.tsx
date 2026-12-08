import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/shared/theme';
import { AppText, Button, ScreenTitle, TextField } from '@/shared/ui';

import { useProfileStore } from '../store/profileStore';

// Same limit as the profile in contracts and as the name typed at sign-up.
const maxNameLength = 60;

function nameError(name: string): string | undefined {
  if (name.length === 0) return 'Digite seu nome.';
  if (name.length > maxNameLength) return `Use até ${maxNameLength} caracteres.`;
  return undefined;
}

// Opened from "Editar perfil"; the BFF keeps the name, not Supabase Auth.
export function EditNameScreen() {
  const current = useProfileStore((state) => state.profile?.name);
  const saving = useProfileStore((state) => state.saving);
  const update = useProfileStore((state) => state.update);
  const [name, setName] = useState(current ?? '');
  const [error, setError] = useState<string>();
  const [failed, setFailed] = useState(false);

  const save = async () => {
    const trimmed = name.trim();
    const invalid = nameError(trimmed);
    setError(invalid);
    if (invalid) return;
    if (trimmed === current) {
      router.back();
      return;
    }
    setFailed(false);
    if (await update({ name: trimmed })) {
      router.back();
    } else {
      setFailed(true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <ScreenTitle title="Seu nome" description="É como o app chama você no perfil." />
        <TextField
          label="Nome"
          value={name}
          onChangeText={setName}
          error={error}
          icon="person"
          placeholder="Como quer ser chamado"
          maxLength={maxNameLength}
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
          returnKeyType="done"
          onSubmitEditing={() => void save()}
        />
      </ScrollView>
      <View style={styles.actions}>
        {failed && (
          <AppText variant="caption" color="dangerText" align="center">
            Não foi possível salvar. Verifique sua conexão e tente de novo.
          </AppText>
        )}
        <Button
          label={saving ? 'Salvando…' : 'Salvar'}
          onPress={() => void save()}
          disabled={saving}
        />
        <Button label="Voltar" variant="ghost" onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    gap: spacing['3xl'],
    paddingTop: spacing.sm,
    paddingHorizontal: spacing['4xl'],
    paddingBottom: spacing['2xl'],
  },
  actions: {
    gap: spacing.sm,
    paddingHorizontal: spacing['4xl'],
    paddingBottom: spacing['2xl'],
  },
});
