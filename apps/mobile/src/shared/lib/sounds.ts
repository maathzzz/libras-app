import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';

import { storage } from './storage';

import correctAnswer from '../../../assets/audio/correct_answer.mp3';
import startLesson from '../../../assets/audio/start_lesson.mp3';
import wrongAnswer from '../../../assets/audio/wrong_answer.mp3';

// Sound only adds to the visual and haptic feedback (deaf learners get no sound cue), so it is
// a device preference kept on the device, like the reminder, and on by default.
const enabledKey = 'sound.enabled';

const sources = {
  lessonStart: startLesson,
  correct: correctAnswer,
  wrong: wrongAnswer,
} as const;

type SoundName = keyof typeof sources;

// Created on first use and kept for the app's life: three short clips, reused on every play.
const players = new Map<SoundName, AudioPlayer>();
let audioModeSet = false;

export function isSoundEnabled() {
  return storage.getBoolean(enabledKey) ?? true;
}

export function setSoundEnabled(on: boolean) {
  storage.set(enabledKey, on);
  if (!on) players.forEach((player) => player.pause());
}

function playerFor(name: SoundName) {
  const existing = players.get(name);
  if (existing) return existing;
  const player = createAudioPlayer(sources[name]);
  players.set(name, player);
  return player;
}

async function play(name: SoundName) {
  if (!isSoundEnabled()) return;
  try {
    if (!audioModeSet) {
      audioModeSet = true;
      // Feedback sounds respect the silent switch and never pause the learner's music.
      await setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' });
    }
    const player = playerFor(name);
    await player.seekTo(0);
    player.play();
  } catch {
    // A sound that fails to play is skipped; the visual and haptic feedback are still there.
  }
}

export const sounds = {
  lessonStart: () => play('lessonStart'),
  correct: () => play('correct'),
  wrong: () => play('wrong'),
};
