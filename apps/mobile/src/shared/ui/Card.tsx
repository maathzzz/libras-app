import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import {
  borderWidth,
  colors,
  depth,
  pressedOffset,
  radius,
  raised,
  sizes,
  spacing,
} from '@/shared/theme';

// `accent` marks a selected option; `success`/`danger` mark a checked answer.
export type CardTone = 'default' | 'accent' | 'success' | 'danger';

type CardProps = {
  children: ReactNode;
  tone?: CardTone;
  onPress?: () => void;
  /** Only for a card that also has onPress. */
  onLongPress?: (() => void) | undefined;
  accessibilityLabel?: string;
  selected?: boolean;
  /** White card for an option that is a sign picture; the tone shows as a ring around it. */
  plate?: boolean;
};

type ToneLook = {
  background: string;
  /** Solid color and its darker edge, for the ring of an option the learner can touch. */
  ring?: string;
  ringEdge?: string;
};

const tones: Record<CardTone, ToneLook> = {
  default: { background: colors.surface },
  accent: { background: colors.accentSoft, ring: colors.accent, ringEdge: colors.accentDark },
  success: { background: colors.successSoft, ring: colors.success, ringEdge: colors.successDark },
  danger: { background: colors.dangerSoft, ring: colors.danger, ringEdge: colors.dangerDark },
};

// The ring stands off the white plate, so it reads against the dark background and not
// against the white.
function plateRing(color: string): ViewStyle {
  const ring = { offsetX: 0, offsetY: 0, blurRadius: 0 };
  return {
    boxShadow: [
      { ...ring, spreadDistance: sizes.plateRingGap, color: colors.background },
      { ...ring, spreadDistance: sizes.plateRingGap + sizes.plateRing, color },
    ],
  };
}

function optionShadow({ ring, ringEdge }: ToneLook, plate: boolean, pressed: boolean): ViewStyle {
  if (plate && ring) return plateRing(ring);

  const size = pressed ? depth.pressed : depth.md;
  return ring && ringEdge
    ? raised(ringEdge, size, ring, borderWidth.thick)
    : raised(colors.edge, size, colors.borderSubtle);
}

export function Card({
  children,
  tone = 'default',
  onPress,
  onLongPress,
  accessibilityLabel,
  selected,
  plate = false,
}: CardProps) {
  const look = tones[tone];
  const backgroundColor = plate ? colors.plate : look.background;

  if (!onPress) {
    return (
      <View style={[styles.base, { backgroundColor }, raised(colors.edge, depth.sm)]}>
        {children}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.base,
        styles.pressable,
        { backgroundColor },
        optionShadow(look, plate, pressed),
        pressed && pressedOffset(depth.md),
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    gap: spacing.sm,
    padding: spacing.xl,
    borderRadius: radius['2xl'],
  },
  pressable: {
    minHeight: sizes.minTouchTarget,
  },
});
