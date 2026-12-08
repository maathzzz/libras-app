// Type, spacing, radii and depth come from the Claude Design project "Libras App v2". The
// colors follow "Direção de cores do app de Libras" (docs/design/tokens.md), where each hue
// has a single job:
// - white is the plate behind a sign picture (the hand); elsewhere only text and icons use it
// - turquoise is what to touch
// - blue is where the learner is: current lesson, chosen option, progress
// - green is correct or done, red is wrong or destructive, yellow is the streak

const palette = {
  white: '#FFFFFF',

  night950: '#0D1C22',
  night900: '#162930',
  night800: '#1E3842',
  night700: '#284854',
  night600: '#3A5C69',
  night400: '#5F8796',
  night200: '#9DB6C0',
  night100: '#C3D5DC',

  turquoise: '#1FAFB0',
  turquoiseDark: '#147A7C',

  blue: '#2284C0',
  blueDark: '#175E8A',
  blueLight: '#8CC8EC',
  blueSoft: '#1D4560',

  green: '#7ED046',
  greenDark: '#4F8F25',
  greenSoft: '#203F2C',
  greenVivid: '#25601F',

  red: '#FF6B6B',
  redDark: '#A83C42',
  redLight: '#FF8A8A',
  redSoft: '#47282F',
  redVivid: '#6E2330',

  yellow: '#FFC83D',
  yellowDark: '#B88612',
} as const;

export const colors = {
  background: palette.night900,
  surface: palette.night800,
  surfaceSubtle: palette.night700,
  // Solid edge under raised elements. On the dark background it is darker than what it holds.
  edge: palette.night950,
  borderSubtle: palette.night700,
  border: palette.night600,
  // Outline of fields and secondary buttons, visible enough (3:1) to show where they are.
  borderStrong: palette.night400,

  text: palette.white,
  textBody: palette.night100,
  textMuted: palette.night200,
  textSubtle: palette.night200,
  // Over blue, or over the next lesson card. Text smaller than 19 pt goes over `accentDark`.
  onColor: palette.white,
  // Over turquoise, green, red and yellow, where white is unreadable.
  onBright: palette.night950,
  // Secondary text and decoration over the next lesson card.
  onColorMuted: 'rgba(255, 255, 255, 0.85)',
  onColorFaint: 'rgba(255, 255, 255, 0.14)',

  // What to touch: main buttons, links, active tab, focused field, switch turned on.
  action: palette.turquoise,
  actionDark: palette.turquoiseDark,

  // Where the learner is: current lesson, chosen option, progress, XP.
  accent: palette.blue,
  accentDark: palette.blueDark,
  // Blue text and icons over dark surfaces, where `accent` is too dark to read.
  accentText: palette.blueLight,
  accentSoft: palette.blueSoft,

  // Correct answers and finished lessons. Always next to an icon or text.
  success: palette.green,
  successDark: palette.greenDark,
  successSoft: palette.greenSoft,
  // Background of the "correct" verdict sheet: deeper and more saturated than `successSoft`,
  // so the result is felt at a glance. Keeps `success` text at 3:1 and white at 7:1.
  successVivid: palette.greenVivid,

  // Wrong answers and destructive actions. Always next to an icon or text.
  danger: palette.red,
  dangerDark: palette.redDark,
  dangerText: palette.redLight,
  dangerSoft: palette.redSoft,
  // Background of the "wrong" verdict sheet. Keeps `dangerText` at 4.5:1 and white at 9:1.
  dangerVivid: palette.redVivid,

  // Streak and its record, nothing else.
  warning: palette.yellow,
  warningDark: palette.yellowDark,

  // The plate behind a sign picture: the drawings are black lines on solid white.
  plate: palette.white,
  // Square shown on the plate while a picture loads or when it is missing, and its text.
  imagePlaceholder: '#E2ECF2',
  onPlate: '#33586A',

  // White button of the next lesson card.
  inverse: palette.white,
  inverseEdge: '#C8E3F7',
  inverseText: '#1C8ED6',

  disabled: palette.night700,
  disabledText: palette.night200,
  track: palette.night700,
  locked: palette.night400,
  lockedSurface: palette.night700,
  lockedText: palette.night100,

  overlay: 'rgba(5, 12, 15, 0.7)',
  // Over the blur behind a zoomed sign: lighter than `overlay`, so the blur shows, and still
  // dark where the device cannot blur.
  zoomScrim: 'rgba(5, 12, 15, 0.45)',
} as const;

export type ColorToken = keyof typeof colors;

// The next lesson card ("Continuar onde parou") keeps its original blue → teal gradient on
// purpose, drawn with `experimental_backgroundImage`. `highlightEdge` is the same gradient,
// darker, for the raised edge under it.
export const gradients = {
  highlight: 'linear-gradient(135deg, #1C8ED6, #14BFBA)',
  highlightEdge: 'linear-gradient(135deg, #1672AA, #0F9A96)',
} as const;

// The module map ("trilha de aventura", docs/design/trilha-modulo-spec.md) at night: the
// road, the lesson nodes and the countryside around them. The scenery stays in dark teals so
// the nodes stand out.
export const trailColors = {
  skyTop: palette.night900,
  meadow: '#1A3A40',
  meadowEnd: '#1F474C',

  roadEdge: '#12242A',
  roadBed: '#365965',
  roadDots: palette.night400,
  roadDone: palette.green,

  currentHalo: 'rgba(34, 132, 192, 0.35)',
  currentRing: 'rgba(34, 132, 192, 0.7)',
  lockedNode: palette.night700,
  lockedNodeEdge: palette.night950,
  balloonShadow: 'rgba(0, 0, 0, 0.25)',
  headerShadow: 'rgba(0, 0, 0, 0.2)',

  hill: '#204B51',
  hillInner: '#235358',
  trunk: '#142328',
  treeTop: '#2F6E74',
  treeShine: '#43878C',
  treeShadow: '#173539',
  star: palette.night400,
  lake: '#1F5F86',
  lakeShine: '#3C83AD',
  stone: palette.night600,
  // Dimmed orange, gray, teal and gold.
  flowers: ['#A8743A', '#8FA9B3', '#2F9496', '#A08C4E'],
} as const;

// The animals a learner can pick as an avatar (features/profile/components/AvatarArt). They are
// pictures, so their colors have no job in the interface and are used nowhere else.
export const avatarColors = {
  capybara: {
    background: '#2F6E74',
    furDark: '#8A5A37',
    line: '#4A2E20',
    fur: '#B57F50',
    furLight: '#CB9868',
    eye: '#2B1B14',
    shine: '#FFF1DF',
  },
  jaguar: {
    background: '#35506B',
    furDark: '#C98532',
    line: '#2B1B14',
    ear: '#F0C58C',
    fur: '#E9A548',
    muzzle: '#FFF1DA',
    nose: '#B5566A',
  },
  toucan: {
    background: '#6A5591',
    feather: '#1A1D26',
    throat: '#FFF6E6',
    beak: '#F58A2C',
    beakLight: '#FFB25C',
    beakLine: '#B9571A',
    eyeRing: '#5FB4E5',
  },
  manedWolf: {
    background: '#7C9488',
    line: '#2B1B1A',
    furDark: '#C4562A',
    throat: '#FFF1DF',
    ear: '#FFE3C6',
    fur: '#DE7038',
    muzzle: '#6B4038',
  },
  riverDolphin: {
    background: '#1F5F86',
    drop: '#8CC8EC',
    skin: '#F09AAE',
    belly: '#FFD3D8',
    mouth: '#A84E68',
    fin: '#D5748D',
    skinLight: '#FFC0CB',
    eye: '#3A1C2A',
    shine: '#FFF1DF',
    water: '#3C83AD',
  },
} as const;

export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extrabold: 'Inter_800ExtraBold',
} as const;

export const fontSize = {
  xxs: 10,
  xs: 11,
  sm: 12,
  md: 13,
  base: 14,
  lg: 15,
  xl: 18,
  '2xl': 21,
  '3xl': 25,
  '4xl': 30,
  '5xl': 32,
  display: 58,
} as const;

export const lineHeight = {
  tight: 1.12,
  snug: 1.25,
  normal: 1.5,
} as const;

export const spacing = {
  '3xs': 2,
  '2xs': 4,
  xs: 6,
  sm: 8,
  md: 10,
  lg: 12,
  xl: 14,
  '2xl': 16,
  '3xl': 18,
  '4xl': 20,
  '5xl': 24,
  '6xl': 28,
} as const;

export const radius = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 14,
  xl: 16,
  '2xl': 18,
  '3xl': 20,
  '4xl': 24,
  pill: 999,
} as const;

// The design's signature "chunky" look: a solid, unblurred shadow under the element
// that shrinks when it is pressed, so the element appears to sink.
export const depth = {
  xs: 2,
  sm: 3,
  md: 4,
  lg: 5,
  // Lesson nodes of the module map.
  xl: 6,
  pressed: 1,
} as const;

export const borderWidth = {
  hairline: 1,
  // Ring of a chosen or checked option.
  thick: 3,
} as const;

export const sizes = {
  // Minimum touch area required by the accessibility guidelines.
  minTouchTarget: 44,
  buttonLg: 54,
  buttonMd: 48,
  progressSm: 10,
  progressMd: 12,
  iconSm: 14,
  iconMd: 16,
  iconLg: 22,
  iconXl: 52,
  trailNode: 72,
  // Soft ring that highlights the current node of the trail, and the pulsing ring around it.
  trailNodeHalo: 8,
  trailNodeRingGap: 10,
  trailNodeRing: 3,
  // "Começar" balloon above the current lesson and its tail.
  trailBalloonWidth: 132,
  trailBalloonHeight: 44,
  trailBalloonTail: 14,
  // Lesson name under a node: it may be wider than the node, never wider than this.
  trailLabelMaxWidth: 150,
  // Round "medals" in the style of the trail nodes: stat tiles, achievements, home cards.
  medalSm: 40,
  medalMd: 48,
  verdictIcon: 44,
  // A chosen or checked sign: a gap around its white plate, the colored ring and the badge
  // on its corner.
  plateRingGap: 4,
  plateRing: 5,
  plateBadge: 32,
  plateBadgeOffset: 8,
  // Lesson reward: the soft circle behind the check and the area the confetti spreads over.
  rewardBurst: 92,
  confettiAreaWidth: 240,
  confettiAreaHeight: 110,
  confettiDot: 9,
  confettiStrokeLength: 14,
  confettiStrokeWidth: 5,
  // Check on the corner of the streak medal.
  medalBadge: 22,
  // Largest frame of a sign shown on its own, so a single picture does not fill the screen.
  signFrameMax: 200,
  // Signs of the exercises that show several at once: a row of pairs, an option of a tall
  // exercise, the sign a handshape exercise asks about and one letter of a spelled word.
  matchSignFrame: 64,
  optionSignFrame: 92,
  handshapeFrame: 112,
  spellingSlot: 72,
  // How far the verdict sheet goes over the exercise, above the "Verificar" button.
  verdictRoom: 140,
  // A letter or number opened from the alphabet grid.
  handSignFrame: 140,
  // Picture of the learner on the settings profile card.
  avatar: 46,
  // Picture of the learner on the profile screen and the countryside band behind it.
  profileAvatar: 104,
  profileAvatarRing: 4,
  profileBanner: 104,
  // An avatar in the sheet where the learner picks one, the check on the chosen one and the
  // pencil on the profile's.
  avatarOption: 76,
  avatarBadge: 28,
  switchWidth: 46,
  switchHeight: 27,
  switchThumb: 21,
  // Icon or number box at the left of an option in a list.
  optionLeading: 40,
  // App logo on the welcome screen; its background is the app's, so it has no frame.
  welcomeLogo: 176,
} as const;

export const opacity = {
  disabled: 0.45,
} as const;

export const duration = {
  press: 70,
  progress: 450,
  sheet: 250,
  // Each half of the pulse on the streak tile when the streak grows.
  pulse: 180,
  // Delay between the reward's sections as they come in.
  stagger: 120,
  toggle: 180,
  // Ring that grows out of the current lesson of the module map.
  trailRing: 1800,
  // Each half of the "Começar" balloon floating up and down.
  balloonFloat: 1100,
} as const;
