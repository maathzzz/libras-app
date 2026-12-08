import { useMMKVBoolean } from 'react-native-mmkv';

import { storage } from './storage';

// Left-handed signers make the signs with the left hand, the mirror image of the pictures.
// A device preference, like sound, and off by default. Read through a hook so every sign on
// screen flips as soon as the learner changes it.
const mirroredKey = 'signs.mirrored';

export function useSignsMirrored() {
  const [mirrored] = useMMKVBoolean(mirroredKey, storage);
  return mirrored ?? false;
}

export function setSignsMirrored(on: boolean) {
  storage.set(mirroredKey, on);
}
