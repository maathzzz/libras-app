import { useEffect, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, depth, duration, radius, spacing } from '@/shared/theme';

export type BottomSheetTone = 'default' | 'success' | 'danger';

type BottomSheetProps = {
  children: ReactNode;
  tone?: BottomSheetTone;
};

const looks: Record<BottomSheetTone, { background: string; edge: string }> = {
  default: { background: colors.surface, edge: colors.surface },
  success: { background: colors.successVivid, edge: colors.success },
  danger: { background: colors.dangerVivid, edge: colors.danger },
};

// Panel pinned to the bottom of the parent, over its content. The parent decides when it
// is shown; it slides in so the change is noticed without sound.
//
// The slide is a shared value, not an `entering` layout animation: on Android the layout
// animation sometimes never ran and left the sheet off screen, hiding the lesson's
// "Continuar" button with no way forward.
export function BottomSheet({ children, tone = 'default' }: BottomSheetProps) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const shown = useSharedValue(0);

  useEffect(() => {
    shown.value = withTiming(1, { duration: duration.sheet });
  }, [shown]);

  const slideStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - shown.value) * height }],
  }));

  return (
    <Animated.View
      accessibilityViewIsModal
      style={[styles.rim, { backgroundColor: looks[tone].edge }, slideStyle]}
    >
      <View
        style={[
          styles.sheet,
          {
            backgroundColor: looks[tone].background,
            paddingBottom: spacing['3xl'] + insets.bottom,
          },
        ]}
      >
        {children}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // The rim is a layer in the tone's color peeking out above the sheet, not a top border:
  // with rounded corners, React Native thins a top-only border to nothing along the curve.
  // On the default sheet the rim matches the background and does not show.
  rim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: depth.md,
    borderTopLeftRadius: radius['4xl'],
    borderTopRightRadius: radius['4xl'],
  },
  sheet: {
    gap: spacing.md,
    paddingTop: spacing['3xl'],
    paddingHorizontal: spacing['3xl'],
    borderTopLeftRadius: radius['4xl'],
    borderTopRightRadius: radius['4xl'],
  },
});
