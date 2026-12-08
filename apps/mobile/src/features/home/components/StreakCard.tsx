import type { StreakSummary } from '@libras/contracts';
import { StyleSheet, View } from 'react-native';

import { StreakCount, StreakRecord, StreakRoad } from '@/features/streak';
import { spacing } from '@/shared/theme';
import { AppText, Card } from '@/shared/ui';

import { streakAccessibilityLabel, streakCopy } from './homeView';

type StreakCardProps = {
  streak: StreakSummary;
};

// Card's own padding, which the road crosses to reach the card's sides.
const cardPadding = spacing.xl;

// The streak as a road of days: it reaches today once the lesson is done, stops at yesterday
// while it is still to do, and starts from today without a streak.
export function StreakCard({ streak }: StreakCardProps) {
  const copy = streakCopy(streak);

  return (
    <Card>
      <View accessible accessibilityLabel={streakAccessibilityLabel(streak)}>
        <View style={styles.header}>
          {copy.title === null ? (
            <StreakCount days={streak.current} size="lg" />
          ) : (
            <AppText variant="cardTitle">{copy.title}</AppText>
          )}
          <StreakRecord streak={streak} />
        </View>
        <AppText variant="body">{copy.hint}</AppText>
        <View style={styles.road}>
          <StreakRoad streak={streak} gutter={cardPadding} />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  // Wraps on a narrow screen or with large system text.
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: spacing.md,
  },
  road: {
    marginTop: spacing.md,
    marginHorizontal: -cardPadding,
  },
});
