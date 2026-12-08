import type { Verdict } from '../store/lessonStore';

export type VerdictMessage = {
  title: string;
  detail: string;
};

// Every wrong message says the right answer is marked on screen: that is what the learner
// needs before moving on.
export const verdictMessages: Record<Verdict, readonly VerdictMessage[]> = {
  correct: [
    { title: 'Isso!', detail: 'Muito bem, continue assim.' },
    { title: 'Mandou bem!', detail: 'Você acertou em cheio.' },
    { title: 'Perfeito!', detail: 'Esse sinal você já domina.' },
    { title: 'Excelente!', detail: 'Resposta certinha.' },
    { title: 'Arrasou!', detail: 'Suas mãos estão afiadas.' },
    { title: 'Muito bom!', detail: 'Mais um passo na Libras.' },
    { title: 'Certíssimo!', detail: 'Siga nesse ritmo.' },
  ],
  wrong: [
    { title: 'Ainda não', detail: 'A resposta certa está marcada.' },
    { title: 'Quase!', detail: 'Veja a resposta certa marcada e siga em frente.' },
    { title: 'Não foi dessa vez', detail: 'Confira a resposta certa marcada.' },
    { title: 'Ops!', detail: 'A resposta certa está marcada. Você pega o jeito.' },
    { title: 'Faz parte!', detail: 'Errar ensina. A resposta certa está marcada.' },
  ],
};

// Picks a message at random, never the one shown just before, so two verdicts in a row do
// not read the same.
export function pickVerdictMessage(
  verdict: Verdict,
  previous: VerdictMessage | null,
  random: () => number = Math.random,
): VerdictMessage {
  const choices = verdictMessages[verdict].filter((message) => message !== previous);
  const index = Math.min(Math.floor(random() * choices.length), choices.length - 1);
  return choices[index]!;
}
