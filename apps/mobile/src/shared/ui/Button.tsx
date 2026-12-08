import { Pressable, StyleSheet, type ViewStyle } from 'react-native';

import {
  colors,
  depth,
  pressedOffset,
  radius,
  raised,
  sizes,
  spacing,
  type ColorToken,
  type TextVariant,
} from '@/shared/theme';

import { AppText } from './AppText';

// `neutral` is a secondary button with gray text, for the less likely choice of a pair.
// `danger` is the outlined "sign out" button. `inverse` is the white button of the next lesson card.
// `correct` and `wrong` are the filled buttons of the exercise verdict, in its color.
export type ButtonVariant =
  'primary' | 'secondary' | 'neutral' | 'inverse' | 'danger' | 'ghost' | 'correct' | 'wrong';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  accessibilityHint?: string;
};

type Appearance = {
  container: ViewStyle;
  rest: ViewStyle;
  pressed: ViewStyle;
  text: TextVariant;
  textColor: ColorToken;
};

const appearances: Record<ButtonVariant | 'disabled', Appearance> = {
  primary: {
    container: { height: sizes.buttonLg, backgroundColor: colors.action },
    rest: raised(colors.actionDark, depth.lg),
    pressed: { ...raised(colors.actionDark, depth.pressed), ...pressedOffset(depth.lg) },
    text: 'button',
    textColor: 'onBright',
  },
  secondary: {
    container: { height: sizes.buttonMd, backgroundColor: colors.surface },
    rest: raised(colors.borderStrong, depth.md, colors.borderStrong),
    pressed: {
      ...raised(colors.borderStrong, depth.pressed, colors.borderStrong),
      ...pressedOffset(depth.md),
    },
    text: 'buttonSmall',
    textColor: 'action',
  },
  neutral: {
    container: { height: sizes.buttonMd, backgroundColor: colors.surface },
    rest: raised(colors.borderStrong, depth.md, colors.borderStrong),
    pressed: {
      ...raised(colors.borderStrong, depth.pressed, colors.borderStrong),
      ...pressedOffset(depth.md),
    },
    text: 'buttonSmall',
    textColor: 'textMuted',
  },
  inverse: {
    container: { height: sizes.buttonLg, backgroundColor: colors.inverse },
    rest: raised(colors.inverseEdge, depth.lg),
    pressed: { ...raised(colors.inverseEdge, depth.pressed), ...pressedOffset(depth.lg) },
    text: 'button',
    textColor: 'inverseText',
  },
  danger: {
    container: { height: sizes.buttonMd, backgroundColor: colors.surface },
    rest: raised(colors.dangerDark, depth.md, colors.dangerDark),
    pressed: {
      ...raised(colors.dangerDark, depth.pressed, colors.dangerDark),
      ...pressedOffset(depth.md),
    },
    text: 'buttonSmall',
    textColor: 'dangerText',
  },
  correct: {
    container: { height: sizes.buttonLg, backgroundColor: colors.success },
    rest: raised(colors.successDark, depth.lg),
    pressed: { ...raised(colors.successDark, depth.pressed), ...pressedOffset(depth.lg) },
    text: 'button',
    textColor: 'onBright',
  },
  wrong: {
    container: { height: sizes.buttonLg, backgroundColor: colors.danger },
    rest: raised(colors.dangerDark, depth.lg),
    pressed: { ...raised(colors.dangerDark, depth.pressed), ...pressedOffset(depth.lg) },
    text: 'button',
    textColor: 'onBright',
  },
  ghost: {
    container: { height: sizes.minTouchTarget },
    rest: {},
    pressed: { backgroundColor: colors.surfaceSubtle },
    text: 'link',
    textColor: 'textSubtle',
  },
  disabled: {
    container: { height: sizes.buttonLg, backgroundColor: colors.disabled },
    rest: raised(colors.edge, depth.lg),
    pressed: raised(colors.edge, depth.lg),
    text: 'button',
    textColor: 'disabledText',
  },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  accessibilityHint,
}: ButtonProps) {
  const look = appearances[disabled ? 'disabled' : variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.base, look.container, pressed ? look.pressed : look.rest]}
    >
      <AppText variant={look.text} color={look.textColor} align="center" numberOfLines={1}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'stretch',
    minHeight: sizes.minTouchTarget,
    minWidth: sizes.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing['2xl'],
    borderRadius: radius.xl,
  },
});
