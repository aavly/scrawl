// Opponent reveal (DESIGN.md §5.5), then a 3-2-1 countdown into the round.
// The players animate in first; the countdown only appears after a pause so
// the match-up has time to register (user feedback, 2026-11-26).

import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';

import { Avatar } from '@/components/avatar/Avatar';
import { Headline, LevelPips, Tag } from '@/components/parts';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { TierChip } from '@/components/TierChip';
import { useProfile } from '@/features/profile/ProfileProvider';
import { useReduceMotion } from '@/features/settings/SettingsProvider';
import { housePlayer, isHousePlayerId } from '@/game/housePlayers';
import { tierForRating } from '@/game/tiers';
import { lineHeightFor, useTheme } from '@/theme';

export default function Reveal() {
  const { colors, type, fonts } = useTheme();
  const { profile } = useProfile();
  const params = useLocalSearchParams<{ mode?: string; opponent?: string; seed?: string }>();
  const mode = params.mode === 'practice' || params.mode === 'tutorial' ? params.mode : 'ranked';
  const house = housePlayer(params.opponent && isHousePlayerId(params.opponent) ? params.opponent : 'pip');
  // null while the players come in; then 3, 2, 1.
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const id = setTimeout(() => setCount(3), TIMELINE.countdown);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (count === null) return;
    if (count === 0) {
      router.replace({ pathname: '/round', params: { mode, opponent: house.id, seed: params.seed ?? '1' } });
      return;
    }
    const id = setTimeout(() => setCount((c) => (c === null ? c : c - 1)), 1000);
    return () => clearTimeout(id);
  }, [count, mode, house.id, params.seed]);

  // Short copy: one line each (user feedback, 2026-11-03).
  const headline = { tutorial: 'YOUR FIRST MATCH', practice: 'PRACTICE MATCH', ranked: `${house.name.toUpperCase()} STEPPED UP` }[mode];
  const note = {
    tutorial: 'Same board, 80 seconds. Most points wins.',
    practice: `${house.name} is a computer player. Unranked.`,
    ranked: `${house.name} is a computer player at your level. Counts for rating.`,
  }[mode];

  return (
    <Screen dots contentStyle={{ justifyContent: 'space-between' }}>
      <View style={{ gap: 22, paddingTop: 20 }}>
        <Headline text={headline} fill={colors.butter} size={38} />

        <View style={styles.cards}>
          <Enter delay={TIMELINE.you} from={{ x: -420 }} style={styles.flex}>
            <StickerBox radius={28} shadow="cardLarge" style={styles.flex} contentStyle={styles.card}>
              <Avatar id={profile.avatar} size={92} />
              <Text numberOfLines={1} adjustsFontSizeToFit style={[type.cardTitle, { color: colors.cardText, fontSize: 22, lineHeight: 26 }]}>
                {profile.username}
              </Text>
              <Tag label={profile.country} fill={colors.butter} color={colors.ink} />
              <TierChip tier={tierForRating(profile.rating)} size="m" />
              <Text style={[type.scoreResults, { color: colors.cardText, fontSize: 32, lineHeight: 36 }]}>
                {profile.rating.toLocaleString('en-US')}
              </Text>
            </StickerBox>
          </Enter>

          <Enter delay={TIMELINE.them} from={{ x: 420 }} style={styles.flex}>
            <StickerBox radius={28} shadow="cardLarge" fill={colors.bubblegum} style={styles.flex} contentStyle={styles.card}>
              <Avatar id={house.id} size={92} />
              <Text style={[type.cardTitle, { color: colors.ink, fontSize: 22, lineHeight: 26 }]}>{house.name}</Text>
              <Tag label="HOUSE PLAYER" />
              <Text style={{ fontFamily: fonts.mono[700], fontSize: 11, lineHeight: lineHeightFor(11), letterSpacing: 0.9, color: colors.ink }}>
                LEVEL {house.level} · {house.label}
              </Text>
              <LevelPips level={house.level} color={colors.ink} />
              <Text style={[type.body, { color: colors.ink, fontSize: 14, lineHeight: 18 }]}>plays like {house.playsLike}</Text>
            </StickerBox>
          </Enter>

          <Enter delay={TIMELINE.vs} from={{ scale: 0 }} style={styles.vs}>
            <View style={[styles.vsDisc, { backgroundColor: colors.ink }]} pointerEvents="none">
              <Text style={{ fontFamily: fonts.display[800], fontSize: 22, lineHeight: 26, color: colors.butter }}>VS</Text>
            </View>
          </Enter>
        </View>

        <Enter delay={TIMELINE.note} from={{ y: 24 }}>
          <StickerBox contentStyle={{ padding: 16 }}>
            <Text style={[type.bodyStrong, { color: colors.cardText, textAlign: 'center', fontSize: 16, lineHeight: 21 }]}>{note}</Text>
          </StickerBox>
        </Enter>
      </View>

      <View style={styles.countWrap}>
        {count !== null && (
          <Enter delay={0} from={{ scale: 0 }} style={StyleSheet.absoluteFill}>
            <View style={StyleSheet.absoluteFill} accessibilityLiveRegion="polite" accessibilityLabel={`Starting in ${Math.max(count, 1)}`}>
              <View style={[styles.countShadow, { backgroundColor: colors.shadow }]} />
              <View style={[styles.count, { backgroundColor: colors.cobalt, borderColor: colors.ink }]}>
                <Text style={{ fontFamily: fonts.mono[700], fontSize: 11, lineHeight: lineHeightFor(11), letterSpacing: 1.2, color: colors.paper }}>
                  STARTING IN
                </Text>
                {/* Each number pops in fresh. */}
                <Enter key={count} delay={0} from={{ scale: 0.4 }}>
                  <Text style={{ fontFamily: fonts.display[800], fontSize: 64, lineHeight: 70, color: colors.paper }}>{Math.max(count, 1)}</Text>
                </Enter>
              </View>
            </View>
          </Enter>
        )}
      </View>
    </Screen>
  );
}

/**
 * When each part arrives, in ms from opening the screen. The headline slams
 * in at once, the players follow, and the countdown waits ~2.5 s after the
 * last of them so the match-up registers.
 */
const TIMELINE = { you: 300, them: 650, vs: 1000, note: 1250, countdown: 3800 } as const;

/**
 * Brings its child in after `delay`: sliding from an offset and/or growing
 * from a scale, with a spring. With reduce motion it simply fades in on time.
 */
function Enter({
  children,
  delay,
  from,
  style,
}: {
  children: ReactNode;
  delay: number;
  from: { x?: number; y?: number; scale?: number };
  style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReduceMotion();
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withDelay(delay, reduced ? withTiming(1, { duration: 200 }) : withSpring(1, { damping: 13, stiffness: 170 }));
  }, [delay, reduced, progress]);
  const animated = useAnimatedStyle(() => {
    const p = progress.value;
    const still = reduced ? 1 : p;
    return {
      opacity: Math.min(1, p * 2),
      transform: [
        { translateX: (from.x ?? 0) * (1 - still) },
        { translateY: (from.y ?? 0) * (1 - still) },
        { scale: from.scale === undefined ? 1 : from.scale + (1 - from.scale) * still },
      ],
    };
  });
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  cards: { flexDirection: 'row', gap: 12 },
  card: { alignItems: 'center', gap: 8, paddingHorizontal: 8, paddingVertical: 18 },
  vs: { position: 'absolute', left: '50%', top: '42%', width: 60, height: 60, marginLeft: -30 },
  vsDisc: { flex: 1, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  countWrap: { alignSelf: 'center', width: 132, height: 132, marginBottom: 8 },
  countShadow: { ...StyleSheet.absoluteFill, borderRadius: 66, transform: [{ translateY: 6 }] },
  count: { ...StyleSheet.absoluteFill, borderRadius: 66, borderWidth: 4, alignItems: 'center', justifyContent: 'center' },
});
