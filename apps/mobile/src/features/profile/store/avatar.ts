import { useMMKVString } from 'react-native-mmkv';

import { storage } from '@/shared/lib/storage';

import { findAvatar, type AvatarId } from '../content/avatars';

// A device preference, like sound: the BFF does not know it. It stays after signing out, so
// the learner finds the same avatar when coming back.
const avatarKey = 'profile.avatar';

export function useAvatar() {
  const [id] = useMMKVString(avatarKey, storage);
  return findAvatar(id);
}

export function setAvatar(id: AvatarId) {
  storage.set(avatarKey, id);
}

export function clearAvatar() {
  storage.remove(avatarKey);
}
