import { Stack } from 'expo-router';
import { View } from 'react-native';
import { ThemeProvider, useTheme } from '@/lib/theme-context';
import './global.css';
import { SessionProvider, useSession } from '@/providers/AuthContext';
import { SplashScreenController } from '@/components/SplashScreenController';

import { useStorageState } from '@/hooks/useStorageState';

export default function RootLayout() {
  useStorageState('session');
  return (
    <ThemeProvider defaultTheme="light">
      <SessionProvider>
        <AppContent />
        <SplashScreenController />
      </SessionProvider>
    </ThemeProvider>
  );
}

function AppContent() {
  const { activeTheme } = useTheme();
  const { session } = useSession();
  return (
    <View style={activeTheme} className="flex-1 bg-background">
      <Stack>
        <Stack.Protected guard={!!session}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>
        <Stack.Protected guard={!session}>
          <Stack.Screen name="sign-in" options={{ title: 'Sign in' }} />
        </Stack.Protected>
      </Stack>
    </View>
  );
}
