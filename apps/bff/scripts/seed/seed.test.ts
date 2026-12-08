import { readFile } from 'node:fs/promises';

import { describe, expect, it } from 'vitest';

import { ALPHABET_LESSONS } from './alphabetUnit';
import { buildSeedContent } from './content';
import { renderSeedSql, SEED_FILE } from './seedSql';

describe('seed content', () => {
  const content = buildSeedContent();

  it('has the five units of the course, in order', () => {
    expect(content.units.map((unit) => unit.title)).toEqual([
      'Alfabeto e numerais',
      'Saudações',
      'Objetos do cotidiano',
      'Família e parentes',
      'Conversa 1',
    ]);
  });

  it('gives lessons to every unit but "Saudações", which gets them in the CMS', () => {
    const unitsWithLessons = new Set(content.lessons.map((lesson) => lesson.unitId));
    expect(content.units.filter((unit) => !unitsWithLessons.has(unit.id)).map((u) => u.id)).toEqual(
      ['saudacoes'],
    );
  });

  it('teaches every letter and the numbers 0 to 10', () => {
    const taught = new Set(ALPHABET_LESSONS.flatMap((lesson) => lesson.signIds));
    expect(taught).toEqual(new Set(content.signs.map((sign) => sign.id)));
    expect(content.signs).toHaveLength(26 + 11);
  });

  it('only uses known signs and unique exercise ids', () => {
    const signIds = new Set(content.signs.map((sign) => sign.id));
    const exerciseIds = content.exercises.map(({ payload }) => payload.id);

    expect(new Set(exerciseIds).size).toBe(exerciseIds.length);
    for (const exercise of content.exercises) {
      expect(exercise.signIds.every((id) => signIds.has(id))).toBe(true);
    }
  });

  it('describes the numbers and leaves the letters for the specialist', () => {
    const described = content.signs.filter((sign) => sign.description !== null);

    expect(described.map((sign) => sign.id)).toEqual(
      Array.from({ length: 11 }, (_, value) => `number-${value}`),
    );
  });

  it('teaches the whole alphabet in the alphabet study, in a known group', () => {
    const [study] = content.studies;
    const labels = study?.pages
      .flatMap((page) => page.blocks)
      .flatMap((block) => (block.type === 'sign' ? [block.label] : []));

    expect(content.studies).toHaveLength(1);
    expect(content.studyGroups.map((group) => group.id)).toContain(study?.groupId);
    expect(labels?.join('')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  });

  it('copies the sign description into the study sign blocks', () => {
    const descriptions = new Map(content.signs.map((sign) => [sign.label, sign.description]));
    const blocks = content.studies
      .flatMap((study) => study.pages)
      .flatMap((page) => page.blocks)
      .flatMap((block) => (block.type === 'sign' ? [block] : []));

    for (const block of blocks) {
      expect(block.description ?? null).toBe(descriptions.get(block.label));
    }
  });

  it('matches the committed supabase/seed.sql', async () => {
    // Fails when content.ts changes without running `pnpm --filter bff db:seed:generate`.
    const committed = await readFile(SEED_FILE, 'utf8');
    expect(committed.replaceAll('\r\n', '\n')).toBe(renderSeedSql(content));
  });
});
