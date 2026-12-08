import { Redirect, router } from 'expo-router';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { colors, radius, sizes, spacing } from '@/shared/theme';
import {
  AppText,
  BottomSheet,
  Button,
  IconButton,
  SignImage,
  SignZoomArea,
  useSignZoom,
} from '@/shared/ui';

import { findHandSign, type HandSign } from '../content/handSigns';

type HandSignSheetProps = {
  signId: string;
};

const kickers = { letter: 'Datilologia', number: 'Número' } as const;

// BottomSheet's horizontal padding, which the frames have to fit inside.
const sheetPadding = spacing['3xl'];
const imageAreaPadding = spacing.md;
const frameGap = spacing.xs;

// Rendered as a transparent-modal route instead of a React Native Modal: on Android the Modal
// window stopped short of the system navigation bar, leaving the sheet floating above it.
export function HandSignSheet({ signId }: HandSignSheetProps) {
  const sign = findHandSign(signId);
  if (!sign) return <Redirect href="/alphabet" />;

  return (
    <SignZoomArea>
      <View style={styles.screen}>
        {/* Screen readers use the close button instead of this full-screen tap target. */}
        <Pressable
          accessible={false}
          importantForAccessibility="no"
          style={styles.backdrop}
          onPress={close}
        />
        <SheetContent sign={sign} />
      </View>
    </SignZoomArea>
  );
}

function close() {
  router.back();
}

// A sign in parts shows its pictures side by side, in order, shrunk only when they would not
// fit the sheet's width.
function SheetContent({ sign }: { sign: HandSign }) {
  const { width } = useWindowDimensions();
  const count = sign.images.length;
  const available = width - sheetPadding * 2 - imageAreaPadding * 2 - frameGap * (count - 1);
  const frameSize = Math.min(sizes.handSignFrame, available / count);
  const zoom = useSignZoom();

  return (
    <BottomSheet>
      <View style={styles.titleRow}>
        <View>
          <AppText variant="kicker">{kickers[sign.kind]}</AppText>
          <AppText variant="hero" accessibilityRole="header">
            {sign.label}
          </AppText>
        </View>
        <IconButton icon="close" accessibilityLabel="Fechar" onPress={close} look="filled" />
      </View>
      {/* One tap is enough here: the sheet has nothing else to do with the picture. */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Ampliar o sinal ${sign.label}`}
        onPress={() => zoom(sign.images)}
        style={styles.imageArea}
      >
        {sign.images.map((image, index) => (
          <SignImage key={index} image={image} size={frameSize} />
        ))}
      </Pressable>
      <AppText variant="body" color="textMuted">
        {sign.description}
      </AppText>
      <Button label="Entendi" onPress={close} />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  imageArea: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: frameGap,
    paddingVertical: spacing.md,
    paddingHorizontal: imageAreaPadding,
    borderRadius: radius['2xl'],
    backgroundColor: colors.plate,
  },
});
