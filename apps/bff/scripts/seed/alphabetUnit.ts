import type { SaveExerciseRequest } from '@libras/contracts';

// The lessons of "Alfabeto e numerais": which signs each one teaches and its exercises, in
// order. Exercises name their signs only, so the same plan fills a new database (seed) and
// updates one that already has content (content:alphabet), with the pictures found there.
//
// Each lesson mixes the exercise types instead of asking every sign with the same screen: two
// exercises in a row never have the same type, a type appears at most twice, and every sign is
// answered in at least two different types (checked in alphabetUnit.test.ts).

export interface PlannedExercise {
  id: string;
  fields: SaveExerciseRequest;
}

export interface PlannedLesson {
  id: string;
  title: string;
  signIds: string[];
  exercises: PlannedExercise[];
}

const OPTIONS_PER_CHOICE = 4;

type ExercisePlan = (lesson: { id: string; signIds: readonly string[] }) => PlannedExercise;

const letter = (value: string) => `letter-${value.toLowerCase()}`;
const digit = (value: string) => `number-${value}`;
const letters = (list: string) => [...list].map(letter);
const numbers = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => `number-${from + index}`);

// The distractors are the next signs of the same lesson, so they are signs the learner is
// studying right now. The correct option moves around so it is not always in one spot.
function optionsFor(target: string, lessonSigns: readonly string[]): string[] {
  const index = lessonSigns.indexOf(target);
  if (index < 0) throw new Error(`${target} is not taught in this lesson`);
  if (lessonSigns.length < OPTIONS_PER_CHOICE) {
    throw new Error(`A lesson needs at least ${OPTIONS_PER_CHOICE} signs`);
  }
  const next = [...lessonSigns.slice(index + 1), ...lessonSigns.slice(0, index)];
  const others = next.slice(0, OPTIONS_PER_CHOICE - 1);
  const slot = index % OPTIONS_PER_CHOICE;
  return [...others.slice(0, slot), target, ...others.slice(slot)];
}

const choice =
  (type: 'sign_to_word' | 'word_to_sign') =>
  (target: string): ExercisePlan =>
  ({ id, signIds }) => ({
    id: `${id}:${type}:${target}`,
    fields: { type, signIds: optionsFor(target, signIds), correctSignId: target },
  });
const recognize = choice('sign_to_word');
const produce = choice('word_to_sign');

const match =
  (...signIds: string[]): ExercisePlan =>
  ({ id }) => ({
    id: `${id}:match_pairs:${signIds.join('+')}`,
    fields: { type: 'match_pairs', signIds },
  });

// `keyboard` is the signs offered, in order. Signs with movement stay out of it: their two
// pictures would be too small there.
export const spell =
  (word: string, keyboard: string, signId: (character: string) => string = letter): ExercisePlan =>
  ({ id }) => ({
    id: `${id}:fingerspelling:${word.toLowerCase()}`,
    fields: {
      type: 'fingerspelling',
      signIds: [...keyboard].map(signId),
      spelling: [...word].map(signId),
    },
  });

// Provisional, like the rest of the content: pairs taken from the app's own pictures, to be
// reviewed by a Libras specialist.
const sameHand =
  (shownSignId: string, correctSignId: string, signIds: string[]): ExercisePlan =>
  ({ id }) => ({
    id: `${id}:handshape:${shownSignId}`,
    fields: { type: 'handshape', shownSignId, signIds, correctSignId },
  });

function lesson(
  id: string,
  title: string,
  signIds: string[],
  plans: readonly ExercisePlan[],
): PlannedLesson {
  return { id, title, signIds, exercises: plans.map((plan) => plan({ id, signIds })) };
}

export const ALPHABET_LESSONS: readonly PlannedLesson[] = [
  lesson('alfabeto-vogais', 'Vogais', letters('AEIOU'), [
    recognize(letter('A')),
    produce(letter('O')),
    match(...letters('EIAU')),
    spell('OI', 'UOAIE'),
    recognize(letter('U')),
    produce(letter('E')),
    spell('EU', 'IUOEA'),
  ]),
  lesson('alfabeto-b-g', 'B a G', letters('BCDFG'), [
    recognize(letter('B')),
    produce(letter('D')),
    match(...letters('CFGB')),
    spell('CABO', 'OBDCGA'),
    recognize(letter('F')),
    produce(letter('G')),
    spell('DEDO', 'BEODFA'),
  ]),
  lesson('alfabeto-h-m', 'H a M', letters('HJKLM'), [
    recognize(letter('H')),
    produce(letter('L')),
    match(...letters('JKMH')),
    sameHand(letter('J'), letter('I'), letters('LIMB')),
    recognize(letter('K')),
    produce(letter('M')),
    spell('MALA', 'LBAMUD'),
  ]),
  lesson('alfabeto-n-s', 'N a S', letters('NPQRS'), [
    recognize(letter('Q')),
    produce(letter('N')),
    match(...letters('PRSQ')),
    spell('SAPO', 'PSOANR'),
    recognize(letter('R')),
    produce(letter('P')),
    spell('SINO', 'NOISRU'),
  ]),
  lesson('alfabeto-t-z', 'T a Z', letters('TVWXYZ'), [
    recognize(letter('X')),
    produce(letter('Z')),
    match(...letters('VXYZ')),
    spell('VOTO', 'TVOURP'),
    recognize(letter('Y')),
    produce(letter('W')),
    match(...letters('TWVX')),
    spell('WEB', 'BMWEDV'),
  ]),
  lesson('numeros-0-5', '0 a 5', numbers(0, 5), [
    recognize(digit('3')),
    produce(digit('1')),
    match(...['0', '2', '4', '5'].map(digit)),
    sameHand(digit('0'), letter('O'), letters('CEOA')),
    recognize(digit('5')),
    produce(digit('2')),
    spell('413', '315402', digit),
  ]),
  lesson('numeros-6-10', '6 a 10', numbers(6, 10), [
    recognize(digit('7')),
    produce(digit('9')),
    match(...['6', '7', '8', '10'].map(digit)),
    sameHand(digit('8'), letter('S'), letters('ASCL')),
    recognize(digit('10')),
    produce(digit('8')),
    spell('976', '698754', digit),
  ]),
];
