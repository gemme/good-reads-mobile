import { Stack } from 'expo-router';
import { View } from 'react-native';
import { ThemeProvider, useTheme } from '@/lib/theme-context';
import './global.css';
import { SessionProvider, useSession } from '../providers/AuthContext';
import { SplashScreenController } from '../components/SplashScreenController';

export default function RootLayout() {
  return (
    <ThemeProvider defaultTheme="light">
      <SessionProvider>
        <SplashScreenController />
        <AppContent />
      </SessionProvider>
    </ThemeProvider>
  );
}

const isLoggedIn = false;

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
          <Stack.Screen name="signin" />
        </Stack.Protected>
      </Stack>
    </View>
  );
}
