import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import { storage } from './storage';

// Vibration is a device preference kept on the device, like sound, and on by default. With it
// off, the visual feedback is still there.
const enabledKey = 'haptics.enabled';

export function isHapticsEnabled() {
  return storage.getBoolean(enabledKey) ?? true;
}

export function setHapticsEnabled(on: boolean) {
  storage.set(enabledKey, on);
}

// Feedback must be felt as well as seen: deaf learners get no sound cue. Android uses the
// native haptic constants (the Vibrator-based notificationAsync is discouraged there).
async function play(android: Haptics.AndroidHaptics, ios: Haptics.NotificationFeedbackType) {
  if (!isHapticsEnabled()) return;
  try {
    if (Platform.OS === 'android') {
      await Haptics.performAndroidHapticsAsync(android);
    } else {
      await Haptics.notificationAsync(ios);
    }
  } catch {
    // Devices without haptics simply skip it; the visual feedback is still there.
  }
}

export const haptics = {
  correct: () => play(Haptics.AndroidHaptics.Confirm, Haptics.NotificationFeedbackType.Success),
  wrong: () => play(Haptics.AndroidHaptics.Reject, Haptics.NotificationFeedbackType.Error),
};
