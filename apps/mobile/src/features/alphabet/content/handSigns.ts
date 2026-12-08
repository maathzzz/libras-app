import type { SignImage } from '@libras/contracts';

import type { BundledSignImage } from '@/shared/ui';

import letterA from '../../../../assets/images/hand-signs/letter-a.webp';
import letterB from '../../../../assets/images/hand-signs/letter-b.webp';
import letterC from '../../../../assets/images/hand-signs/letter-c.webp';
import letterD from '../../../../assets/images/hand-signs/letter-d.webp';
import letterE from '../../../../assets/images/hand-signs/letter-e.webp';
import letterF from '../../../../assets/images/hand-signs/letter-f.webp';
import letterG from '../../../../assets/images/hand-signs/letter-g.webp';
import letterH from '../../../../assets/images/hand-signs/letter-h.webp';
import letterI from '../../../../assets/images/hand-signs/letter-i.webp';
import letterJ from '../../../../assets/images/hand-signs/letter-j.webp';
import letterK from '../../../../assets/images/hand-signs/letter-k.webp';
import letterL from '../../../../assets/images/hand-signs/letter-l.webp';
import letterM from '../../../../assets/images/hand-signs/letter-m.webp';
import letterN from '../../../../assets/images/hand-signs/letter-n.webp';
import letterO from '../../../../assets/images/hand-signs/letter-o.webp';
import letterP from '../../../../assets/images/hand-signs/letter-p.webp';
import letterQ from '../../../../assets/images/hand-signs/letter-q.webp';
import letterR from '../../../../assets/images/hand-signs/letter-r.webp';
import letterS from '../../../../assets/images/hand-signs/letter-s.webp';
import letterT from '../../../../assets/images/hand-signs/letter-t.webp';
import letterU from '../../../../assets/images/hand-signs/letter-u.webp';
import letterV from '../../../../assets/images/hand-signs/letter-v.webp';
import letterW from '../../../../assets/images/hand-signs/letter-w.webp';
import letterX from '../../../../assets/images/hand-signs/letter-x.webp';
import letterY from '../../../../assets/images/hand-signs/letter-y.webp';
import letterZ from '../../../../assets/images/hand-signs/letter-z.webp';
import number0 from '../../../../assets/images/hand-signs/number-0.webp';
import number1 from '../../../../assets/images/hand-signs/number-1.webp';
import number10 from '../../../../assets/images/hand-signs/number-10.webp';
import number2 from '../../../../assets/images/hand-signs/number-2.webp';
import number3 from '../../../../assets/images/hand-signs/number-3.webp';
import number4 from '../../../../assets/images/hand-signs/number-4.webp';
import number5 from '../../../../assets/images/hand-signs/number-5.webp';
import number6 from '../../../../assets/images/hand-signs/number-6.webp';
import number7 from '../../../../assets/images/hand-signs/number-7.webp';
import number8 from '../../../../assets/images/hand-signs/number-8.webp';
import number9 from '../../../../assets/images/hand-signs/number-9.webp';
import letterAThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-a.webp';
import letterBThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-b.webp';
import letterCThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-c.webp';
import letterDThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-d.webp';
import letterEThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-e.webp';
import letterFThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-f.webp';
import letterGThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-g.webp';
import letterHThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-h.webp';
import letterIThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-i.webp';
import letterJThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-j.webp';
import letterKThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-k.webp';
import letterLThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-l.webp';
import letterMThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-m.webp';
import letterNThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-n.webp';
import letterOThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-o.webp';
import letterPThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-p.webp';
import letterQThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-q.webp';
import letterRThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-r.webp';
import letterSThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-s.webp';
import letterTThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-t.webp';
import letterUThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-u.webp';
import letterVThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-v.webp';
import letterWThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-w.webp';
import letterXThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-x.webp';
import letterYThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-y.webp';
import letterZThumbnail from '../../../../assets/images/hand-signs/thumbnails/letter-z.webp';
import number0Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-0.webp';
import number1Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-1.webp';
import number10Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-10.webp';
import number2Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-2.webp';
import number3Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-3.webp';
import number4Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-4.webp';
import number5Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-5.webp';
import number6Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-6.webp';
import number7Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-7.webp';
import number8Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-8.webp';
import number9Thumbnail from '../../../../assets/images/hand-signs/thumbnails/number-9.webp';

export type HandSignKind = 'letter' | 'number';

export type HandSign = {
  id: string;
  kind: HandSignKind;
  /** What the tile shows: "A", "7", "10". */
  label: string;
  /** In order: a sign that changes handshape has one picture per part. The tile shows the first. */
  images: readonly [HandSignImage, ...HandSignImage[]];
  /** A small copy of the first picture, for the tile. */
  thumbnail: HandSignImage;
  /** How to perform the sign, shown below the pictures. */
  description: string;
};

type HandSignImage = SignImage | BundledSignImage;

// The pictures drawn so far, bundled with the app and keyed by sign id. Metro only bundles
// files imported by a literal path, so each one has its own import. A sign in parts lists
// one picture per part, in order.
const bundledPictures: Readonly<Record<string, number | [number, number]>> = {
  'letter-A': letterA,
  'letter-B': letterB,
  'letter-C': letterC,
  'letter-D': letterD,
  'letter-E': letterE,
  'letter-F': letterF,
  'letter-G': letterG,
  'letter-H': letterH,
  'letter-I': letterI,
  'letter-J': letterJ,
  'letter-K': letterK,
  'letter-L': letterL,
  'letter-M': letterM,
  'letter-N': letterN,
  'letter-O': letterO,
  'letter-P': letterP,
  'letter-Q': letterQ,
  'letter-R': letterR,
  'letter-S': letterS,
  'letter-T': letterT,
  'letter-U': letterU,
  'letter-V': letterV,
  'letter-W': letterW,
  'letter-X': letterX,
  'letter-Y': letterY,
  'letter-Z': letterZ,
  'number-0': number0,
  'number-1': number1,
  'number-2': number2,
  'number-3': number3,
  'number-4': number4,
  'number-5': number5,
  'number-6': number6,
  'number-7': number7,
  'number-8': number8,
  'number-9': number9,
  // Thumb up, then the hand closes into the 0 handshape, so its second part is the 0 picture.
  'number-10': [number10, number0],
};

// The grid shows every sign at once, and each picture is decoded at its full size whatever the
// size of its frame: at 1024 px the 37 full pictures took about 150 MB. The tiles are under
// 100 pt wide, so they show 256 px copies of the first picture (assets/images/hand-signs/thumbnails).
const bundledThumbnails: Readonly<Record<string, number>> = {
  'letter-A': letterAThumbnail,
  'letter-B': letterBThumbnail,
  'letter-C': letterCThumbnail,
  'letter-D': letterDThumbnail,
  'letter-E': letterEThumbnail,
  'letter-F': letterFThumbnail,
  'letter-G': letterGThumbnail,
  'letter-H': letterHThumbnail,
  'letter-I': letterIThumbnail,
  'letter-J': letterJThumbnail,
  'letter-K': letterKThumbnail,
  'letter-L': letterLThumbnail,
  'letter-M': letterMThumbnail,
  'letter-N': letterNThumbnail,
  'letter-O': letterOThumbnail,
  'letter-P': letterPThumbnail,
  'letter-Q': letterQThumbnail,
  'letter-R': letterRThumbnail,
  'letter-S': letterSThumbnail,
  'letter-T': letterTThumbnail,
  'letter-U': letterUThumbnail,
  'letter-V': letterVThumbnail,
  'letter-W': letterWThumbnail,
  'letter-X': letterXThumbnail,
  'letter-Y': letterYThumbnail,
  'letter-Z': letterZThumbnail,
  'number-0': number0Thumbnail,
  'number-1': number1Thumbnail,
  'number-2': number2Thumbnail,
  'number-3': number3Thumbnail,
  'number-4': number4Thumbnail,
  'number-5': number5Thumbnail,
  'number-6': number6Thumbnail,
  'number-7': number7Thumbnail,
  'number-8': number8Thumbnail,
  'number-9': number9Thumbnail,
  'number-10': number10Thumbnail,
};

// A sign without a thumbnail (or without a picture yet) shows its first picture, placeholder included.
function handSignThumbnail(id: string, images: HandSign['images']): HandSignImage {
  const source = bundledThumbnails[id];
  if (source === undefined) return images[0];
  return { source, alt: images[0].alt };
}

function handSign(sign: Omit<HandSign, 'images' | 'thumbnail'>, alt: string): HandSign {
  const images = handSignImages(sign.id, alt);
  return { ...sign, images, thumbnail: handSignThumbnail(sign.id, images) };
}

// A sign without a picture yet points at `.invalid`, which never resolves (RFC 2606), so the
// image fails on purpose and SignImage shows its placeholder.
function handSignImages(id: string, alt: string): HandSign['images'] {
  const source = bundledPictures[id];
  if (source === undefined) {
    return [{ url: `https://placeholder.invalid/hand-signs/${id.toLowerCase()}.png`, alt }];
  }
  if (!Array.isArray(source)) return [{ source, alt }];
  return [
    { source: source[0], alt: `${alt}, parte 1 de 2` },
    { source: source[1], alt: `${alt}, parte 2 de 2` },
  ];
}

// How to make each letter, read under its picture. Same text as the letter's sign in the CMS,
// which the study "Alfabeto manual" shows. Pending review by a Libras specialist.
const letterDescriptions = {
  A: 'Com a mão direita à frente do ombro, feche os dedos e deixe o polegar esticado para cima, encostado na lateral do indicador. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  B: 'Com a mão direita à frente do ombro, estique os quatro dedos para cima, juntos, e dobre o polegar sobre a palma. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  C: 'Com a mão direita à frente do ombro, curve os dedos juntos e o polegar, deixando um espaço entre eles, como a letra C. A palma fica de lado, voltada para o centro do corpo. O sinal fica parado.',
  D: 'Com a mão direita à frente do ombro, estique o indicador para cima e curve o médio, o anelar e o mínimo até as pontas encostarem no polegar. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  E: 'Com a mão direita à frente do ombro, dobre os quatro dedos, juntos, até as pontas encostarem no polegar, que fica dobrado sobre a palma. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  F: 'Com a mão direita à frente do ombro, estique o médio, o anelar e o mínimo para cima, afastados. Dobre o indicador para a frente, deitado por cima do polegar. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  G: 'Com a mão direita à frente do ombro, estique o indicador e o polegar para cima, lado a lado, e feche os outros dedos. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  H: 'Com a mão direita à frente do ombro, estique o indicador e o médio para cima, afastados, e prenda o anelar e o mínimo com o polegar. Mantendo os dedos para cima, gire o pulso para virar a mão, como mostram as setas.',
  I: 'Com a mão direita à frente do ombro, estique o mínimo para cima e feche os outros dedos, com o polegar por cima deles. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  J: 'Com a mão direita à frente do ombro, faça a letra I: só o mínimo esticado, os outros dedos fechados. Depois, desenhe um J no ar com o mínimo: desça a mão e termine com uma curva para cima.',
  K: 'Com a mão direita à frente do ombro, estique o indicador e o médio para cima, afastados, com a ponta do polegar encostada entre os dois, na base do médio. O anelar e o mínimo ficam dobrados. A palma fica voltada para quem conversa com você. Mova a mão para cima.',
  L: 'Com a mão direita à frente do ombro, estique o indicador para cima e o polegar para o lado, formando um L, e feche os outros dedos. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  M: 'Com a mão direita à frente do ombro, vire os dedos para baixo, com o dorso da mão voltado para quem conversa com você. Estique o indicador, o médio e o anelar para baixo e dobre o mínimo e o polegar. O sinal fica parado.',
  N: 'Com a mão direita à frente do ombro, vire os dedos para baixo, com o dorso da mão voltado para quem conversa com você. Estique o indicador e o médio para baixo e dobre o anelar, o mínimo e o polegar. O sinal fica parado.',
  O: 'Com a mão direita à frente do ombro, curve os quatro dedos até as pontas tocarem a ponta do polegar, formando um círculo. A palma fica de lado, voltada para o centro do corpo. É a mesma configuração do número 0. O sinal fica parado.',
  P: 'Com a mão direita à frente do ombro, deite a mão: o indicador fica esticado para a frente e o médio, esticado para baixo, com a ponta do polegar encostada no meio dele. O anelar e o mínimo ficam dobrados. O sinal fica parado.',
  Q: 'Com a mão direita à frente do ombro, vire a mão para baixo, com o dorso voltado para quem conversa com você. Estique o indicador para baixo e feche os outros dedos. O sinal fica parado.',
  R: 'Com a mão direita à frente do ombro, estique o indicador e o médio para cima e cruze um sobre o outro. Feche os outros dedos, com o polegar por cima deles. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  S: 'Com a mão direita à frente do ombro, feche a mão, com o polegar dobrado à frente, por cima dos dedos. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  T: 'Com a mão direita à frente do ombro, estique o médio, o anelar e o mínimo para cima, afastados, e dobre o indicador até a ponta dele tocar a ponta do polegar. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  U: 'Com a mão direita à frente do ombro, estique o indicador e o médio para cima, juntos, e feche os outros dedos, com o polegar por cima deles. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  V: 'Com a mão direita à frente do ombro, estique o indicador e o médio para cima, afastados, em V, e feche os outros dedos, com o polegar por cima deles. A palma fica voltada para quem conversa com você. O sinal fica parado.',
  W: 'Com a mão direita à frente do ombro, estique o indicador, o médio e o anelar para cima, afastados, e prenda o mínimo com o polegar. A palma fica voltada para quem conversa com você.',
  X: 'Com a mão direita à frente do ombro, dobre o indicador como um gancho e feche os outros dedos, com o polegar por cima deles. A mão fica deitada, com o gancho apontando para a frente. Mova a mão um pouco para o lado, como mostra a seta.',
  Y: 'Com a mão direita à frente do ombro, estique o polegar e o mínimo, um para cada lado, e feche os outros dedos. A palma fica voltada para quem conversa com você.',
  Z: 'Com a mão direita à frente do ombro, estique o indicador para cima e feche os outros dedos, com o polegar por cima deles. Com a ponta do indicador, desenhe um Z no ar.',
} as const;

export const letters: readonly HandSign[] = Object.entries(letterDescriptions).map(
  ([letter, description]) =>
    handSign(
      { id: `letter-${letter}`, kind: 'letter', label: letter, description },
      `Configuração de mão da letra ${letter}`,
    ),
);

const numberDescriptions = [
  'Com a mão direita, curve os quatro dedos até as pontas tocarem a ponta do polegar, formando um círculo. A palma fica de lado, voltada para o centro do corpo. É a mesma configuração da letra O. O sinal fica parado, sem movimento.',
  'Indicador estendido, demais dedos fechados. Palma para o interlocutor.',
  'Indicador e médio estendidos, em V. Palma para o interlocutor.',
  'Indicador, médio e anelar estendidos. Palma para o interlocutor.',
  'Quatro dedos estendidos, polegar dobrado sobre a palma.',
  'Indicador e médio levantados e curvados nas pontas, como ganchos; anelar e mínimo fechados, presos pelo polegar. Palma para o interlocutor.',
  'Mão de lado, com o polegar estendido para cima e os outros dedos curvados, formando um círculo.',
  'Dorso da mão voltado para o interlocutor, indicador apontando para baixo e polegar estendido para o lado; demais dedos fechados.',
  'Mão fechada, com o polegar dobrado à frente, por cima dos dedos. Palma para o interlocutor.',
  'Mão de lado, com os dedos curvados e a ponta do indicador encostada na ponta do polegar, formando um pequeno círculo.',
  'Comece com a mão direita fechada e o polegar esticado para cima, com a palma de lado. Sem mudar o lugar da mão, à frente do ombro direito, abra os dedos e curve-os até tocarem a ponta do polegar, formando um círculo, como a letra O.',
] as const;

export const numbers: readonly HandSign[] = numberDescriptions.map((description, value) =>
  handSign(
    { id: `number-${value}`, kind: 'number', label: String(value), description },
    `Configuração de mão do número ${value}`,
  ),
);

export function findHandSign(id: string): HandSign | undefined {
  return [...letters, ...numbers].find((sign) => sign.id === id);
}
