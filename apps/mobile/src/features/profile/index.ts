import type { UpdateProfileRequest } from '@libras/contracts';

import { useProfileStore } from './store/profileStore';

export { Avatar } from './components/Avatar';
export { AvatarSheet } from './components/AvatarSheet';
export { DailyGoalOptions } from './components/DailyGoalOptions';
export { DailyGoalScreen } from './components/DailyGoalScreen';
export { DeleteAccountLink } from './components/DeleteAccountLink';
export { EditNameScreen } from './components/EditNameScreen';
export { ProfileGreeting } from './components/ProfileGreeting';
export { ProfileScreen } from './components/ProfileScreen';
export { dailyGoalLabel } from './content/dailyGoals';
export { useProfileSession } from './hooks/useProfileSession';
export { useAvatar } from './store/avatar';

// Null until loaded once.
export const useProfile = () => useProfileStore((state) => state.profile);
export const loadProfile = () => useProfileStore.getState().load();
export const updateProfile = (update: UpdateProfileRequest) =>
  useProfileStore.getState().update(update);
