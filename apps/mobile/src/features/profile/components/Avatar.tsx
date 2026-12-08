import { StyleSheet, View } from 'react-native';

import { colors, radius, sizes } from '@/shared/theme';
import { Icon } from '@/shared/ui';

import type { AvatarId } from '../content/avatars';
import { AvatarArt } from './AvatarArt';

type AvatarProps = {
  id: AvatarId;
  size: number;
};

// Decorative: the control around it carries the accessible label.
export function Avatar({ id, size }: AvatarProps) {
  return (
    <View
      style={[styles.circle, { width: size, height: size }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {id === 'default' ? (
        // Icons come in fixed sizes; scaling keeps the silhouette's proportion to the circle.
        <View style={{ transform: [{ scale: size / sizes.profileAvatar }] }}>
          <Icon name="person" size="xl" color="locked" />
        </View>
      ) : (
        <AvatarArt animal={id} size={size} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: radius.pill,
    backgroundColor: colors.lockedSurface,
  },
});
