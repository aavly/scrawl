import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { loadProfile, ProfileProvider, type Profile } from '@/features/profile/ProfileProvider';
import { loadSettings, SettingsProvider, type Settings } from '@/features/settings/SettingsProvider';
import { ToastProvider } from '@/features/toast/ToastProvider';
import { fontAssets, loadThemeChoice, ThemeProvider, useTheme, type ThemeChoiceValue } from '@/theme';

// Keep the splash screen up until the fonts, the saved theme, settings and
// profile are ready, so the first frame is already right.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const [savedTheme, setSavedTheme] = useState<ThemeChoiceValue | null>(null);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const ready = (fontsLoaded || !!fontError) && savedTheme !== null && settings !== null && profile !== null;

  useEffect(() => {
    loadThemeChoice().then(setSavedTheme);
    loadSettings().then(setSettings);
    loadProfile().then(setProfile);
  }, []);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider initial={savedTheme}>
          <SettingsProvider initial={settings}>
            <ProfileProvider initial={profile}>
              <ToastProvider>
                <AppStack />
              </ToastProvider>
            </ProfileProvider>
          </SettingsProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

// Screens where swiping back would abandon a match or skip a step.
const NO_SWIPE_BACK = ['finding', 'reveal', 'round', 'results', 'tutorial', 'tutorial-results', 'update'];

function AppStack() {
  const theme = useTheme();
  return (
    <>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.bg },
        }}
      >
        {NO_SWIPE_BACK.map((name) => (
          <Stack.Screen key={name} name={name} options={{ gestureEnabled: false }} />
        ))}
      </Stack>
    </>
  );
}
