import { findHandSign, letters, numbers } from './handSigns';

describe('handSigns', () => {
  it('shows 10 in two parts, ending in the 0 handshape', () => {
    const ten = findHandSign('number-10');
    const zero = findHandSign('number-0');

    expect(ten?.images).toHaveLength(2);
    expect(ten?.images[1]).toEqual({ ...zero?.images[0], alt: expect.any(String) });
    expect(ten?.images.map((image) => image.alt)).toEqual([
      'Configuração de mão do número 10, parte 1 de 2',
      'Configuração de mão do número 10, parte 2 de 2',
    ]);
  });

  it('keeps a single picture for a sign without parts', () => {
    expect(findHandSign('letter-A')?.images).toHaveLength(1);
  });

  it('gives every sign a small copy of its first picture for the tile', () => {
    for (const sign of [...letters, ...numbers]) {
      const [first] = sign.images;
      expect(sign.thumbnail).toEqual({ source: expect.anything(), alt: first.alt });
      expect(sign.thumbnail).not.toEqual(first);
    }
  });

  it('lists A to Z, each letter with its own description', () => {
    expect(letters.map((letter) => letter.label).join('')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    expect(new Set(letters.map((letter) => letter.description)).size).toBe(26);
    for (const letter of letters) expect(letter.description.length).toBeLessThanOrEqual(500);
  });

  it('uses the first part of a sign in parts as its thumbnail', () => {
    expect(findHandSign('number-10')?.thumbnail.alt).toBe(
      'Configuração de mão do número 10, parte 1 de 2',
    );
  });
});
