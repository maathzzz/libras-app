import { StyleSheet, View } from 'react-native';

import { daysLabel, formatXp } from '@/features/home';
import { Avatar, useAvatar } from '@/features/profile';
import { sizes, spacing } from '@/shared/theme';
import { AppText, Card } from '@/shared/ui';

import { PillButton } from './PillButton';

type ProfileCardProps = {
  name: string;
  totalXp: number | null;
  streakDays: number | null;
  onEdit: () => void;
};

function statsLine(totalXp: number | null, streakDays: number | null): string | null {
  if (totalXp === null || streakDays === null) return null;
  return `${formatXp(totalXp)} XP · sequência de ${daysLabel(streakDays)}`;
}

// Shows the avatar picked on the profile tab, or its silhouette, in place of the design's
// initials.
export function ProfileCard({ name, totalXp, streakDays, onEdit }: ProfileCardProps) {
  const avatar = useAvatar();
  const stats = statsLine(totalXp, streakDays);

  return (
    <Card>
      <View style={styles.row}>
        <Avatar id={avatar.id} size={sizes.avatar} />
        <View style={styles.text}>
          <AppText variant="subtitle">{name}</AppText>
          {stats && <AppText variant="caption">{stats}</AppText>}
        </View>
        <PillButton label="Editar" accessibilityLabel="Editar perfil" onPress={onEdit} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  text: {
    flex: 1,
  },
});
