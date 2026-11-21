// Avatar picker (DESIGN.md §7.2). The "MORE SOON" locked slots are skipped
// for now (user, 2026-11-02).

import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar, PLAYER_AVATAR_IDS, type AvatarId } from '@/components/avatar/Avatar';
import { avatarArt } from '@/components/avatar/art.generated';
import { Icon } from '@/components/icons';
import { ScreenHeader } from '@/components/parts';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { StickerButton } from '@/components/StickerButton';
import { useProfile } from '@/features/profile/ProfileProvider';
import { useToast } from '@/features/toast/ToastProvider';
import { useTheme } from '@/theme';

export default function AvatarPicker() {
  const { colors, type } = useTheme();
  const { profile, update } = useProfile();
  const toast = useToast();
  const [chosen, setChosen] = useState<AvatarId>(profile.avatar);
  // Two fixed rows of four: no wrapping (see CLAUDE.md).
  const rows = [PLAYER_AVATAR_IDS.slice(0, 4), PLAYER_AVATAR_IDS.slice(4, 8)];

  const save = () => {
    update((p) => ({ ...p, avatar: chosen }));
    toast({ kind: 'success', title: 'Avatar saved' });
    router.back();
  };

  return (
    <Screen
      scroll
      footer={
        <StickerButton onPress={save} fill={colors.cobalt} shadow="stepLarge" radius={26} contentStyle={styles.cta}>
          <Text style={[type.screenTitle, { color: colors.paper }]}>Use this one</Text>
        </StickerButton>
      }
    >
      <ScreenHeader title="Avatar" />
      <View style={styles.preview}>
        <Avatar id={chosen} size={124} ring={colors.cobalt} />
      </View>
      <Text style={[type.monoLabel, { color: colors.text }]}>STARTERS · FREE</Text>
      <StickerBox radius={26} shadow="cardLarge" contentStyle={{ padding: 14, gap: 14 }}>
        {rows.map((row, r) => (
          <View key={r} style={styles.row}>
            {row.map((id) => {
              const selected = id === chosen;
              return (
                <Pressable
                  key={id}
                  onPress={() => setChosen(id)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  accessibilityLabel={avatarArt[id].name}
                  style={styles.option}
                >
                  <View>
                    <Avatar id={id} size={64} ring={selected ? colors.cobalt : undefined} />
                    {selected && (
                      <View style={[styles.check, { backgroundColor: colors.cobalt, borderColor: colors.paper }]}>
                        <Icon name="check" size={14} color={colors.paper} strokeWidth={3.5} />
                      </View>
                    )}
                  </View>
                  <Text style={[type.monoLabel, { color: colors.cardText, fontSize: 11 }]}>{avatarArt[id].name.toUpperCase()}</Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </StickerBox>
    </Screen>
  );
}

const styles = StyleSheet.create({
  preview: { alignItems: 'center', paddingVertical: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  option: { alignItems: 'center', gap: 6, width: '24%' },
  check: { position: 'absolute', right: -4, top: -4, width: 26, height: 26, borderRadius: 13, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  cta: { alignItems: 'center', justifyContent: 'center', minHeight: 68 },
});
