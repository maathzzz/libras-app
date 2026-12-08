import { router } from 'expo-router';
import { Pressable, StyleSheet, View, type BoxShadowValue } from 'react-native';

import { borderWidth, colors, radius, sizes, spacing } from '@/shared/theme';
import { AppText, BottomSheet, Button, Icon } from '@/shared/ui';

import { avatars, type AvatarId } from '../content/avatars';
import { setAvatar, useAvatar } from '../store/avatar';
import { Avatar } from './Avatar';

function close() {
  router.back();
}

// A transparent-modal route, like HandSignSheet. A tap saves the avatar right away, and the
// profile behind the sheet already shows it.
export function AvatarSheet() {
  const current = useAvatar();

  return (
    <View style={styles.screen}>
      {/* Screen readers use the button instead of this full-screen tap target. */}
      <Pressable
        accessible={false}
        importantForAccessibility="no"
        style={styles.backdrop}
        onPress={close}
      />
      <BottomSheet>
        <View style={styles.heading}>
          <AppText variant="heading" accessibilityRole="header">
            Escolha seu avatar
          </AppText>
          <AppText variant="caption">A escolha fica salva neste celular.</AppText>
        </View>
        <View style={styles.grid} accessibilityRole="radiogroup">
          {avatars.map(({ id, name }) => (
            <AvatarOption key={id} id={id} name={name} selected={id === current.id} />
          ))}
        </View>
        <Button label="Pronto" onPress={close} />
      </BottomSheet>
    </View>
  );
}

type AvatarOptionProps = {
  id: AvatarId;
  name: string;
  selected: boolean;
};

function AvatarOption({ id, name, selected }: AvatarOptionProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={name}
      accessibilityState={{ checked: selected }}
      onPress={() => setAvatar(id)}
      style={styles.option}
    >
      {({ pressed }) => (
        <>
          <View style={[styles.picture, (selected || pressed) && styles.ringed]}>
            <Avatar id={id} size={sizes.avatarOption} />
            {selected && (
              <View style={styles.check}>
                <Icon name="check" size="md" color="onColor" />
              </View>
            )}
          </View>
          <AppText variant="label" color={selected ? 'accentText' : 'textMuted'} align="center">
            {name}
          </AppText>
        </>
      )}
    </Pressable>
  );
}

const ring = (spreadDistance: number, color: string): BoxShadowValue => ({
  offsetX: 0,
  offsetY: 0,
  blurRadius: 0,
  spreadDistance,
  color,
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
  },
  heading: {
    gap: spacing['3xs'],
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing['2xl'],
    paddingVertical: spacing.lg,
  },
  // Three per row, on any width.
  option: {
    width: '33.33%',
    alignItems: 'center',
    gap: spacing.lg,
  },
  picture: {
    borderRadius: radius.pill,
  },
  // A gap in the sheet's color, then the blue of a chosen option.
  ringed: {
    boxShadow: [
      ring(borderWidth.thick, colors.surface),
      ring(borderWidth.thick * 2, colors.accent),
    ],
  },
  check: {
    position: 'absolute',
    right: -spacing['2xs'],
    bottom: -spacing['2xs'],
    width: sizes.avatarBadge,
    height: sizes.avatarBadge,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    boxShadow: [ring(borderWidth.thick, colors.surface)],
  },
});
