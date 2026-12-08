import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { colors, depth, radius, raised, sizes, spacing } from '@/shared/theme';
import { AppText, useSignZoom } from '@/shared/ui';

import { SignSequence } from '../components/SignSequence';
import { lessonGutter, optionGap, optionPadding, verdictRoom } from './layout';
import { OptionCard } from './OptionCard';
import { optionState } from './optionState';
import type { ExerciseProps } from './types';

const columns = 2;

// "Qual destes sinais usa a mesma mão de J?": two signs can share the handshape and differ only
// in the movement or in the position. The names of the options appear after checking, so the
// learner finds out which sign it was.
export function Handshape({
  exercise,
  answer,
  checked,
  onAnswerChange,
}: ExerciseProps<'handshape'>) {
  const { sign, options } = exercise;
  const { width } = useWindowDimensions();
  const zoom = useSignZoom();
  const contentWidth = width - lessonGutter * 2;
  const cardWidth = (contentWidth - optionGap) / columns;
  const context = { chosenId: answer?.optionId, correctId: exercise.correctOptionId, checked };

  return (
    <View style={[styles.container, checked && styles.checked]}>
      <View style={styles.prompt}>
        <AppText variant="kicker">Compare as mãos</AppText>
        <AppText variant="heading" accessibilityRole="header">
          {`Qual destes sinais usa a mesma mão de ${sign.label}?`}
        </AppText>
      </View>
      <Pressable accessible={false} onLongPress={() => zoom(sign.images)} style={styles.signCard}>
        <SignSequence
          images={sign.images}
          width={contentWidth - optionPadding * 2}
          maxFrameSize={sizes.handshapeFrame}
        />
      </Pressable>
      <View style={styles.grid}>
        {options.map((option, index) => {
          const alt = option.images.map((image) => image.alt).join(', ');
          return (
            <View key={option.id} style={{ width: cardWidth }}>
              <OptionCard
                sign
                state={optionState(option.id, context)}
                accessibilityLabel={`Opção ${index + 1}: ${checked ? `${option.label}, ` : ''}${alt}`}
                disabled={checked}
                onPress={() => onAnswerChange({ type: 'handshape', optionId: option.id })}
                onLongPress={() => zoom(option.images)}
              >
                <SignSequence
                  images={option.images}
                  width={cardWidth - optionPadding * 2}
                  maxFrameSize={sizes.optionSignFrame}
                />
                {checked && (
                  <AppText variant="subtitle" color="onPlate" align="center">
                    {option.label}
                  </AppText>
                )}
              </OptionCard>
            </View>
          );
        })}
      </View>
      <AppText variant="caption" align="center">
        Olhe só a forma da mão, sem contar o movimento
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing['2xl'],
  },
  checked: {
    paddingBottom: verdictRoom,
  },
  prompt: {
    gap: spacing.xs,
  },
  signCard: {
    padding: optionPadding,
    borderRadius: radius['4xl'],
    backgroundColor: colors.plate,
    ...raised(colors.edge, depth.md),
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: optionGap,
  },
});
