import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, sizes, spacing } from '@/shared/theme';
import { AppText, Button, Pill } from '@/shared/ui';

import appLogo from '../../../../assets/images/icon.png';

export function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.body}>
        <View style={styles.brand}>
          {/* The name right below says what the logo is, so screen readers skip the picture. */}
          <Image
            source={appLogo}
            cachePolicy="memory-disk"
            accessible={false}
            style={styles.logo}
          />
          <AppText variant="display">
            Libras
            <AppText variant="display" color="accentText">
              Já
            </AppText>
          </AppText>
        </View>
        <View style={styles.text}>
          <AppText variant="hero" accessibilityRole="header">
            Aprenda Libras no seu ritmo
          </AppText>
          <AppText variant="body" color="textMuted">
            Trilhas curtas de sinais reais, do alfabeto manual ao dia a dia. Sem conhecimento
            prévio.
          </AppText>
        </View>
        <View style={styles.tags}>
          <Pill label="Sequência diária" />
          <Pill label="Conquistas" />
          <Pill label="Modo canhoto" />
          <Pill label="Zoom nos sinais" />
        </View>
      </View>
      <View style={styles.actions}>
        <Button label="Entrar" onPress={() => router.push('/sign-in')} />
        <Button label="Não tenho conta" variant="neutral" onPress={() => router.push('/sign-up')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing['3xl'],
    paddingHorizontal: spacing['4xl'],
  },
  brand: {
    alignItems: 'center',
  },
  logo: {
    width: sizes.welcomeLogo,
    height: sizes.welcomeLogo,
  },
  text: {
    gap: spacing.md,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  actions: {
    gap: spacing.md,
    paddingHorizontal: spacing['4xl'],
    paddingBottom: spacing['2xl'],
  },
});
