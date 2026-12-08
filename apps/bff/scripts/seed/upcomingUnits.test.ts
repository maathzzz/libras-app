import { describe, expect, it } from 'vitest';

import { buildExercise } from '../../src/modules/authoring/domain/CmsExercise';
import { buildSeedContent } from './content';
import { UPCOMING_UNITS } from './upcomingUnits';

const LETTERS_WITH_MOVEMENT = /[HJKXYZ]/;
const lessons = UPCOMING_UNITS.flatMap((unit) => unit.lessons);
const exercises = lessons.flatMap((lesson) => lesson.exercises);

describe('upcoming units', () => {
  it('gives two lessons to each of the three units after "Saudações"', () => {
    expect(UPCOMING_UNITS.map(({ unitId, lessons: planned }) => [unitId, planned.length])).toEqual([
      ['objetos-do-cotidiano', 2],
      ['familia-e-parentes', 2],
      ['conversa-1', 2],
    ]);
  });

  it('uses lesson ids of its own, apart from the alphabet and from each other', () => {
    const ids = lessons.map((lesson) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(exercises.map((exercise) => [exercise.id, exercise] as const))(
    '%s offers every letter of the word, without letters with movement',
    (_, { fields }) => {
      if (fields.type !== 'fingerspelling') throw new Error('only fingerspelling is planned');
      const keyboard = new Set(fields.signIds);

      expect(keyboard.size).toBe(fields.signIds.length);
      expect(fields.signIds.length).toBeGreaterThanOrEqual(2);
      expect(fields.signIds.length).toBeLessThanOrEqual(6);
      expect(fields.spelling.every((signId) => keyboard.has(signId))).toBe(true);
      expect(fields.spelling.join('').toUpperCase()).not.toMatch(LETTERS_WITH_MOVEMENT);
    },
  );

  it('builds every exercise with the seed letters', () => {
    const { signs } = buildSeedContent();
    const signsById = new Map(
      signs.map(({ imagePaths, ...sign }) => [sign.id, { ...sign, imageUrls: imagePaths }]),
    );

    for (const { id, fields } of exercises) {
      expect(() => buildExercise(id, fields, signsById)).not.toThrow();
    }
  });
});
