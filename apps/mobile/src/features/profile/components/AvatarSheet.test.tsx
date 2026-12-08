import { fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { storage } from '@/shared/lib/storage';

import { avatars } from '../content/avatars';
import { AvatarSheet } from './AvatarSheet';

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const renderSheet = () =>
  render(
    <SafeAreaProvider initialMetrics={metrics}>
      <AvatarSheet />
    </SafeAreaProvider>,
  );

const chosen = (name: string) => screen.getByRole('radio', { name, checked: true });

beforeEach(() => storage.clearAll());

test('offers the default and five animals, with the default chosen at first', async () => {
  await renderSheet();

  expect(screen.getAllByRole('radio')).toHaveLength(avatars.length);
  expect(avatars).toHaveLength(6);
  expect(chosen('Padrão')).toBeTruthy();
});

test('a tap chooses the avatar and keeps it on the device', async () => {
  const { unmount } = await renderSheet();

  await fireEvent.press(screen.getByRole('radio', { name: 'Capivara' }));
  expect(chosen('Capivara')).toBeTruthy();

  await unmount();
  await renderSheet();
  expect(chosen('Capivara')).toBeTruthy();
});

test('goes back to the default', async () => {
  storage.set('profile.avatar', 'toucan');
  await renderSheet();

  await fireEvent.press(screen.getByRole('radio', { name: 'Padrão' }));

  expect(chosen('Padrão')).toBeTruthy();
});

test('an avatar that no longer exists falls back to the default', async () => {
  storage.set('profile.avatar', 'dodo');

  await renderSheet();

  expect(chosen('Padrão')).toBeTruthy();
});
