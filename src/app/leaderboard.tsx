// Leaderboard (DESIGN.md §5.9). Stage 1 has no server, so the rows are the
// design's sample players; your own row uses your real rating. House players
// never appear here.

import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar, type AvatarId } from '@/components/avatar/Avatar';
import { Segmented } from '@/components/controls';
import { ScreenHeader, Tag } from '@/components/parts';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { TierChip } from '@/components/TierChip';
import { useProfile } from '@/features/profile/ProfileProvider';
import { tierForRating } from '@/game/tiers';
import { lineHeightFor, useTheme } from '@/theme';

// DESIGN.md §6 sample leaderboard.
const SAMPLE: { name: string; country: string; rating: number; avatar: AvatarId }[] = [
  { name: 'mxlr_', country: 'KR', rating: 2874, avatar: 'haze' },
  { name: 'quillbert', country: 'US', rating: 2851, avatar: 'wren' },
  { name: 'sawdust.ln', country: 'GB', rating: 2839, avatar: 'juno' },
  { name: 'haru_no_ji', country: 'JP', rating: 2812, avatar: 'teddy' },
  { name: 'papaya_pete', country: 'BR', rating: 2790, avatar: 'sprout' },
  { name: 'ellisonw', country: 'US', rating: 2776, avatar: 'kit' },
  { name: 'zoe.bee', country: 'AU', rating: 2761, avatar: 'wren' },
  { name: 'tomkat_', country: 'CA', rating: 2748, avatar: 'marlow' },
];

const COUNTRY_NAMES: Record<string, string> = { US: 'United States', GB: 'United Kingdom', AU: 'Australia', CA: 'Canada' };

export default function Leaderboard() {
  const { colors, type, fonts } = useTheme();
  const { profile } = useProfile();
  const [scope, setScope] = useState<'global' | 'country'>('global');
  const rows = scope === 'global' ? SAMPLE : SAMPLE.filter((r) => r.country === profile.country);
  const mono = (size: number, color = colors.cardText) => ({ fontFamily: fonts.mono[700], fontSize: size, lineHeight: lineHeightFor(size), color });

  return (
    <Screen
      scroll
      footer={
        <>
          <StickerBox fill={colors.bubblegum} radius={24} shadow="cardLarge" contentStyle={styles.you}>
            <Text style={mono(16, colors.ink)}>#—</Text>
            <Avatar id={profile.avatar} size={40} />
            <View style={{ flex: 1, gap: 4 }}>
              <Text numberOfLines={1} style={[type.cardTitle, { color: colors.ink }]}>
                You · {profile.username}
              </Text>
              <TierChip tier={tierForRating(profile.rating)} size="s" style={{ alignSelf: 'flex-start' }} />
            </View>
            <Text style={mono(16, colors.ink)}>{profile.rating.toLocaleString('en-US')}</Text>
          </StickerBox>
          <Text style={[type.monoLabel, { color: colors.text, textAlign: 'center' }]}>SAMPLE PLAYERS · LIVE RANKINGS COME WITH ONLINE PLAY</Text>
        </>
      }
    >
      <ScreenHeader title="Leaderboard" />
      <Segmented
        options={[
          { value: 'global', label: 'Global' },
          { value: 'country', label: COUNTRY_NAMES[profile.country] ?? profile.country },
        ]}
        value={scope}
        onChange={setScope}
      />
      <StickerBox radius={26} shadow="cardLarge" contentStyle={{ overflow: 'hidden' }}>
        {rows.length === 0 ? (
          <View style={styles.empty}>
            <Text style={[type.cardTitle, { color: colors.cardText }]}>No scores here yet</Text>
            <Text style={[type.body, { color: colors.cardText, textAlign: 'center' }]}>Play ranked to claim the top spot.</Text>
          </View>
        ) : (
          rows.map((r, i) => (
            <View key={r.name} style={[styles.row, i > 0 && { borderTopWidth: 2, borderTopColor: colors.soft }]}>
              <Text style={[mono(15), { width: 22 }]}>{i + 1}</Text>
              <Avatar id={r.avatar} size={34} />
              <Text numberOfLines={1} style={[type.cardTitle, { color: colors.cardText, flex: 1 }]}>
                {r.name}
              </Text>
              <Tag label={r.country} fill={colors.card} color={colors.cardText} outline={colors.line} />
              <Text style={[mono(15), { width: 52, textAlign: 'right' }]}>{r.rating.toLocaleString('en-US')}</Text>
            </View>
          ))
        )}
      </StickerBox>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 11 },
  you: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10 },
  empty: { alignItems: 'center', gap: 6, padding: 24 },
});
