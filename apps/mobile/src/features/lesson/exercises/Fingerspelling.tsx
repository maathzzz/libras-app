import { useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { borderWidth, colors, radius, sizes, spacing } from '@/shared/theme';
import { AppText, Button, SignImage, useSignZoom } from '@/shared/ui';

import { SignSequence } from '../components/SignSequence';
import { lessonGutter, optionGap, optionPadding } from './layout';
import { OptionCard } from './OptionCard';
import type { ExerciseOf, ExerciseProps } from './types';

const slotGap = spacing.xs;

type Option = ExerciseOf<'fingerspelling'>['options'][number];
type SlotState = 'idle' | 'correct' | 'wrong';

const slotBorders: Record<SlotState, string> = {
  idle: colors.borderStrong,
  correct: colors.success,
  wrong: colors.danger,
};
// Screen readers hear the outcome too, not only the color change.
const slotOutcomes: Record<SlotState, string> = {
  idle: '',
  correct: ', certa',
  wrong: ', errada',
};

// The learner spells the word by touching one sign per letter: each touch fills the next slot,
// and a sign can be used again. Numbers work the same way, one digit at a time.
export function Fingerspelling({
  exercise,
  checked,
  onAnswerChange,
}: ExerciseProps<'fingerspelling'>) {
  const { options, correctOptionIds, word } = exercise;
  const { width } = useWindowDimensions();
  const zoom = useSignZoom();
  const contentWidth = width - lessonGutter * 2;
  const columns = options.length > 4 ? 3 : 2;
  const cardWidth = (contentWidth - optionGap * (columns - 1)) / columns;
  // Unfinished words live here: the lesson only knows complete answers.
  const [spelled, setSpelled] = useState<readonly string[]>([]);

  const isNumber = /^\d+$/.test(word);
  const optionsById = new Map(options.map((option) => [option.id, option]));
  const correctSigns = correctOptionIds.map((id) => optionsById.get(id));
  const labels = correctSigns.map((sign) => sign?.label ?? '');
  const isRight = (index: number) => spelled[index] === correctOptionIds[index];
  const allRight = correctOptionIds.every((_, index) => isRight(index));

  const change = (next: readonly string[]) => {
    setSpelled(next);
    onAnswerChange(
      next.length === correctOptionIds.length
        ? { type: 'fingerspelling', optionIds: [...next] }
        : null,
    );
  };
  const slotState = (index: number): SlotState => {
    if (!checked) return 'idle';
    return isRight(index) ? 'correct' : 'wrong';
  };

  return (
    <View style={styles.container}>
      <View style={styles.prompt}>
        <AppText variant="kicker">
          {isNumber ? 'Um algarismo por vez' : 'Uma letra por vez'}
        </AppText>
        <AppText variant="heading" accessibilityRole="header">
          {isNumber ? `Forme o número ${word}` : `Soletre ${word.toLocaleUpperCase('pt-BR')}`}
        </AppText>
      </View>
      <SignSlots
        width={contentWidth}
        labels={labels}
        signs={correctOptionIds.map((_, index) => optionsById.get(spelled[index] ?? ''))}
        stateOf={slotState}
      />
      {checked && !allRight && (
        <View style={styles.prompt}>
          <AppText variant="subtitle" align="center">
            Resposta certa
          </AppText>
          <SignSlots
            width={contentWidth}
            labels={labels}
            signs={correctSigns}
            stateOf={() => 'correct'}
          />
        </View>
      )}
      {/* The keyboard leaves after checking, so the verdict never covers the answer. */}
      {!checked && (
        <>
          <View style={styles.keyboard}>
            {options.map((option, index) => (
              <View key={option.id} style={{ width: cardWidth }}>
                <OptionCard
                  sign
                  state="idle"
                  accessibilityLabel={`Opção ${index + 1}: ${option.images.map((image) => image.alt).join(', ')}`}
                  disabled={spelled.length === correctOptionIds.length}
                  onPress={() => change([...spelled, option.id])}
                  onLongPress={() => zoom(option.images)}
                >
                  <SignSequence
                    images={option.images}
                    width={cardWidth - optionPadding * 2}
                    maxFrameSize={sizes.optionSignFrame}
                  />
                </OptionCard>
              </View>
            ))}
          </View>
          {spelled.length > 0 ? (
            <Button
              variant="ghost"
              label={isNumber ? 'Apagar o último algarismo' : 'Apagar a última letra'}
              onPress={() => change(spelled.slice(0, -1))}
            />
          ) : (
            <AppText variant="caption" align="center">
              Toque nos sinais na ordem certa. Um sinal pode ser usado mais de uma vez.
            </AppText>
          )}
        </>
      )}
    </View>
  );
}

type SignSlotsProps = {
  width: number;
  /** The letters of the word, under each slot. */
  labels: readonly string[];
  signs: readonly (Option | undefined)[];
  stateOf: (index: number) => SlotState;
};

function SignSlots({ width, labels, signs, stateOf }: SignSlotsProps) {
  const zoom = useSignZoom();
  const count = labels.length;
  const size = Math.min(sizes.spellingSlot, (width - slotGap * (count - 1)) / count);

  return (
    <View style={styles.slots}>
      {labels.map((label, index) => {
        const state = stateOf(index);
        const image = signs[index]?.images[0];
        return (
          <Pressable
            key={index}
            accessible
            accessibilityLabel={`${label}: ${image?.alt ?? 'vazio'}${slotOutcomes[state]}`}
            onLongPress={() => {
              const sign = signs[index];
              if (sign) zoom(sign.images);
            }}
            style={styles.slot}
          >
            <View
              style={[
                styles.slotFrame,
                { width: size, height: size, borderColor: slotBorders[state] },
              ]}
            >
              {image && <SignImage image={image} size={size - borderWidth.thick * 2} compact />}
            </View>
            <AppText variant="subtitle">{label}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing['2xl'],
  },
  prompt: {
    gap: spacing.xs,
  },
  slots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: slotGap,
  },
  slot: {
    alignItems: 'center',
    gap: spacing['2xs'],
  },
  slotFrame: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borderWidth.thick,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  keyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: optionGap,
  },
});
