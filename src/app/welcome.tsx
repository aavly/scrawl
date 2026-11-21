// Welcome (DESIGN.md §5.1): the first screen a new player sees. "Let's play"
// starts the tutorial. The "I already have an account" link arrives with
// sign-in in Stage 2.

import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Polygon } from 'react-native-svg';

import { Icon } from '@/components/icons';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { StickerButton } from '@/components/StickerButton';
import { lineHeightFor, useTheme } from '@/theme';

export default function Welcome() {
  const { colors, type, fonts } = useTheme();
  // S Bubblegum, C white, R Mint, A white, W Cobalt, L Bubblegum (DESIGN.md §5.1).
  const tiles = [
    { l: 'S', fill: colors.bubblegum, ink: colors.ink, r: '-4deg' },
    { l: 'C', fill: colors.paper, ink: colors.ink, r: '2deg' },
    { l: 'R', fill: colors.mint, ink: colors.ink, r: '-2deg' },
    { l: 'A', fill: colors.paper, ink: colors.ink, r: '3deg' },
    { l: 'W', fill: colors.cobalt, ink: colors.paper, r: '-3deg' },
    { l: 'L', fill: colors.bubblegum, ink: colors.ink, r: '2deg' },
  ];

  return (
    <Screen
      dots
      footer={
        <>
          <StickerButton onPress={() => router.replace('/tutorial')} fill={colors.cobalt} shadow="stepLarge" radius={28} contentStyle={styles.cta}>
            <Text style={[type.screenTitle, { color: colors.paper, fontSize: 36, lineHeight: 40 }]}>Let&apos;s play</Text>
            <Icon name="arrow" size={28} color={colors.paper} strokeWidth={3.5} />
          </StickerButton>
          <Text style={[type.monoLabel, { color: colors.text, textAlign: 'center' }]}>NO SIGN-UP · YOU&apos;LL PLAY AS A GUEST</Text>
        </>
      }
    >
      <View style={{ marginTop: 40, gap: 10 }}>
        <View style={styles.tiles} accessibilityLabel="Scrawl">
          {tiles.map((t) => (
            <StickerBox key={t.l} fill={t.fill} shadow="step" radius={12} style={[styles.tile, { transform: [{ rotate: t.r }] }]} contentStyle={styles.center}>
              <Text style={{ fontFamily: fonts.display[800], fontSize: 26, lineHeight: 30, color: t.ink }}>{t.l}</Text>
            </StickerBox>
          ))}
          <View style={styles.burst} pointerEvents="none">
            <Svg width={58} height={58} viewBox="0 0 58 58">
              <Polygon points={burst(29, 29, 27, 21, 10)} fill={colors.bubblegum} stroke={colors.ink} strokeWidth={3} strokeLinejoin="round" />
            </Svg>
            <Text style={[styles.burstText, { fontFamily: fonts.display[800], fontSize: 16, lineHeight: lineHeightFor(16), color: colors.ink }]}>1v1</Text>
          </View>
        </View>
        <Svg width={260} height={14} viewBox="0 0 260 14">
          <Path d="M3 9 Q 40 2 80 8 T 160 7 T 257 6" fill="none" stroke={colors.cobalt} strokeWidth={5} strokeLinecap="round" />
        </Svg>
      </View>

      <Text style={[type.display, { color: colors.text }]} accessibilityRole="header">
        Find words. Beat people.
      </Text>
      <Text style={[type.body, { color: colors.text, fontSize: 19, lineHeight: 25 }]}>80-second word battles. Climb the ranks worldwide.</Text>
    </Screen>
  );
}

/** Points for a star polygon. */
function burst(cx: number, cy: number, outer: number, inner: number, spikes: number) {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
  }
  return pts.join(' ');
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  tiles: { flexDirection: 'row', gap: 6 },
  tile: { width: 50, height: 50 },
  burst: { position: 'absolute', right: -6, top: -26, width: 58, height: 58 },
  burstText: { position: 'absolute', left: 0, right: 0, top: 19, textAlign: 'center' },
  cta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14, minHeight: 84 },
});
