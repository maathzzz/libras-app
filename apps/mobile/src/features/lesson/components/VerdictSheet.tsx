import { useEffect, useState } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';

import { borderWidth, colors, radius, sizes, spacing, type ColorToken } from '@/shared/theme';
import {
  AppText,
  BottomSheet,
  Button,
  Icon,
  type BottomSheetTone,
  type ButtonVariant,
  type IconName,
} from '@/shared/ui';

import type { Verdict } from '../store/lessonStore';
import { pickVerdictMessage, type VerdictMessage } from './verdictMessages';

type VerdictSheetProps = {
  verdict: Verdict;
  onContinue: () => void;
};

type VerdictLook = {
  tone: BottomSheetTone;
  icon: IconName;
  badge: string;
  badgeRing: string;
  color: ColorToken;
  button: ButtonVariant;
};

// No XP here: the prototype shows "+12 XP", but XP is calculated by the BFF.
const looks: Record<Verdict, VerdictLook> = {
  correct: {
    tone: 'success',
    icon: 'check',
    badge: colors.success,
    badgeRing: colors.successDark,
    color: 'success',
    button: 'correct',
  },
  wrong: {
    tone: 'danger',
    icon: 'close',
    badge: colors.danger,
    badgeRing: colors.dangerDark,
    color: 'dangerText',
    button: 'wrong',
  },
};

// The sheet remounts for every exercise, so the last message lives outside it: that is what
// keeps two verdicts in a row from reading the same.
let lastMessage: VerdictMessage | null = null;

export function VerdictSheet({ verdict, onContinue }: VerdictSheetProps) {
  const look = looks[verdict];
  const [message] = useState(() => {
    lastMessage = pickVerdictMessage(verdict, lastMessage);
    return lastMessage;
  });

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(`${message.title} ${message.detail}`);
  }, [message]);

  return (
    <BottomSheet tone={look.tone}>
      <View style={styles.titleRow}>
        <View style={[styles.badge, { backgroundColor: look.badge, borderColor: look.badgeRing }]}>
          <Icon name={look.icon} size="lg" color="onBright" />
        </View>
        <View style={styles.texts}>
          <AppText variant="heading" color={look.color} accessibilityRole="header">
            {message.title}
          </AppText>
          <AppText variant="body" color="text">
            {message.detail}
          </AppText>
        </View>
      </View>
      <Button label="Continuar" variant={look.button} onPress={onContinue} />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.sm,
  },
  badge: {
    width: sizes.verdictIcon,
    height: sizes.verdictIcon,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    borderWidth: borderWidth.thick,
  },
  texts: {
    flex: 1,
    gap: spacing['3xs'],
  },
});
