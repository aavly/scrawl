// Home (DESIGN.md §5.3). New players who haven't done the tutorial go to
// Welcome first. A navigation screen: flat, no dots.

import { Redirect, router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar/Avatar';
import { Icon, type IconName } from '@/components/icons';
import { ProgressBar } from '@/components/parts';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { StickerButton } from '@/components/StickerButton';
import { TierChip } from '@/components/TierChip';
import { useProfile } from '@/features/profile/ProfileProvider';
import { pointsToNextTier, tierForRating } from '@/game/tiers';
import { lineHeightFor, useTheme } from '@/theme';

export default function Home() {
  const { colors, type, fonts } = useTheme();
  const { profile } = useProfile();

  if (!profile.tutorialDone) return <Redirect href="/welcome" />;

  const tier = tierForRating(profile.rating);
  const next = pointsToNextTier(profile.rating);
  const floor = Math.max(tier.min, 1000);
  const progress = next ? (profile.rating - floor) / (next.next.min - floor) : 1;
  const mono = { fontFamily: fonts.mono[700], fontSize: 12, lineHeight: lineHeightFor(12), letterSpacing: 1.2, color: colors.cardText };

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable onPress={() => router.push('/profile')} accessibilityRole="button" accessibilityLabel={`Profile, ${profile.username}`} style={styles.who}>
          <Avatar id={profile.avatar} size={44} />
          <Text numberOfLines={1} style={[type.screenTitle, { color: colors.text, flexShrink: 1 }]}>
            {profile.username}
          </Text>
        </Pressable>
        <StickerButton onPress={() => router.push('/settings')} accessibilityLabel="Settings" shadow="secondary" radius={22} style={styles.circle} contentStyle={styles.center}>
          <Icon name="gear" size={22} color={colors.cardText} strokeWidth={2.5} />
        </StickerButton>
      </View>

      <StickerBox radius={28} shadow="cardLarge" style={styles.flex} contentStyle={styles.rankCard}>
        <TierChip tier={tier} size="l" />
        <Text style={mono}>RATING</Text>
        <Text adjustsFontSizeToFit numberOfLines={1} style={[type.ratingHero, { color: colors.cardText }]}>
          {profile.rating.toLocaleString('en-US')}
        </Text>
        <View style={{ alignSelf: 'stretch', paddingHorizontal: 18 }}>
          <ProgressBar value={progress} />
        </View>
        {next && (
          <Text style={mono}>
            {next.points} TO {next.next.name}
          </Text>
        )}
        <Pressable onPress={() => router.push('/ladder')} accessibilityRole="link" hitSlop={8}>
          <Text style={[mono, { fontSize: 11, textDecorationLine: 'underline' }]}>SEE ALL RANKS ›</Text>
        </Pressable>
      </StickerBox>

      <StickerButton onPress={() => router.push('/finding')} accessibilityLabel="Play ranked" fill={colors.cobalt} shadow="stepLarge" radius={28} contentStyle={styles.play}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: fonts.display[800], fontSize: 50, lineHeight: 54, color: colors.paper }}>PLAY</Text>
          <Text style={[type.monoLabel, { color: colors.paper }]}>RANKED · 80 SEC</Text>
        </View>
        <View style={[styles.playDisc, { backgroundColor: colors.butter, borderColor: colors.ink }]}>
          <Icon name="play" size={26} color={colors.ink} />
        </View>
      </StickerButton>

      <View style={styles.shortcuts}>
        <Shortcut label="Practice" onPress={() => router.push('/practice')}>
          <View style={styles.pair}>
            <Avatar id="pip" size={34} badge={false} />
            <Avatar id="bolt" size={34} badge={false} style={{ marginLeft: -10 }} />
          </View>
        </Shortcut>
        <Shortcut label="Ranks" onPress={() => router.push('/leaderboard')} icon="trophy" />
        <Shortcut label="Profile" onPress={() => router.push('/profile')} icon="person" />
      </View>
    </Screen>
  );
}

function Shortcut({ label, onPress, icon, children }: { label: string; onPress: () => void; icon?: IconName; children?: React.ReactNode }) {
  const { colors, type } = useTheme();
  return (
    <StickerButton onPress={onPress} accessibilityLabel={label} radius={22} style={styles.flex} contentStyle={styles.shortcut}>
      {children ?? <Icon name={icon!} size={26} color={colors.cardText} strokeWidth={2.5} />}
      <Text style={[type.cardTitle, { color: colors.cardText }]}>{label}</Text>
    </StickerButton>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  who: { flexDirection: 'row', alignItems: 'center', gap: 12, flexShrink: 1 },
  circle: { width: 44, height: 44 },
  rankCard: { alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 20 },
  play: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, minHeight: 100 },
  playDisc: { width: 60, height: 60, borderRadius: 30, borderWidth: 3, alignItems: 'center', justifyContent: 'center', paddingLeft: 4 },
  shortcuts: { flexDirection: 'row', gap: 10 },
  shortcut: { alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 92, paddingVertical: 10 },
  pair: { flexDirection: 'row' },
});
