import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import { haptics, isHapticsEnabled, setHapticsEnabled } from './haptics';
import { storage } from './storage';

jest.mock('expo-haptics', () => ({
  performAndroidHapticsAsync: jest.fn(() => Promise.resolve()),
  notificationAsync: jest.fn(() => Promise.resolve()),
  AndroidHaptics: { Confirm: 'confirm', Reject: 'reject' },
  NotificationFeedbackType: { Success: 'success', Error: 'error' },
}));

const vibrate =
  Platform.OS === 'android' ? Haptics.performAndroidHapticsAsync : Haptics.notificationAsync;

beforeEach(() => {
  storage.clearAll();
  jest.clearAllMocks();
});

test('vibration is on by default', () => {
  expect(isHapticsEnabled()).toBe(true);
});

test('vibrates on a right and on a wrong answer', async () => {
  await haptics.correct();
  await haptics.wrong();
  expect(vibrate).toHaveBeenCalledTimes(2);
});

test('does not vibrate once the learner turns vibration off', async () => {
  setHapticsEnabled(false);
  await haptics.correct();
  await haptics.wrong();
  expect(isHapticsEnabled()).toBe(false);
  expect(vibrate).not.toHaveBeenCalled();
});
