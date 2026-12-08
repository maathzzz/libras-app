import {
  Exercise,
  LessonBundle,
  SignImage,
  StudyGuide,
  type SignImageSequence,
  type StudyBlock,
  type StudyPage,
} from '@libras/contracts';

import { buildExercise, shownSignIds } from '../../src/modules/authoring/domain/CmsExercise';
import { ALPHABET_LESSONS } from './alphabetUnit';
import { UPCOMING_UNITS, type PlannedUnit } from './upcomingUnits';

// Seed content for the development project. "Alfabeto e numerais" has its full plan;
// "Objetos do cotidiano", "Família e parentes" and "Conversa 1" have fingerspelling starter
// lessons (upcomingUnits.ts). "Saudações" gets its lessons in the CMS.

export interface SeedSign {
  id: string;
  label: string;
  imagePaths: string[];
  alt: string;
  // Visible text on how to perform the sign. Null while nobody has written it.
  description: string | null;
}

export interface SeedExercise {
  lessonId: string;
  position: number;
  payload: Exercise;
  signIds: string[];
}

export interface SeedContent {
  course: { id: string; title: string; position: number };
  units: { id: string; courseId: string; title: string; position: number }[];
  lessons: { id: string; unitId: string; title: string; position: number }[];
  signs: SeedSign[];
  exercises: SeedExercise[];
  studyGroups: SeedStudyGroup[];
  studies: SeedStudy[];
}

export interface SeedStudyGroup {
  id: string;
  title: string;
  position: number;
}

export interface SeedStudy {
  id: string;
  groupId: string;
  position: number;
  title: string;
  description: string;
  pages: StudyPage[];
}

// Signs whose picture is already in the public `signs` bucket of the development project, as
// `<sign id>.webp`. The same files ship with the app (apps/mobile/assets/images/hand-signs).
// Only single-frame signs so far, so the file has no frame number.
const UPLOADED_SIGNS = new Set([
  'letter-a',
  'letter-b',
  'letter-c',
  'letter-d',
  'letter-e',
  'letter-f',
  'number-1',
  'number-2',
  'number-3',
  'number-4',
]);
const SIGNS_BUCKET_URL = 'https://smbrmnevkdqpxkparxon.supabase.co/storage/v1/object/public/signs';

// The others have no picture yet. `.invalid` never resolves (RFC 2606), so the app shows its
// placeholder with the alt text, as it does with its own mocks.
const placeholderPath = (signId: string, frame: number) =>
  `https://placeholder.invalid/signs/${signId}-${frame}.png`;

function imagePathsOf(signId: string, frames: number): string[] {
  if (UPLOADED_SIGNS.has(signId) && frames === 1) return [`${SIGNS_BUCKET_URL}/${signId}.webp`];
  return Array.from({ length: frames }, (_, index) => placeholderPath(signId, index + 1));
}

// Provisional: needs review by a Libras specialist, like the rest of this text. The alt text
// describes the hand, not the answer, so it does not give the exercise away.
const LETTER_ALT = 'Mão formando uma letra do alfabeto manual';
const LETTERS_WITH_MOVEMENT = new Set(['H', 'J', 'K', 'X', 'Y', 'Z']);

const NUMBER_ALTS = [
  'Dedos curvados formando um círculo com o polegar',
  'Indicador estendido, demais dedos fechados',
  'Indicador e médio estendidos, em V',
  'Indicador, médio e anelar estendidos',
  'Quatro dedos estendidos, polegar dobrado sobre a palma',
  'Mão aberta, cinco dedos estendidos e afastados',
  'Indicador, médio e anelar estendidos com o polegar; mínimo dobrado',
  'Indicador e médio estendidos com o polegar; anelar e mínimo dobrados',
  'Indicador e polegar estendidos, demais dedos dobrados',
  'Dedos curvados em garra, polegar afastado',
  'Indicador estendido com o polegar para cima, com um pequeno balanço',
] as const;

// Provisional, like the alt texts: they need review by a Libras specialist. The letters have
// none yet: a wrong description would teach the wrong hand, so they wait for the specialist.
const NUMBER_DESCRIPTIONS = [
  'Dedos curvados formando um círculo com o polegar. Palma para o interlocutor, sem movimento.',
  'Indicador estendido, demais dedos fechados. Palma para o interlocutor.',
  'Indicador e médio estendidos, em V. Palma para o interlocutor.',
  'Indicador, médio e anelar estendidos. Palma para o interlocutor.',
  'Quatro dedos estendidos, polegar dobrado sobre a palma.',
  'Mão aberta, cinco dedos estendidos e afastados.',
  'Indicador, médio e anelar estendidos com o polegar; mínimo dobrado.',
  'Indicador e médio estendidos com o polegar; anelar e mínimo dobrados.',
  'Indicador e polegar estendidos, demais dobrados. Palma para o interlocutor.',
  'Dedos curvados em garra, polegar afastado. Palma para o interlocutor.',
  'Indicador estendido com o polegar para cima; pequeno movimento de balanço.',
] as const;

function letterSign(letter: string): SeedSign {
  const id = `letter-${letter.toLowerCase()}`;
  const frames = LETTERS_WITH_MOVEMENT.has(letter) ? 2 : 1;
  return {
    id,
    label: letter,
    imagePaths: imagePathsOf(id, frames),
    alt: LETTER_ALT,
    description: null,
  };
}

function numberSign(value: number, alt: string): SeedSign {
  const id = `number-${value}`;
  return {
    id,
    label: String(value),
    imagePaths: imagePathsOf(id, 1),
    alt,
    description: NUMBER_DESCRIPTIONS[value] ?? null,
  };
}

const signs: SeedSign[] = [
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letterSign),
  ...NUMBER_ALTS.map((alt, value) => numberSign(value, alt)),
];

const signsById = new Map(signs.map((sign) => [sign.id, sign]));

function findSign(id: string): SeedSign {
  const sign = signsById.get(id);
  if (!sign) throw new Error(`Unknown sign ${id}`);
  return sign;
}

// A sign keeps one alt for all its frames; numbering them tells the frames apart.
function imagesOf(sign: SeedSign): SignImageSequence {
  const frames = sign.imagePaths.length;
  return sign.imagePaths.map((url, index) =>
    SignImage.parse({
      url,
      alt: frames > 1 ? `${sign.alt} (imagem ${index + 1} de ${frames})` : sign.alt,
    }),
  );
}

// The signs in the shape the CMS uses to build an exercise.
const cmsSignsById = new Map(
  signs.map(({ imagePaths, ...sign }) => [sign.id, { ...sign, imageUrls: imagePaths }]),
);

const COURSE = { id: 'libras-iniciante', title: 'Libras para iniciantes', position: 1 };

const UNIT_TITLES = [
  ['alfabeto-e-numerais', 'Alfabeto e numerais'],
  ['saudacoes', 'Saudações'],
  ['objetos-do-cotidiano', 'Objetos do cotidiano'],
  ['familia-e-parentes', 'Família e parentes'],
  ['conversa-1', 'Conversa 1'],
] as const;

const PLANNED_UNITS: readonly PlannedUnit[] = [
  { unitId: 'alfabeto-e-numerais', lessons: ALPHABET_LESSONS },
  ...UPCOMING_UNITS,
];

// Validates every lesson with the same schemas the BFF serves, so the seed can never hold
// an exercise the app cannot render.
export function buildSeedContent(): SeedContent {
  const units = UNIT_TITLES.map(([id, title], index) => ({
    id,
    courseId: COURSE.id,
    title,
    position: index + 1,
  }));

  const lessons = PLANNED_UNITS.flatMap(({ unitId, lessons: planned }) =>
    planned.map(({ id, title }, index) => ({ id, unitId, title, position: index + 1 })),
  );

  const plannedLessons = PLANNED_UNITS.flatMap((unit) => unit.lessons);
  const exercises = plannedLessons.flatMap(({ id: lessonId, title, exercises: planned }) => {
    const built = planned.map(({ id, fields }) => buildExercise(id, fields, cmsSignsById));
    const bundle = LessonBundle.parse({ id: lessonId, title, exercises: built });
    return planned.map(({ fields }, index) => ({
      lessonId,
      position: index + 1,
      payload: Exercise.parse(bundle.exercises[index]),
      signIds: shownSignIds(fields),
    }));
  });

  return {
    course: COURSE,
    units,
    lessons,
    signs,
    exercises,
    studyGroups: STUDY_GROUPS,
    studies: buildStudies(),
  };
}

// Studies

const text = (body: string): StudyBlock => ({ type: 'text', body });
const tip = (body: string): StudyBlock => ({ type: 'tip', body });

// A sign block carries its own copy of the sign, like an exercise does, so the app gets the
// page in one read. The description comes from the sign, so it is written in one place.
function sign(id: string): StudyBlock {
  const found = findSign(id);
  const block = {
    type: 'sign' as const,
    signId: found.id,
    label: found.label,
    images: imagesOf(found),
  };
  return found.description === null ? block : { ...block, description: found.description };
}

function letterPage(first: string, last: string): StudyPage {
  const range = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    .split('')
    .filter((letter) => letter >= first && letter <= last);
  return {
    id: `letras-${first.toLowerCase()}-${last.toLowerCase()}`,
    title: `Letras de ${first} a ${last}`,
    blocks: [
      text('Olhe cada imagem com calma e repita a forma da mão. Não precisa decorar tudo agora.'),
      ...range.map((letter) => sign(`letter-${letter.toLowerCase()}`)),
    ],
  };
}

// Sections of the "Estudar" tab. They are named freely and have no link to the trails: to
// move a study, change its groupId. The id is what studies point to, so a group is renamed by
// changing its title, never its id. This one kept the id and title of the trail the studies
// belonged to before groups existed.
const BEGINNERS_GROUP: SeedStudyGroup = {
  id: 'libras-iniciante',
  title: 'Libras para iniciantes',
  position: 1,
};

const STUDY_GROUPS: SeedStudyGroup[] = [BEGINNERS_GROUP];

// Provisional text, to be reviewed by a Libras specialist.
const ALPHABET_STUDY: SeedStudy = {
  id: 'alfabeto-manual',
  groupId: BEGINNERS_GROUP.id,
  position: 1,
  title: 'Alfabeto manual',
  description: 'As 26 letras em Libras, para soletrar nomes e palavras.',
  pages: [
    {
      id: 'o-que-e-datilologia',
      title: 'O que é datilologia',
      blocks: [
        text('Datilologia é soletrar com as mãos. Cada letra do português tem uma forma de mão.'),
        text(
          'Ela serve para nomes de pessoas, lugares e palavras que ainda não têm sinal. Ela não substitui os sinais: quando existe um sinal, use o sinal.',
        ),
        tip(
          'Use a mão que você mais usa. Deixe a mão na altura do ombro, com a palma para quem conversa com você.',
        ),
      ],
    },
    letterPage('A', 'F'),
    letterPage('G', 'L'),
    letterPage('M', 'R'),
    letterPage('S', 'Z'),
    {
      id: 'dicas-para-soletrar',
      title: 'Dicas para soletrar',
      blocks: [
        text('Faça uma letra de cada vez, sem pressa. O braço fica parado.'),
        text('Entre uma palavra e outra, faça uma pausa curta.'),
        text(
          'Quando a mesma letra aparece duas vezes seguidas, como em "Anna", mova a mão um pouco para o lado na segunda letra.',
        ),
        tip(
          'Treine soletrando seu nome na aba Alfabeto. Depois, faça as lições da unidade Alfabeto na trilha.',
        ),
      ],
    },
  ],
};

// Validated with the schema the BFF serves, so the seed can never hold a page the app
// cannot render.
function buildStudies(): SeedStudy[] {
  const groupIds = new Set(STUDY_GROUPS.map((group) => group.id));
  return [ALPHABET_STUDY].map((study) => {
    // Caught here rather than by the foreign key halfway through applying the seed.
    if (!groupIds.has(study.groupId)) {
      throw new Error(`Study ${study.id} is in an unknown group: ${study.groupId}`);
    }
    return { ...study, pages: StudyGuide.parse(study).pages };
  });
}
