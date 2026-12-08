import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { borderWidth, colors, radius, sizes } from '@/shared/theme';
import { AppText, Card, Icon, type CardTone } from '@/shared/ui';

import type { OptionState } from './optionState';

type OptionCardProps = {
  children: ReactNode;
  state: OptionState;
  accessibilityLabel: string;
  disabled: boolean;
  onPress: () => void;
  /** Holding the option; still works after checking, to look at a sign closely. */
  onLongPress?: () => void;
  /** The option is a sign picture instead of a word. */
  sign?: boolean;
  /** Short text on the corner, such as the number of a linked pair. */
  badge?: string | undefined;
};

const tones: Record<OptionState, CardTone> = {
  idle: 'default',
  selected: 'accent',
  correct: 'success',
  wrong: 'danger',
};

// Screen readers hear the outcome too, not only the color change.
const outcomeLabels: Partial<Record<OptionState, string>> = {
  correct: 'resposta certa',
  wrong: 'sua resposta, errada',
};

export function OptionCard({
  children,
  state,
  accessibilityLabel,
  disabled,
  onPress,
  onLongPress,
  sign = false,
  badge,
}: OptionCardProps) {
  const outcome = outcomeLabels[state];

  return (
    <Card
      tone={tones[state]}
      plate={sign}
      selected={state === 'selected' || state === 'wrong'}
      accessibilityLabel={outcome ? `${accessibilityLabel}, ${outcome}` : accessibilityLabel}
      onPress={() => {
        if (!disabled) onPress();
      }}
      onLongPress={onLongPress}
    >
      {children}
      {/* The icon repeats the color so the outcome does not depend on telling green from red. */}
      {state === 'correct' && (
        <CornerMark color={colors.success}>
          <Icon name="check" size="lg" color="onBright" />
        </CornerMark>
      )}
      {state === 'wrong' && (
        <CornerMark color={colors.danger}>
          <Icon name="close" size="lg" color="onBright" />
        </CornerMark>
      )}
      {badge !== undefined && (
        <CornerMark color={colors.accentDark}>
          <AppText variant="subtitle" color="onColor">
            {badge}
          </AppText>
        </CornerMark>
      )}
    </Card>
  );
}

// A round badge on the corner of the option, cut out from it by a ring of the background.
function CornerMark({ color, children }: { color: string; children: ReactNode }) {
  return <View style={[styles.mark, { backgroundColor: color }]}>{children}</View>;
}

const styles = StyleSheet.create({
  mark: {
    position: 'absolute',
    top: -sizes.plateBadgeOffset,
    right: -sizes.plateBadgeOffset,
    width: sizes.plateBadge,
    height: sizes.plateBadge,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 0,
        blurRadius: 0,
        spreadDistance: borderWidth.thick,
        color: colors.background,
      },
    ],
  },
});
