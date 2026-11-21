// Player settings kept on the device: sound, music, haptics, reduce motion.
// The theme choice lives in ThemeProvider.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useReducedMotion as useSystemReducedMotion } from 'react-native-reanimated';

import { setHapticsEnabled } from '@/feedback/feedback';

export type Settings = {
  sound: boolean;
  music: boolean;
  haptics: boolean;
  /** Turns off shakes, pulses, bobbing and confetti, on top of the phone's own setting. */
  reduceMotion: boolean;
};

export const DEFAULT_SETTINGS: Settings = { sound: true, music: true, haptics: true, reduceMotion: false };
const STORAGE_KEY = 'settings.v1';

export async function loadSettings(): Promise<Settings> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

type Value = { settings: Settings; set: <K extends keyof Settings>(key: K, value: Settings[K]) => void };

const SettingsContext = createContext<Value>({ settings: DEFAULT_SETTINGS, set: () => {} });

export function SettingsProvider({ initial, children }: { initial: Settings; children: ReactNode }) {
  const [settings, setSettings] = useState(initial);

  const set = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  useEffect(() => {
    setHapticsEnabled(settings.haptics);
  }, [settings.haptics]);

  const value = useMemo(() => ({ settings, set }), [settings, set]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): Value {
  return useContext(SettingsContext);
}

/** True if the phone or the in-app setting asks for less motion. Use this, not Reanimated's hook. */
export function useReduceMotion(): boolean {
  const system = useSystemReducedMotion();
  const inApp = useContext(SettingsContext).settings.reduceMotion;
  return system || inApp;
}
