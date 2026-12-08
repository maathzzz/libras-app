import type { CompleteLessonResponse } from '@libras/contracts';
import { StyleSheet, View } from 'react-native';

import { StreakCount, StreakRecord } from '@/features/streak';
import { borderWidth, colors, radius, sizes, spacing } from '@/shared/theme';
import { AppText, Card, Icon, Medal } from '@/shared/ui';

import { daysLabel, streakResultHint } from './completionView';

type StreakResultCardProps = {
  result: CompleteLessonResponse;
};

// The streak in one line; the home shows its days. A finished lesson always counts for today,
// so the flame is always lit and checked.
export function StreakResultCard({ result }: StreakResultCardProps) {
  const { streak } = result;
  const hint = streakResultHint(result);

  return (
    <Card>
      <View
        accessible
        accessibilityLabel={`Sequência de ${daysLabel(streak.current)}. Recorde: ${daysLabel(streak.longest)}. ${hint}`}
        style={styles.row}
      >
        <View>
          <Medal icon="streak" tone="warning" size="md" />
          <View style={styles.badge}>
            <Icon name="check" size="sm" color="onBright" />
          </View>
        </View>
        <View style={styles.text}>
          <View style={styles.header}>
            <StreakCount days={streak.current} />
            <StreakRecord streak={streak} />
          </View>
          <AppText variant="caption" color="textBody">
            {hint}
          </AppText>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
  },
  text: {
    flex: 1,
  },
  // Wraps on a narrow screen or with large system text.
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: spacing.md,
  },
  badge: {
    position: 'absolute',
    right: -spacing.xs,
    bottom: -spacing.xs,
    width: sizes.medalBadge,
    height: sizes.medalBadge,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.success,
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 0,
        blurRadius: 0,
        spreadDistance: borderWidth.thick,
        color: colors.surface,
      },
    ],
  },
});
