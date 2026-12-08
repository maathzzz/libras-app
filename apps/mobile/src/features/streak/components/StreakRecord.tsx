import type { StreakSummary } from '@libras/contracts';
import { StyleSheet, View } from 'react-native';

import { spacing } from '@/shared/theme';
import { AppText, Icon } from '@/shared/ui';

type StreakRecordProps = {
  streak: StreakSummary;
};

// The longest streak, or a note that the current one is it. Nothing before the first lesson.
export function StreakRecord({ streak: { current, longest } }: StreakRecordProps) {
  if (longest === 0) return null;
  const isRecord = current === longest;

  return (
    <View style={styles.row}>
      <Icon name="trophy" size="md" color="warning" />
      <AppText variant="pill" color={isRecord ? 'warning' : 'textMuted'}>
        {isRecord ? 'Seu recorde' : `Recorde: ${longest}`}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing['2xs'],
  },
});
