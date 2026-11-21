// Profile (DESIGN.md §5.10). The guest "Keep your progress" card arrives with
// sign-in in Stage 2; the "Beaten 3 of 5" strip is skipped for now (user, 2026-11-02).

import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar/Avatar';
import { Icon } from '@/components/icons';
import { ScreenHeader, Tag } from '@/components/parts';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { StickerButton } from '@/components/StickerButton';
import { TierChip } from '@/components/TierChip';
import { useProfile } from '@/features/profile/ProfileProvider';
import { tierForRating } from '@/game/tiers';
import { lineHeightFor, useTheme } from '@/theme';

export default function Profile() {
  const { colors, type } = useTheme();
  const { profile } = useProfile();

  return (
    <Screen scroll>
      <ScreenHeader title="Profile" />

      <View style={styles.identity}>
        <View>
          <Avatar id={profile.avatar} size={92} />
          <StickerButton
            onPress={() => router.push('/avatar')}
            accessibilityLabel="Change avatar"
            fill={colors.butter}
            shadow={undefined}
            radius={20}
            style={styles.pencil}
            contentStyle={styles.center}
          >
            <Icon name="pencil" size={18} color={colors.ink} strokeWidth={2.5} />
          </StickerButton>
        </View>
        <View style={{ flex: 1, gap: 8 }}>
          <Text numberOfLines={1} adjustsFontSizeToFit style={[type.screenTitle, { color: colors.text }]}>
            {profile.username}
          </Text>
          <View style={styles.row}>
            <Tag label={profile.country} fill={colors.butter} color={colors.ink} />
            <View style={[styles.guest, { borderColor: colors.text }]}>
              <Text style={[type.monoLabel, { color: colors.text, fontSize: 11 }]}>GUEST</Text>
            </View>
          </View>
        </View>
      </View>

      <StickerBox radius={24} shadow="cardLarge" contentStyle={styles.rating}>
        <TierChip tier={tierForRating(profile.rating)} size="l" />
        <Text style={[type.scoreResults, { color: colors.cardText }]}>{profile.rating.toLocaleString('en-US')}</Text>
      </StickerBox>

      <View style={styles.grid}>
        <Stat label="WINS" value={String(profile.wins)} />
        <Stat label="LOSSES" value={String(profile.losses)} />
      </View>
      <View style={styles.grid}>
        <Stat label="BEST WORD" value={profile.bestWord ?? '—'} />
        <Stat label="HIGH SCORE" value={profile.highScore ? profile.highScore.toLocaleString('en-US') : '—'} />
      </View>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  const { colors, fonts } = useTheme();
  return (
    <StickerBox radius={22} style={{ flex: 1 }} contentStyle={{ padding: 14, gap: 4 }}>
      <Text style={{ fontFamily: fonts.mono[700], fontSize: 11, lineHeight: lineHeightFor(11), letterSpacing: 1, color: colors.cardText }}>{label}</Text>
      <Text numberOfLines={1} adjustsFontSizeToFit style={{ fontFamily: fonts.display[800], fontSize: 30, lineHeight: 36, color: colors.cardText }}>
        {value}
      </Text>
    </StickerBox>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  pencil: { position: 'absolute', right: -6, bottom: -6, width: 40, height: 40 },
  guest: { borderWidth: 2, borderStyle: 'dashed', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 2 },
  rating: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingVertical: 14 },
  grid: { flexDirection: 'row', gap: 12 },
});
