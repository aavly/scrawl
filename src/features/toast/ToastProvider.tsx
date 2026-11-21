// Toasts (DESIGN.md §4.12): icon plus words, 4 s, tap to dismiss, announced
// politely to screen readers. Under the status bar on phone.

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/icons';
import { lineHeightFor, useTheme } from '@/theme';

export type ToastKind = 'info' | 'warning' | 'error' | 'success';
type Toast = { id: number; kind: ToastKind; title: string; line?: string };

const SHOW_MS = 4000;
const ToastContext = createContext<(t: Omit<Toast, 'id'>) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((t: Omit<Toast, 'id'>) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ ...t, id: Date.now() });
    AccessibilityInfo.announceForAccessibility([t.title, t.line].filter(Boolean).join('. '));
    timer.current = setTimeout(() => setToast(null), SHOW_MS);
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      {toast && <ToastView toast={toast} onDismiss={() => setToast(null)} />}
    </ToastContext.Provider>
  );
}

/** Returns a function that shows a toast: toast({ kind: 'success', title: 'Avatar saved' }). */
export function useToast() {
  return useContext(ToastContext);
}

const ICONS: Record<ToastKind, IconName> = { info: 'info', warning: 'alert', error: 'alert', success: 'check' };

function ToastView({ toast, onDismiss }: { toast: Toast; onDismiss: () => void }) {
  const { colors, fonts } = useTheme();
  const insets = useSafeAreaInsets();
  const fill = { info: colors.ink, warning: colors.butter, error: colors.bubblegum, success: colors.mint }[toast.kind];
  const text = toast.kind === 'info' ? colors.paper : colors.ink;
  return (
    <View pointerEvents="box-none" style={[styles.layer, { top: insets.top + 8 }]}>
      <Pressable onPress={onDismiss} accessibilityRole="alert" accessibilityHint="Tap to dismiss">
        <View style={[styles.shadow, { backgroundColor: colors.shadow }]} />
        <View style={[styles.toast, { backgroundColor: fill, borderColor: colors.ink }]}>
          <Icon name={ICONS[toast.kind]} size={20} color={text} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: fonts.display[700], fontSize: 15, lineHeight: lineHeightFor(15), color: text }}>{toast.title}</Text>
            {toast.line && <Text style={{ fontFamily: fonts.display[500], fontSize: 14, lineHeight: lineHeightFor(14), color: text }}>{toast.line}</Text>}
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { position: 'absolute', left: 14, right: 14, zIndex: 100 },
  shadow: { ...StyleSheet.absoluteFill, borderRadius: 18, transform: [{ translateX: 4 }, { translateY: 5 }] },
  toast: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 3, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10 },
});
