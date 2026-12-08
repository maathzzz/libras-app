import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { sizes, spacing } from '@/shared/theme';
import { AppText, useSignZoom } from '@/shared/ui';

import { SignSequence } from '../components/SignSequence';
import { lessonGutter, optionGap, optionPadding, verdictRoom } from './layout';
import { OptionCard } from './OptionCard';
import type { OptionState } from './optionState';
import { emptyPairing, shuffledWords, tapCard, type PairSide } from './pairing';
import type { ExerciseProps } from './types';

const columns = 2;

// Signs on the left, words on the right. Linked cards share a number. After checking, each
// word moves beside its sign, so the learner reads the right pairs row by row.
export function MatchPairs({ exercise, checked, onAnswerChange }: ExerciseProps<'match_pairs'>) {
  const { pairs } = exercise;
  const { width } = useWindowDimensions();
  const zoom = useSignZoom();
  const cardWidth = (width - lessonGutter * 2 - optionGap) / columns;
  // Unfinished links live here: the lesson only knows complete answers.
  const [pairing, setPairing] = useState(emptyPairing);
  const [shuffled] = useState(() => shuffledWords(pairs));
  const words = checked ? pairs : shuffled;

  const onTap = (side: PairSide, id: string) => {
    const next = tapCard(pairing, side, id);
    setPairing(next);
    onAnswerChange(
      next.matches.length === pairs.length
        ? { type: 'match_pairs', matches: [...next.matches] }
        : null,
    );
  };

  const isRight = (id: string) =>
    pairing.matches.some((match) => match.signId === id && match.wordId === id);
  const stateOf = (side: PairSide, id: string): OptionState => {
    // The word is the right one for the sign beside it, so only the sign can be wrong.
    if (checked) return side === 'word' || isRight(id) ? 'correct' : 'wrong';
    return pairing.active?.side === side && pairing.active.id === id ? 'selected' : 'idle';
  };
  // The number of a link is the row of its sign.
  const numberOf = (side: PairSide, id: string): string | undefined => {
    const match = pairing.matches.find(({ signId, wordId }) =>
      side === 'sign' ? signId === id : wordId === id,
    );
    if (checked || !match) return undefined;
    return String(pairs.findIndex((pair) => pair.id === match.signId) + 1);
  };
  const cardProps = (side: PairSide, id: string, label: string) => {
    const number = numberOf(side, id);
    return {
      state: stateOf(side, id),
      badge: number,
      accessibilityLabel: number ? `${label}, par ${number}` : label,
      disabled: checked,
      onPress: () => onTap(side, id),
    };
  };

  return (
    <View style={[styles.container, checked && styles.checked]}>
      <View style={styles.prompt}>
        <AppText variant="kicker">{`${pairing.matches.length} de ${pairs.length} pares`}</AppText>
        <AppText variant="heading" accessibilityRole="header">
          Ligue cada sinal ao seu significado
        </AppText>
      </View>
      <View style={styles.rows}>
        {pairs.map((pair, index) => {
          const word = words[index] ?? pair;
          const alt = pair.images.map((image) => image.alt).join(', ');
          return (
            <View key={pair.id} style={styles.row}>
              <View style={{ width: cardWidth }}>
                <OptionCard
                  sign
                  {...cardProps('sign', pair.id, `Sinal ${index + 1}: ${alt}`)}
                  onLongPress={() => zoom(pair.images)}
                >
                  <SignSequence
                    images={pair.images}
                    width={cardWidth - optionPadding * 2}
                    maxFrameSize={sizes.matchSignFrame}
                  />
                </OptionCard>
              </View>
              <View style={{ width: cardWidth }}>
                <OptionCard {...cardProps('word', word.id, word.label)}>
                  <AppText variant="heading" align="center">
                    {word.label}
                  </AppText>
                </OptionCard>
              </View>
            </View>
          );
        })}
      </View>
      <AppText variant="caption" align="center">
        {checked
          ? 'Cada sinal está ao lado do seu significado'
          : 'Toque em um sinal e no significado dele. Para desfazer, toque de novo.'}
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
  rows: {
    gap: optionGap,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: optionGap,
  },
});
