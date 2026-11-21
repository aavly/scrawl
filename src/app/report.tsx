// Report a player (DESIGN.md §5.12). Only human opponents can be reported, so
// in Stage 1 (house players only) this is reached from the dev hub. Sending
// does nothing until the Stage 2 server exists.

import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Icon } from '@/components/icons';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { StickerButton } from '@/components/StickerButton';
import { useToast } from '@/features/toast/ToastProvider';
import { lineHeightFor, useTheme } from '@/theme';

const REASONS = ['Offensive username or avatar', 'Cheating or using a tool', 'Harassment or abuse', 'Something else'];

export default function Report() {
  const { colors, type, fonts } = useTheme();
  const toast = useToast();
  const { name = 'this player' } = useLocalSearchParams<{ name?: string }>();
  const [reason, setReason] = useState<string | null>(null);
  const [details, setDetails] = useState('');

  const send = () => {
    toast({ kind: 'success', title: 'Report sent', line: 'Thanks. We’ll take a look.' });
    router.back();
  };

  return (
    <Screen
      scroll
      footer={
        <StickerButton onPress={send} disabled={!reason} fill={reason ? colors.cobalt : colors.disabledFill} shadow="stepLarge" radius={26} contentStyle={styles.cta}>
          <Text style={[type.screenTitle, { color: reason ? colors.paper : colors.disabledText }]}>Send report</Text>
        </StickerButton>
      }
    >
      <View style={styles.header}>
        <StickerButton onPress={() => router.back()} accessibilityLabel="Close" shadow="secondary" radius={22} style={{ width: 44, height: 44 }} contentStyle={styles.center}>
          <Icon name="x" size={18} color={colors.cardText} />
        </StickerButton>
        <Text numberOfLines={1} style={[type.screenTitle, { color: colors.text, flex: 1 }]} accessibilityRole="header">
          Report {name}
        </Text>
      </View>

      <StickerBox radius={24} shadow="cardLarge" contentStyle={{ overflow: 'hidden' }}>
        {REASONS.map((r, i) => {
          const selected = r === reason;
          return (
            <Pressable
              key={r}
              onPress={() => setReason(r)}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              style={[styles.reason, i > 0 && { borderTopWidth: 2, borderTopColor: colors.soft }, selected && { backgroundColor: colors.butter }]}
            >
              <View style={[styles.radio, { borderColor: selected ? colors.ink : colors.cardText, backgroundColor: selected ? colors.ink : 'transparent' }]}>
                {selected && <Icon name="check" size={12} color={colors.butter} strokeWidth={4} />}
              </View>
              <Text style={[type.bodyStrong, { color: selected ? colors.ink : colors.cardText, flex: 1 }]}>{r}</Text>
            </Pressable>
          );
        })}
      </StickerBox>

      <StickerBox radius={20} contentStyle={{ padding: 12 }}>
        <TextInput
          value={details}
          onChangeText={setDetails}
          placeholder="Anything else? (optional)"
          placeholderTextColor={colors.muted}
          multiline
          maxLength={500}
          style={{ minHeight: 90, fontFamily: fonts.display[500], fontSize: 16, lineHeight: lineHeightFor(16), color: colors.cardText, textAlignVertical: 'top' }}
        />
      </StickerBox>
      <Text style={[type.monoLabel, { color: colors.text, textAlign: 'center' }]}>THE MATCH RESULT STAYS THE SAME</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  reason: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, minHeight: 60 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  cta: { alignItems: 'center', justifyContent: 'center', minHeight: 68 },
});
