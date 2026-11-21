// Update required (DESIGN.md §5.13). Blocking: no back, and Android's back
// button does nothing here (§12). Stage 2's minimum-version check opens it.

import { useEffect } from 'react';
import { BackHandler, Linking, Platform, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icons';
import { Screen } from '@/components/Screen';
import { StickerBox } from '@/components/StickerBox';
import { StickerButton } from '@/components/StickerButton';
import { useTheme } from '@/theme';

export default function Update() {
  const { colors, type, fonts } = useTheme();

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => sub.remove();
  }, []);

  // Store links are added with the store listings in Stage 4.
  const openStore = () => Linking.openURL(Platform.OS === 'ios' ? 'itms-apps://' : 'market://').catch(() => {});

  return (
    <Screen
      footer={
        <>
          <StickerButton onPress={openStore} fill={colors.cobalt} shadow="stepLarge" radius={26} contentStyle={styles.cta}>
            <Text style={[type.screenTitle, { color: colors.paper }]}>Update now</Text>
          </StickerButton>
          <Text style={[type.monoLabel, { color: colors.text, textAlign: 'center' }]}>A NEWER VERSION IS REQUIRED</Text>
        </>
      }
      contentStyle={{ justifyContent: 'center', alignItems: 'center' }}
    >
      <View style={styles.stack}>
        {[colors.bubblegum, colors.mint, colors.paper].map((fill, i) => (
          <StickerBox key={i} fill={fill} shadow="step" radius={14} style={[styles.tile, { transform: [{ rotate: `${(i - 1) * 6}deg` }], marginTop: i ? -38 : 0 }]} contentStyle={styles.center}>
            {i === 2 && <Icon name="up" size={28} color={colors.ink} />}
          </StickerBox>
        ))}
      </View>
      <Text style={[type.display, { color: colors.text, textAlign: 'center', fontSize: 44, lineHeight: 48 }]} accessibilityRole="header">
        Time for an update
      </Text>
      <Text style={[type.body, { color: colors.text, textAlign: 'center', fontFamily: fonts.display[600] }]}>Update to keep playing ranked.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  stack: { alignItems: 'center', marginBottom: 12 },
  tile: { width: 64, height: 64 },
  cta: { alignItems: 'center', justifyContent: 'center', minHeight: 68 },
});
