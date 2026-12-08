import { router } from 'expo-router';
import { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { loadProfile, useProfile } from '@/features/profile';
import { colors, spacing } from '@/shared/theme';
import { IconButton, ScreenTitle } from '@/shared/ui';

import { PillButton } from './PillButton';
import { SettingsGroup } from './SettingsGroup';
import { SettingsRow } from './SettingsRow';

// Opened by "Editar" on the settings profile card. The name lives in the BFF; the password
// lives in Supabase Auth and changes with a code sent by e-mail.
export function EditProfileScreen() {
  const profile = useProfile();

  useEffect(() => {
    void loadProfile();
  }, []);

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.titleRow}>
          <IconButton
            icon="back"
            accessibilityLabel="Voltar"
            onPress={() => router.back()}
            look="filled"
          />
          <ScreenTitle title="Editar perfil" />
        </View>

        <SettingsGroup title="Conta">
          <SettingsRow
            title="Nome"
            description={profile?.name}
            trailing={
              <PillButton
                label="Alterar"
                tone="neutral"
                accessibilityLabel="Alterar nome"
                onPress={() => router.push('/edit-name')}
              />
            }
          />
          <SettingsRow
            title="Senha"
            description="Enviamos um código para o seu e-mail"
            trailing={
              <PillButton
                label="Alterar"
                tone="neutral"
                accessibilityLabel="Alterar senha"
                onPress={() => router.push('/change-password')}
              />
            }
          />
        </SettingsGroup>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    gap: spacing['4xl'],
    paddingTop: spacing['3xs'],
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing['5xl'],
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
});
