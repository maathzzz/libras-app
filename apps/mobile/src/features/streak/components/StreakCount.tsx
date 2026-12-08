import { StyleSheet, View } from 'react-native';

import { spacing } from '@/shared/theme';
import { AppText } from '@/shared/ui';

type StreakCountProps = {
  days: number;
  size?: 'md' | 'lg';
};

// "7 dias seguidos", with the number in the streak's color.
export function StreakCount({ days, size = 'md' }: StreakCountProps) {
  return (
    <View style={styles.row}>
      <AppText variant={size === 'lg' ? 'streakCount' : 'headingStrong'} color="warning">
        {days}
      </AppText>
      <AppText variant="subtitle">{days === 1 ? 'dia seguido' : 'dias seguidos'}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.xs,
  },
});
