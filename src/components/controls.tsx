// Form controls in the sticker style: a toggle switch and a two-way segmented
// control (DESIGN.md §4.7), and a modal dialog card.

import type { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icons';
import { lineHeightFor, useTheme } from '@/theme';

/** 76×42 pill. ON is Mint with the label on the left; OFF is clear with the label on the right. */
export function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  const { colors, fonts } = useTheme();
  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      hitSlop={6}
      style={[styles.toggle, { borderColor: colors.line, backgroundColor: value ? colors.mint : 'transparent', flexDirection: value ? 'row' : 'row-reverse' }]}
    >
      <Text style={{ fontFamily: fonts.mono[700], fontSize: 11, lineHeight: lineHeightFor(11), color: value ? colors.ink : colors.cardText }}>
        {value ? 'ON' : 'OFF'}
      </Text>
      <View style={[styles.knob, { borderColor: colors.line, backgroundColor: value ? colors.paper : colors.card }]} />
    </Pressable>
  );
}

/** Two pills; the selected one is filled with a check. */
export function Segmented<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  const { colors, type } = useTheme();
  return (
    <View style={styles.segmented} accessibilityRole="tablist">
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={[styles.segment, { borderColor: colors.line, backgroundColor: selected ? colors.text : colors.card }]}
          >
            {selected && <Icon name="check" size={16} color={colors.bg} strokeWidth={3.5} />}
            <Text numberOfLines={1} style={[type.cardTitle, { color: selected ? colors.bg : colors.cardText }]}>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** A centred card over a dimmed screen, e.g. the forfeit dialog (DESIGN.md §11.5). */
export function Dialog({ visible, title, body, children, onRequestClose }: { visible: boolean; title: string; body: string; children: ReactNode; onRequestClose: () => void }) {
  const { colors, type } = useTheme();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onRequestClose} statusBarTranslucent>
      <View style={styles.scrim}>
        <View style={{ alignSelf: 'stretch' }}>
          <View style={[styles.dialogShadow, { backgroundColor: colors.ink }]} />
          <View style={[styles.dialog, { backgroundColor: colors.card, borderColor: colors.ink }]} accessibilityViewIsModal>
            <Text style={[type.screenTitle, { color: colors.cardText, textAlign: 'center', fontSize: 30, lineHeight: 34 }]} accessibilityRole="header">
              {title}
            </Text>
            <Text style={[type.body, { color: colors.cardText, textAlign: 'center' }]}>{body}</Text>
            {children}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  toggle: { width: 76, height: 42, borderWidth: 3, borderRadius: 99, alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 6 },
  knob: { width: 28, height: 28, borderRadius: 14, borderWidth: 3 },
  segmented: { flexDirection: 'row', gap: 10 },
  segment: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 52, borderWidth: 3, borderRadius: 99, paddingHorizontal: 12 },
  scrim: { flex: 1, backgroundColor: 'rgba(20,20,20,.55)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  dialogShadow: { ...StyleSheet.absoluteFill, borderRadius: 28, transform: [{ translateX: 6 }, { translateY: 7 }] },
  dialog: { borderWidth: 4, borderRadius: 28, paddingHorizontal: 20, paddingVertical: 22, gap: 14 },
});
