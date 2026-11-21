// Rank ladder (DESIGN.md §8, the Ladder screen): every tier top down, where
// you are, and which house player meets you there.

import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar/Avatar';
import { ScreenHeader, Tag } from '@/components/parts';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { TierChip } from '@/components/TierChip';
import { useProfile } from '@/features/profile/ProfileProvider';
import { housePlayerForRating } from '@/game/housePlayers';
import { RATING_FLOOR, START_RATING, TIERS, tierForRating } from '@/game/tiers';
import { lineHeightFor, useTheme } from '@/theme';

export default function Ladder() {
  const { colors, type, fonts } = useTheme();
  const { profile } = useProfile();
  const current = tierForRating(profile.rating).id;
  const tiers = [...TIERS].reverse();
  const mono = { fontFamily: fonts.mono[700], fontSize: 12, lineHeight: lineHeightFor(12), color: colors.cardText };

  return (
    <Screen scroll>
      <ScreenHeader title="Ranks" />
      <Text style={[type.body, { color: colors.text, fontSize: 18, lineHeight: 24 }]}>Every 100 points is a step. House players meet you at your level.</Text>

      <StickerBox radius={26} shadow="cardLarge" contentStyle={{ overflow: 'hidden' }}>
        {tiers.map((t, i) => {
          const next = tiers[i - 1];
          const range = next ? `${t.min.toLocaleString('en-US')}–${(next.min - 1).toLocaleString('en-US')}` : `${t.min.toLocaleString('en-US')}+`;
          const you = t.id === current;
          return (
            <View
              key={t.id}
              accessibilityLabel={`${t.name}, ${range}${you ? ', you are here' : ''}`}
              style={[styles.row, i > 0 && { borderTopWidth: 2, borderTopColor: colors.soft }, you && { backgroundColor: colors.butter }]}
            >
              <TierChip tier={t} size="m" />
              <Text style={[mono, { flex: 1, color: you ? colors.ink : colors.cardText }]}>{range}</Text>
              {you && <Tag label="YOU" />}
              <Avatar id={housePlayerForRating(t.min).id} size={34} badge={false} />
            </View>
          );
        })}
      </StickerBox>

      <Text style={[type.monoLabel, { color: colors.text, textAlign: 'center' }]}>
        NEW PLAYERS START AT {START_RATING.toLocaleString('en-US')} · RATING NEVER DROPS BELOW {RATING_FLOOR.toLocaleString('en-US')}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10 },
});
