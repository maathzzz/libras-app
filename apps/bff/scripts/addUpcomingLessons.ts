import { parseArgs } from 'node:util';

import { z } from 'zod';

import { buildExercise, shownSignIds } from '../src/modules/authoring/domain/CmsExercise';
import { DrizzleCmsExerciseRepository } from '../src/modules/authoring/infrastructure/DrizzleCmsExerciseRepository';
import { DrizzleCmsOutlineRepository } from '../src/modules/authoring/infrastructure/DrizzleCmsOutlineRepository';
import { DrizzleCmsSignRepository } from '../src/modules/authoring/infrastructure/DrizzleCmsSignRepository';
import { createDatabase, type DbExecutor } from '../src/shared/infrastructure/db/client';
import { UPCOMING_UNITS } from './seed/upcomingUnits';

// Adds the starter lessons of seed/upcomingUnits.ts to a database that already has content
// (the seed only fills an empty one), so those units show on the home, locked until the
// learner gets there. It only adds: a lesson that already exists is left as it is, and the
// lessons and exercises made in the CMS are never touched. New lessons go to the end of their
// unit, visible, with exercises built from the letters in the database.
//
//   pnpm --filter bff content:upcoming            # only shows what would change
//   pnpm --filter bff content:upcoming --apply    # adds the missing lessons
//   pnpm --filter bff content:upcoming --remove   # deletes these lessons, if nobody did them
//
// Learners see the new lessons at once.

const print = (line: string) => process.stdout.write(`${line}\n`);

async function add(db: DbExecutor, apply: boolean): Promise<void> {
  const outline = new DrizzleCmsOutlineRepository(db);
  const exercises = new DrizzleCmsExerciseRepository(db);
  const usedSignIds = UPCOMING_UNITS.flatMap(({ lessons }) =>
    lessons.flatMap((lesson) => lesson.exercises.flatMap(({ fields }) => shownSignIds(fields))),
  );
  const signs = await new DrizzleCmsSignRepository(db).findByIds([...new Set(usedSignIds)]);
  const signsById = new Map(signs.map((sign) => [sign.id, sign]));

  for (const { unitId, lessons } of UPCOMING_UNITS) {
    const existing = await outline.listIds('lesson', unitId);
    if (!existing) {
      print(`\n! Unit ${unitId} does not exist in this database: skipped.`);
      continue;
    }
    print(`\n${unitId}: ${existing.length} lessons now`);

    for (const lesson of lessons) {
      if (existing.includes(lesson.id)) {
        print(`  = ${lesson.id} already exists: left as it is`);
        continue;
      }
      // Built in the simulation too, so a missing sign shows up before anything changes.
      const built = lesson.exercises.map(({ id, fields }) => buildExercise(id, fields, signsById));
      print(`  + ${lesson.id} "${lesson.title}" (${built.length} exercises, visible)`);
      for (const exercise of built) print(`      ${exercise.id}`);
      if (!apply) continue;

      await outline.create('lesson', { id: lesson.id, parentId: unitId, title: lesson.title });
      for (const exercise of built) await exercises.create(lesson.id, exercise);
      await outline.setVisible('lesson', lesson.id, true);
    }
  }
}

// Deletes only the lessons of this plan; the delete refuses a lesson a learner already did.
async function remove(db: DbExecutor): Promise<void> {
  const outline = new DrizzleCmsOutlineRepository(db);
  for (const { lessons } of UPCOMING_UNITS) {
    for (const { id } of lessons) {
      const outcome = await outline.delete('lesson', id);
      if (outcome === 'deleted') print(`- ${id} deleted`);
      if (outcome === 'notFound') print(`  ${id} not found`);
      if (outcome === 'hasProgress')
        print(`! ${id} kept: a learner already did it (hide it in the CMS)`);
    }
  }
}

const { values } = parseArgs({
  options: {
    apply: { type: 'boolean', default: false },
    remove: { type: 'boolean', default: false },
  },
});
const { DATABASE_URL } = z
  .object({ DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }) })
  .parse(process.env);
const database = createDatabase(DATABASE_URL);

try {
  if (values.remove) {
    await database.db.transaction((tx) => remove(tx));
    print('\nDone.');
  } else {
    await database.db.transaction((tx) => add(tx, values.apply));
    print(values.apply ? '\nDone.' : '\nNothing was changed. Run again with --apply to add them.');
  }
} finally {
  await database.close();
}
