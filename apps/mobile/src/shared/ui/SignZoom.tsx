import type { SignImage as SignImageData } from '@libras/contracts';
import { BlurTargetView, BlurView } from 'expo-blur';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { BackHandler, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, duration, spacing } from '@/shared/theme';

import { SignImage, type BundledSignImage } from './SignImage';

type ZoomImage = SignImageData | BundledSignImage;
type ShowSign = (images: readonly ZoomImage[]) => void;

const ZoomContext = createContext<ShowSign>(() => {});

/** Shows a sign full screen, over the blurred screen, until the learner taps again. */
export function useSignZoom() {
  return useContext(ZoomContext);
}

const framePadding = spacing['2xl'];
const frameGap = spacing.md;
// Android blurs only what is inside a BlurTargetView; iOS blurs whatever is behind the view.
const blurMethod = 'dimezisBlurViewSdk31Plus';

// Wraps the part of the screen that the zoomed sign blurs; any sign inside can open it
// through useSignZoom.
export function SignZoomArea({ children }: { children: ReactNode }) {
  const target = useRef<View>(null);
  const [images, setImages] = useState<readonly ZoomImage[] | null>(null);

  return (
    <ZoomContext value={setImages}>
      <View style={styles.area}>
        <BlurTargetView ref={target} style={styles.area}>
          {children}
        </BlurTargetView>
        {images && (
          <ZoomOverlay images={images} blurTarget={target} onClose={() => setImages(null)} />
        )}
      </View>
    </ZoomContext>
  );
}

type ZoomOverlayProps = {
  images: readonly ZoomImage[];
  blurTarget: RefObject<View | null>;
  onClose: () => void;
};

function ZoomOverlay({ images, blurTarget, onClose }: ZoomOverlayProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const shown = useSharedValue(0);

  useEffect(() => {
    // Reanimated skips the fade when the system asks to reduce motion.
    shown.value = withTiming(1, { duration: duration.sheet });
  }, [shown]);

  // The back button closes the sign, not the screen under it.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [onClose]);

  const fadeStyle = useAnimatedStyle(() => ({ opacity: shown.value }));

  // The frames of a sign in parts stack from top to bottom, as large as the screen allows.
  const count = images.length;
  const availableWidth = width - framePadding * 2;
  const availableHeight =
    height - insets.top - insets.bottom - framePadding * 2 - frameGap * (count - 1);
  const frameSize = Math.min(availableWidth, availableHeight / count);

  return (
    <Animated.View accessibilityViewIsModal style={[StyleSheet.absoluteFill, fadeStyle]}>
      <BlurView
        tint="dark"
        intensity={60}
        blurTarget={blurTarget}
        blurMethod={blurMethod}
        style={StyleSheet.absoluteFill}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${images.map((image) => image.alt).join(', ')}. Toque para fechar`}
        onPress={onClose}
        style={styles.overlay}
      >
        {images.map((image, index) => (
          <SignImage key={index} image={image} size={frameSize} />
        ))}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  area: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: frameGap,
    padding: framePadding,
    backgroundColor: colors.zoomScrim,
  },
});
