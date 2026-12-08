import { useState } from 'react';
import { Pressable, StyleSheet, View, type BoxShadowValue } from 'react-native';
import Svg from 'react-native-svg';

import {
  borderWidth,
  colors,
  depth,
  radius,
  raised,
  sizes,
  spacing,
  trailColors,
} from '@/shared/theme';
import { AppText, Flower, Hill, Icon, Pill, SkyGradient, Stars, Tree } from '@/shared/ui';

import type { findAvatar } from '../content/avatars';
import { Avatar } from './Avatar';

type IdentityCardProps = {
  name: string;
  level: string;
  avatar: ReturnType<typeof findAvatar>;
  onAvatarPress: () => void;
};

// A ring in the card's color that separates the avatar from the band, then a thin outer line.
const avatarRings: BoxShadowValue[] = [
  {
    offsetX: 0,
    offsetY: 0,
    blurRadius: 0,
    spreadDistance: sizes.profileAvatarRing,
    color: colors.surface,
  },
  {
    offsetX: 0,
    offsetY: 0,
    blurRadius: 0,
    spreadDistance: sizes.profileAvatarRing + borderWidth.hairline * 2,
    color: colors.border,
  },
];

// The avatar stands on a strip of the module map's countryside. The pencil, in the color of
// what to touch, shows that it can be changed.
export function IdentityCard({ name, level, avatar, onAvatarPress }: IdentityCardProps) {
  return (
    <View style={[styles.card, raised(colors.edge, depth.md)]}>
      <Banner />
      <View style={styles.body}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Trocar avatar. Atual: ${avatar.name}`}
          onPress={onAvatarPress}
          style={[styles.avatar, { boxShadow: avatarRings }]}
        >
          {({ pressed }) => (
            <>
              <Avatar id={avatar.id} size={sizes.profileAvatar} />
              <View style={[styles.pencil, pressed && styles.pencilPressed]}>
                <Icon name="edit" size="md" color="onBright" />
              </View>
            </>
          )}
        </Pressable>
        <AppText variant="headingStrong" align="center" accessibilityRole="header">
          {name}
        </AppText>
        {/* The pill aligns itself to the start; a centered row puts it under the name. */}
        <View style={styles.levelRow}>
          <Pill label={level} icon="chart" accessibilityLabel={`Nível: ${level}`} />
        </View>
      </View>
    </View>
  );
}

const [orange, , teal, gold] = trailColors.flowers;

// Decorative; drawn once its width is known.
function Banner() {
  const [width, setWidth] = useState(0);
  const h = sizes.profileBanner;

  return (
    <View
      style={styles.banner}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      {width > 0 && (
        <Svg width={width} height={h}>
          <SkyGradient id="profile-sky" width={width} height={h} skyHeight={h * 0.45} />
          <Stars x={width * 0.2} y={30} scale={0.7} />
          <Stars x={width - 64} y={24} scale={0.9} />
          <Hill cx={20} cy={h + 14} rx={110} ry={46} />
          <Hill cx={width - 10} cy={h + 18} rx={120} ry={52} />
          <Hill cx={width - 30} cy={h + 26} rx={80} ry={40} inner />
          <Tree x={36} y={h - 30} scale={0.85} />
          <Tree x={70} y={h - 18} scale={0.6} />
          <Tree x={width - 44} y={h - 40} scale={1} />
          <Tree x={width - 82} y={h - 22} scale={0.65} />
          <Flower x={104} y={h - 12} color={orange} />
          <Flower x={width - 120} y={h - 10} color={gold} />
          <Flower x={14} y={h - 8} color={teal} />
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius['4xl'],
    backgroundColor: colors.surface,
  },
  // Rounded and clipped on its own instead of clipping the card, which would also clip the
  // card's edge.
  banner: {
    height: sizes.profileBanner,
    overflow: 'hidden',
    borderTopLeftRadius: radius['4xl'],
    borderTopRightRadius: radius['4xl'],
    backgroundColor: trailColors.meadow,
  },
  body: {
    alignItems: 'center',
    gap: spacing.lg,
    // Pulls the avatar up so its top half sits on the band.
    marginTop: -sizes.profileAvatar / 2,
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing['3xl'],
  },
  levelRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  avatar: {
    borderRadius: radius.pill,
  },
  pencil: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: sizes.avatarBadge,
    height: sizes.avatarBadge,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.action,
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
  pencilPressed: {
    backgroundColor: colors.actionDark,
  },
});
