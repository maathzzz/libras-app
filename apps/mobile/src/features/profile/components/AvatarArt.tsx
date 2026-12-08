import type { ComponentType } from 'react';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { avatarColors } from '@/shared/theme';

import type { AvatarId } from '../content/avatars';

type AnimalId = Exclude<AvatarId, 'default'>;

// Brazilian animals for the countryside of the module map, in its flat, round shapes. Each one
// fills a 100 × 100 square, which Avatar clips to a circle. They show no hands on purpose: a
// hand here could be read as a sign.

function Capybara() {
  const c = avatarColors.capybara;
  return (
    <>
      <Rect width={100} height={100} fill={c.background} />
      <Ellipse cx={50} cy={106} rx={41} ry={28} fill={c.furDark} />
      <Ellipse cx={29} cy={27} rx={7.5} ry={8.5} fill={c.furDark} />
      <Ellipse cx={71} cy={27} rx={7.5} ry={8.5} fill={c.furDark} />
      <Ellipse cx={30} cy={28.5} rx={3.6} ry={4.6} fill={c.line} />
      <Ellipse cx={70} cy={28.5} rx={3.6} ry={4.6} fill={c.line} />
      <Rect x={24} y={20} width={52} height={68} rx={23} fill={c.fur} />
      <Ellipse cx={50} cy={28} rx={13} ry={4.5} fill={c.furLight} />
      <Rect x={28} y={50} width={44} height={36} rx={17} fill={c.furDark} />
      <Ellipse cx={42} cy={59} rx={3.4} ry={2.6} fill={c.line} />
      <Ellipse cx={58} cy={59} rx={3.4} ry={2.6} fill={c.line} />
      <Path
        d="M50 65v6M39.5 70.5q4 7.5 10.5 .5q6.5 7 10.5 -.5"
        stroke={c.line}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Circle cx={33.5} cy={42} r={4.2} fill={c.eye} />
      <Circle cx={66.5} cy={42} r={4.2} fill={c.eye} />
      <Circle cx={35} cy={41.5} r={1.4} fill={c.shine} />
      <Circle cx={68} cy={41.5} r={1.4} fill={c.shine} />
      <Path
        d="M27.5 40.5q4 -4.5 10.5 -3M72.5 40.5q-4 -4.5 -10.5 -3"
        stroke={c.furDark}
        strokeWidth={3}
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

function Jaguar() {
  const c = avatarColors.jaguar;
  return (
    <>
      <Rect width={100} height={100} fill={c.background} />
      <Ellipse cx={50} cy={108} rx={38} ry={28} fill={c.furDark} />
      <Circle cx={25} cy={30} r={12} fill={c.line} />
      <Circle cx={75} cy={30} r={12} fill={c.line} />
      <Circle cx={27} cy={32} r={7} fill={c.ear} />
      <Circle cx={73} cy={32} r={7} fill={c.ear} />
      <Ellipse cx={50} cy={54} rx={34} ry={32} fill={c.fur} />
      <Path
        d="M46.2 32.9A4.2 4.2 0 0 1 49.4 26.9M52.1 27.4A4.2 4.2 0 0 1 53.4 33.5M50.8 35.1A4.2 4.2 0 0 1 48.3 34.8M33.8 35.6A3.6 3.6 0 0 1 36.5 30.5M38.8 30.9A3.6 3.6 0 0 1 39.9 36.2M37.7 37.5A3.6 3.6 0 0 1 35.6 37.2M59.8 35.6A3.6 3.6 0 0 1 62.5 30.5M64.8 30.9A3.6 3.6 0 0 1 65.9 36.2M63.7 37.5A3.6 3.6 0 0 1 61.6 37.2M20.3 56.6A3.6 3.6 0 0 1 23 51.5M25.3 51.9A3.6 3.6 0 0 1 26.4 57.2M24.2 58.5A3.6 3.6 0 0 1 22.1 58.2M73.3 56.6A3.6 3.6 0 0 1 76 51.5M78.3 51.9A3.6 3.6 0 0 1 79.4 57.2M77.2 58.5A3.6 3.6 0 0 1 75.1 58.2M24.4 69.5A3.4 3.4 0 0 1 27 64.7M29.2 65.1A3.4 3.4 0 0 1 30.2 70M28.2 71.3A3.4 3.4 0 0 1 26.1 71.1M69.4 69.5A3.4 3.4 0 0 1 72 64.7M74.2 65.1A3.4 3.4 0 0 1 75.2 70M73.2 71.3A3.4 3.4 0 0 1 71.1 71.1"
        stroke={c.line}
        strokeWidth={2.8}
        strokeLinecap="round"
        fill="none"
      />
      <G fill={c.line}>
        <Circle cx={44} cy={41} r={1.7} />
        <Circle cx={56} cy={41} r={1.7} />
        <Circle cx={50} cy={47} r={1.5} />
        <Circle cx={36} cy={93} r={2.4} />
        <Circle cx={64} cy={93} r={2.4} />
        <Circle cx={50} cy={95} r={2.4} />
      </G>
      <Ellipse cx={41.5} cy={69} rx={11} ry={9.5} fill={c.muzzle} />
      <Ellipse cx={58.5} cy={69} rx={11} ry={9.5} fill={c.muzzle} />
      <Ellipse cx={50} cy={78} rx={9} ry={6} fill={c.muzzle} />
      <Path d="M43 58.5h14q1.5 0 .5 2l-5.5 6q-2 2 -4 0l-5.5 -6q-1 -2 .5 -2z" fill={c.nose} />
      <Path
        d="M50 67v4M42 72.5q5 4 8 -1.5q3 5.5 8 1.5"
        stroke={c.line}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Circle cx={36} cy={50} r={5.5} fill={c.line} />
      <Circle cx={64} cy={50} r={5.5} fill={c.line} />
      <Circle cx={38} cy={48} r={1.8} fill={c.muzzle} />
      <Circle cx={66} cy={48} r={1.8} fill={c.muzzle} />
      <G fill={c.line}>
        <Circle cx={37} cy={69} r={1} />
        <Circle cx={40} cy={72} r={1} />
        <Circle cx={63} cy={69} r={1} />
        <Circle cx={60} cy={72} r={1} />
      </G>
    </>
  );
}

function Toucan() {
  const c = avatarColors.toucan;
  return (
    <>
      <Rect width={100} height={100} fill={c.background} />
      <Path d="M8 104C6 70 8 24 37 20C58 17 66 34 63 52C60 74 66 86 68 104z" fill={c.feather} />
      <Path d="M34 46C44 38 60 44 61 56C61 72 54 84 43 84C30 84 25 56 34 46z" fill={c.throat} />
      <Path
        d="M54 30C72 22 94 32 95 60C95 66 90 67 88 62C84 54 74 53 57 53C50 48 49 34 54 30z"
        fill={c.beak}
      />
      <Path d="M58 33C72 27 84 33 89 44C80 37 70 36 58 38z" fill={c.beakLight} />
      <Path
        d="M84.5 37.5C91 43 95 51 95 60C95 66 90 67 88 62C86.5 59 84.5 57 82 55.5C86 50 86.5 44 84.5 37.5z"
        fill={c.feather}
      />
      <Path
        d="M56 45C66 43 75 44 82 48"
        stroke={c.beakLine}
        strokeWidth={2.2}
        strokeLinecap="round"
        fill="none"
      />
      <Circle cx={42} cy={36} r={8.5} fill={c.beak} />
      <Circle cx={42} cy={36} r={5.6} fill={c.eyeRing} />
      <Circle cx={42} cy={36} r={3.7} fill={c.feather} />
      <Circle cx={43.5} cy={34.5} r={1.3} fill={c.throat} />
    </>
  );
}

function ManedWolf() {
  const c = avatarColors.manedWolf;
  return (
    <>
      <Rect width={100} height={100} fill={c.background} />
      <Path d="M20 104C20 80 32 66 50 66C68 66 80 80 80 104z" fill={c.line} />
      <Path d="M27 104C27 84 36 72 50 72C64 72 73 84 73 104z" fill={c.furDark} />
      <Path d="M37 78C37 92 43 99 50 99C57 99 63 92 63 78z" fill={c.throat} />
      <Path d="M28 50C18 37 17 19 23 13C32 14 43 26 46 40z" fill={c.furDark} />
      <Path d="M72 50C82 37 83 19 77 13C68 14 57 26 54 40z" fill={c.furDark} />
      <Path d="M29.5 43C23.5 34 22.5 25 25 20C31 23 37 31 39 38z" fill={c.ear} />
      <Path d="M70.5 43C76.5 34 77.5 25 75 20C69 23 63 31 61 38z" fill={c.ear} />
      <Path
        d="M50 34C66 34 76 44 75 55C74 65 62 69 59 80C57 89 43 89 41 80C38 69 26 65 25 55C24 44 34 34 50 34z"
        fill={c.fur}
      />
      <Path
        d="M25.5 59C33 58 41 64 43.5 74L41 80C38 70 28 67 25.5 59zM74.5 59C67 58 59 64 56.5 74L59 80C62 70 72 67 74.5 59z"
        fill={c.throat}
      />
      <Path
        d="M42.5 72C46 69 54 69 57.5 72C59 75 59.5 78 59 80C57 89 43 89 41 80C40.5 78 41 75 42.5 72z"
        fill={c.muzzle}
      />
      <Path d="M45 72.5h10q2 0 1 2l-4 4q-2 1.6 -4 0l-4 -4q-1 -2 1 -2z" fill={c.line} />
      <Circle cx={37} cy={54} r={4.6} fill={c.line} />
      <Circle cx={63} cy={54} r={4.6} fill={c.line} />
      <Circle cx={38.5} cy={52.5} r={1.5} fill={c.throat} />
      <Circle cx={64.5} cy={52.5} r={1.5} fill={c.throat} />
    </>
  );
}

function RiverDolphin() {
  const c = avatarColors.riverDolphin;
  return (
    <>
      <Rect width={100} height={100} fill={c.background} />
      <Circle cx={24} cy={24} r={2} fill={c.drop} />
      <Circle cx={36} cy={15} r={1.5} fill={c.drop} />
      <G transform="translate(-5 2)">
        <Path
          d="M22 104C12 70 22 34 50 28C60 26 67 31 69 39C76 41 88 40 94 43C97 45 96 49 92 50C84 53 76 54 69 56C68 72 70 88 78 104z"
          fill={c.skin}
        />
        <Path
          d="M69 49C78 49 87 48 94 47C95 48.5 94 49.5 92 50C84 53 76 54 69 56C68 72 70 88 78 104H52C48 84 54 60 69 49z"
          fill={c.belly}
        />
        <Path
          d="M64 50.5C74 49.5 86 48.5 94 46.5"
          stroke={c.mouth}
          strokeWidth={2.2}
          strokeLinecap="round"
          fill="none"
        />
        <Path d="M40 66C30 70 24 80 26 90C36 88 46 80 48 70z" fill={c.fin} />
        <Ellipse cx={46} cy={35} rx={8} ry={3} transform="rotate(-22 46 35)" fill={c.skinLight} />
        <Circle cx={57} cy={44} r={4} fill={c.eye} />
        <Circle cx={58.4} cy={42.7} r={1.3} fill={c.shine} />
      </G>
      <Path d="M0 86Q12 78 25 86T50 86T75 86T100 86V100H0z" fill={c.water} />
    </>
  );
}

const animals: Record<AnimalId, ComponentType> = {
  capybara: Capybara,
  jaguar: Jaguar,
  toucan: Toucan,
  manedWolf: ManedWolf,
  riverDolphin: RiverDolphin,
};

type AvatarArtProps = {
  animal: AnimalId;
  size: number;
};

export function AvatarArt({ animal, size }: AvatarArtProps) {
  const Animal = animals[animal];

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Animal />
    </Svg>
  );
}
