import { spell, type PlannedLesson } from './alphabetUnit';

// Starter lessons for the units after "Saudações", so they show on the home (locked until the
// learner gets there) while their own signs are not recorded yet. They only use the manual
// alphabet: the learner fingerspells words of the unit's theme. The same plan fills a new
// database (seed) and adds the lessons to one that already has content (content:upcoming).
//
// Words without accents, Ç or letters with movement (H, J, K, X, Y, Z): the alphabet has no
// accented letters, and a sign with two pictures is too small on the keyboard. Each keyboard
// is the word's letters plus a few others, up to the six options an exercise allows.

export interface PlannedUnit {
  unitId: string;
  lessons: readonly PlannedLesson[];
}

function spellingLesson(id: string, title: string, words: [string, string][]): PlannedLesson {
  const exercises = words.map(([word, keyboard]) => spell(word, keyboard)({ id, signIds: [] }));
  const signIds = [...new Set(exercises.flatMap(({ fields }) => fields.signIds))];
  return { id, title, signIds, exercises };
}

export const UPCOMING_UNITS: readonly PlannedUnit[] = [
  {
    unitId: 'objetos-do-cotidiano',
    lessons: [
      spellingLesson('objetos-em-casa', 'Em casa', [
        ['MESA', 'SAMOET'],
        ['CAMA', 'MACOE'],
        ['COPO', 'PCOAU'],
        ['PRATO', 'TOPRAE'],
      ]),
      spellingLesson('objetos-no-dia-a-dia', 'No dia a dia', [
        ['LIVRO', 'VROLIA'],
        ['BOLA', 'LABOE'],
        ['FACA', 'CAFOE'],
        ['CANETA', 'NTECAO'],
      ]),
    ],
  },
  {
    unitId: 'familia-e-parentes',
    lessons: [
      spellingLesson('familia-pais-e-tios', 'Pais e tios', [
        ['PAI', 'IAPOE'],
        ['TIO', 'OTIAE'],
        ['TIA', 'ATIOU'],
        ['PRIMO', 'MRIPOA'],
      ]),
      spellingLesson('familia-mais-parentes', 'Mais parentes', [
        ['NETO', 'TENOAI'],
        ['PRIMA', 'AMPRIO'],
        ['MARIDO', 'DORIAM'],
        ['ESPOSA', 'SOPEAI'],
      ]),
    ],
  },
  {
    unitId: 'conversa-1',
    lessons: [
      spellingLesson('conversa-apresentacao', 'Apresentação', [
        ['OI', 'IOAEU'],
        ['NOME', 'MENOAI'],
        ['SURDO', 'DUROSA'],
        ['AMIGO', 'GOMIAE'],
      ]),
      spellingLesson('conversa-bate-papo', 'Bate-papo', [
        ['TUDO', 'DUTOAE'],
        ['BOM', 'MOBAE'],
        ['SIM', 'MISOA'],
        ['LEGAL', 'GALEOI'],
      ]),
    ],
  },
];
