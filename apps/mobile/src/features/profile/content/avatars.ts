// `default` is the plain silhouette, for a learner who has not picked an animal. The id is what
// the device saves: a renamed one falls back to the default.
export const avatars = [
  { id: 'default', name: 'Padrão' },
  { id: 'capybara', name: 'Capivara' },
  { id: 'jaguar', name: 'Onça-pintada' },
  { id: 'toucan', name: 'Tucano' },
  { id: 'manedWolf', name: 'Lobo-guará' },
  { id: 'riverDolphin', name: 'Boto' },
] as const;

export type AvatarId = (typeof avatars)[number]['id'];

/** The avatar saved under this id, or the default one when there is none. */
export function findAvatar(id: string | undefined) {
  return avatars.find((avatar) => avatar.id === id) ?? avatars[0];
}
