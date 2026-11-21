// Settings (DESIGN.md §5.11). Appearance has a third "Phone" option because the
// theme follows the phone by default (user, 2026-11-03). Tap-to-spell and
// sign-in arrive in Stage 2.

import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Pattern, Rect } from 'react-native-svg';

import { Dialog, Toggle } from '@/components/controls';
import { Icon } from '@/components/icons';
import { ScreenHeader } from '@/components/parts';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { StickerButton } from '@/components/StickerButton';
import { NEW_PROFILE, useProfile } from '@/features/profile/ProfileProvider';
import { useSettings } from '@/features/settings/SettingsProvider';
import { useToast } from '@/features/toast/ToastProvider';
import { butter, night } from '@/theme/tokens';
import { lineHeightFor, useTheme, useThemeChoice, type ThemeChoiceValue } from '@/theme';

const APPEARANCE: { value: ThemeChoiceValue; label: string; line: string }[] = [
  { value: 'system', label: 'Phone', line: 'Matches your phone' },
  { value: 'butter', label: 'Butter', line: 'Always light' },
  { value: 'night', label: 'Night', line: 'Always dark' },
];

export default function Settings() {
  const { colors, type } = useTheme();
  const { choice, setChoice } = useThemeChoice();
  const { settings, set } = useSettings();
  const { update } = useProfile();
  const toast = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const version = Constants.expoConfig?.version ?? '1.0.0';
  const name = (Constants.expoConfig?.name ?? 'Scrawl').toUpperCase();

  const deleteProgress = () => {
    setConfirmDelete(false);
    update(() => NEW_PROFILE);
    toast({ kind: 'success', title: 'Progress deleted' });
    router.replace('/');
  };

  return (
    <Screen scroll>
      <ScreenHeader title="Settings" />

      <Group title="APPEARANCE">
        <View style={styles.swatches}>
          {APPEARANCE.map((o) => (
            <Pressable
              key={o.value}
              onPress={() => setChoice(o.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: choice === o.value }}
              accessibilityLabel={`${o.label}, ${o.line}`}
              style={styles.swatchOption}
            >
              <Swatch kind={o.value} selected={choice === o.value} />
              <View style={styles.swatchLabel}>
                <Text style={[type.cardTitle, { color: colors.cardText, fontSize: 17 }]}>{o.label}</Text>
                {choice === o.value && (
                  <View style={[styles.tick, { backgroundColor: colors.cobalt }]}>
                    <Icon name="check" size={12} color={colors.paper} strokeWidth={4} />
                  </View>
                )}
              </View>
              <Text style={[type.body, { color: colors.cardText, fontSize: 13, lineHeight: 17 }]}>{o.line}</Text>
            </Pressable>
          ))}
        </View>
      </Group>

      <Group title="SOUND AND FEEL" rows>
        <ToggleRow label="Sound effects" value={settings.sound} onChange={(v) => set('sound', v)} />
        <ToggleRow label="Music" value={settings.music} onChange={(v) => set('music', v)} divider />
        <ToggleRow label="Haptics" value={settings.haptics} onChange={(v) => set('haptics', v)} divider />
      </Group>

      <Group title="ACCESSIBILITY" rows>
        <ToggleRow label="Reduce motion" value={settings.reduceMotion} onChange={(v) => set('reduceMotion', v)} />
      </Group>

      <Group title="ACCOUNT" rows>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={[type.cardTitle, { color: colors.cardText }]}>Playing as a guest</Text>
            <Text style={[type.body, { color: colors.cardText, fontSize: 15, lineHeight: 19 }]}>Progress lives on this device only</Text>
          </View>
        </View>
        <Pressable
          onPress={() => setConfirmDelete(true)}
          accessibilityRole="button"
          style={[styles.row, { backgroundColor: colors.bubblegum, borderTopWidth: 2, borderTopColor: colors.soft }]}
        >
          <Text style={[type.cardTitle, { color: colors.ink, flex: 1 }]}>Delete progress</Text>
          <Icon name="x" size={20} color={colors.ink} />
        </Pressable>
      </Group>

      <Pressable
        onLongPress={__DEV__ ? () => router.push('/dev') : undefined}
        accessibilityHint={__DEV__ ? 'Long-press for developer tools' : undefined}
        style={{ alignSelf: 'center', padding: 8 }}
      >
        <Text style={[type.monoLabel, { color: colors.text }]}>
          {name} {version}
        </Text>
      </Pressable>

      <Dialog
        visible={confirmDelete}
        title="Delete progress?"
        body="Your rating and stats on this device will reset. This can't be undone."
        onRequestClose={() => setConfirmDelete(false)}
      >
        <StickerButton onPress={() => setConfirmDelete(false)} fill={colors.cobalt} radius={20} contentStyle={styles.dialogButton}>
          <Text style={[type.cardTitle, { color: colors.paper }]}>Keep it</Text>
        </StickerButton>
        <StickerButton onPress={deleteProgress} fill={colors.bubblegum} radius={18} contentStyle={styles.dialogButton}>
          <Text style={[type.cardTitle, { color: colors.ink }]}>Delete</Text>
        </StickerButton>
      </Dialog>
    </Screen>
  );
}

function Group({ title, rows, children }: { title: string; rows?: boolean; children: React.ReactNode }) {
  const { colors, type } = useTheme();
  return (
    <View style={{ gap: 8 }}>
      <Text style={[type.monoLabel, { color: colors.text, marginLeft: 6 }]}>{title}</Text>
      <StickerBox radius={24} shadow="cardLarge" contentStyle={rows ? { overflow: 'hidden' } : { padding: 12 }}>
        {children}
      </StickerBox>
    </View>
  );
}

function ToggleRow({ label, value, onChange, divider }: { label: string; value: boolean; onChange: (v: boolean) => void; divider?: boolean }) {
  const { colors, type } = useTheme();
  return (
    <View style={[styles.row, divider && { borderTopWidth: 2, borderTopColor: colors.soft }]}>
      <Text style={[type.cardTitle, { color: colors.cardText, flex: 1, fontSize: 20, lineHeight: 24 }]}>{label}</Text>
      <Toggle label={label} value={value} onChange={onChange} />
    </View>
  );
}

/** A mini preview of a theme: background and dots, a white letter tile, a Bubblegum tile and a Cobalt disc. "Phone" shows both halves. */
function Swatch({ kind, selected }: { kind: ThemeChoiceValue; selected: boolean }) {
  const { colors, fonts } = useTheme();
  const bg = kind === 'night' ? night.bg : butter.bg;
  return (
    <View style={[styles.swatch, { borderColor: selected ? colors.cobalt : 'transparent' }]}>
      <View style={[styles.swatchInner, { borderColor: colors.ink, backgroundColor: bg }]}>
        <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
          <Defs>
            <Pattern id={`sw-${kind}`} width={10} height={10} patternUnits="userSpaceOnUse">
              <Circle cx={5} cy={5} r={1.2} fill={kind === 'night' ? night.dot : butter.dot} />
            </Pattern>
          </Defs>
          {kind === 'system' && <Rect x="50%" width="50%" height="100%" fill={night.bg} />}
          <Rect width="100%" height="100%" fill={`url(#sw-${kind})`} />
        </Svg>
        <View style={[styles.miniTile, { backgroundColor: colors.paper, borderColor: colors.ink }]}>
          <Text style={{ fontFamily: fonts.display[800], fontSize: 11, lineHeight: lineHeightFor(11), color: colors.ink }}>A</Text>
        </View>
        <View style={[styles.miniTile, { backgroundColor: colors.bubblegum, borderColor: colors.ink }]} />
        <View style={[styles.miniDisc, { backgroundColor: colors.cobalt, borderColor: colors.ink }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, paddingVertical: 14, minHeight: 64 },
  swatches: { flexDirection: 'row', gap: 8 },
  swatchOption: { flex: 1, gap: 4 },
  swatchLabel: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tick: { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  swatch: { borderWidth: 4, borderRadius: 16, padding: 2 },
  swatchInner: { height: 46, borderWidth: 2, borderRadius: 11, overflow: 'hidden', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3 },
  miniTile: { width: 18, height: 18, borderWidth: 2, borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  miniDisc: { width: 18, height: 18, borderWidth: 2, borderRadius: 9 },
  dialogButton: { alignItems: 'center', justifyContent: 'center', minHeight: 56 },
});
