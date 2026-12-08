import { pickVerdictMessage, verdictMessages } from './verdictMessages';

describe('pickVerdictMessage', () => {
  it('picks from the messages of the verdict', () => {
    expect(pickVerdictMessage('correct', null, () => 0)).toBe(verdictMessages.correct[0]);
    expect(pickVerdictMessage('wrong', null, () => 0)).toBe(verdictMessages.wrong[0]);
  });

  it('never repeats the message shown just before', () => {
    const previous = verdictMessages.correct[0]!;
    for (let step = 0; step < 10; step += 1) {
      const message = pickVerdictMessage('correct', previous, () => step / 10);
      expect(message).not.toBe(previous);
    }
  });

  it('stays in range when the random value reaches the top', () => {
    const messages = verdictMessages.wrong;
    expect(pickVerdictMessage('wrong', null, () => 0.9999)).toBe(messages[messages.length - 1]);
  });

  it('mentions the marked answer in every wrong message', () => {
    for (const message of verdictMessages.wrong) {
      expect(message.detail).toMatch(/resposta certa/);
    }
  });
});
