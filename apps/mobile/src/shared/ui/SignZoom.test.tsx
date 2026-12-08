import { fireEvent, render, screen } from '@testing-library/react-native';
import { Pressable, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { storage } from '@/shared/lib/storage';

import { SignZoomArea, useSignZoom } from './SignZoom';

jest.mock('expo-blur', () => {
  const { View: MockView } = jest.requireActual<{ View: unknown }>('react-native');
  return { BlurView: MockView, BlurTargetView: MockView };
});

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const sign = [{ url: 'https://cdn.example/a.png', alt: 'mão fechada' }];

function HeldSign() {
  const zoom = useSignZoom();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Sinal" onLongPress={() => zoom(sign)}>
      <View />
    </Pressable>
  );
}

beforeEach(() => storage.clearAll());

test('holding a sign shows it full screen, and a tap closes it', async () => {
  await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <SignZoomArea>
        <HeldSign />
      </SignZoomArea>
    </SafeAreaProvider>,
  );
  const closeLabel = 'mão fechada. Toque para fechar';
  expect(screen.queryByRole('button', { name: closeLabel })).toBeNull();

  await fireEvent(screen.getByRole('button', { name: 'Sinal' }), 'longPress');
  await fireEvent.press(screen.getByRole('button', { name: closeLabel }));

  expect(screen.queryByRole('button', { name: closeLabel })).toBeNull();
});
