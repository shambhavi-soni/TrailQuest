import { useFonts } from 'expo-font';
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { ActivityProvider } from '@/components/ActivityContext';
import { useColorScheme } from '@/components/useColorScheme';

export {
  ErrorBoundary
} from 'expo-router';

export const unstable_settings = {
  anchor: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    EBGaramond: require('@expo-google-fonts/eb-garamond').EBGaramond_400Regular,
    EBGaramondMedium: require('@expo-google-fonts/eb-garamond').EBGaramond_500Medium,
    EBGaramondSemiBold: require('@expo-google-fonts/eb-garamond').EBGaramond_600SemiBold,
    EBGaramondBold: require('@expo-google-fonts/eb-garamond').EBGaramond_700Bold,
    EBGaramondItalic: require('@expo-google-fonts/eb-garamond').EBGaramond_400Regular_Italic,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
    >
      <ActivityProvider>
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="modal"
            options={{ presentation: 'modal' }}
          />
        </Stack>
      </ActivityProvider>
    </ThemeProvider>
  );
}