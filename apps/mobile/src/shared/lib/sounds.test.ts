import { createAudioPlayer } from 'expo-audio';

import { isSoundEnabled, setSoundEnabled, sounds } from './sounds';
import { storage } from './storage';

const mockPlayer = { play: jest.fn(), pause: jest.fn(), seekTo: jest.fn(() => Promise.resolve()) };

jest.mock('expo-audio', () => ({
  createAudioPlayer: jest.fn(() => mockPlayer),
  setAudioModeAsync: jest.fn(() => Promise.resolve()),
}));

beforeEach(() => {
  storage.clearAll();
  jest.clearAllMocks();
});

test('sound is on by default', () => {
  expect(isSoundEnabled()).toBe(true);
});

test('plays from the start when sound is on', async () => {
  await sounds.correct();
  expect(mockPlayer.seekTo).toHaveBeenCalledWith(0);
  expect(mockPlayer.play).toHaveBeenCalledTimes(1);
});

test('plays nothing once the learner turns sound off', async () => {
  setSoundEnabled(false);
  await sounds.lessonStart();
  await sounds.wrong();
  expect(isSoundEnabled()).toBe(false);
  expect(createAudioPlayer).not.toHaveBeenCalled();
  expect(mockPlayer.play).not.toHaveBeenCalled();
});
