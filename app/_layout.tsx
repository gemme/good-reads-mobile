import { Stack } from 'expo-router';
import { View } from 'react-native';
import { ThemeProvider, useTheme } from '@/lib/theme-context';
import './global.css';

export default function RootLayout() {
  return (
    <ThemeProvider defaultTheme="light">
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const { activeTheme } = useTheme();
  return (
    <View style={activeTheme} className="flex-1 bg-background">
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Home' }} />
        <Stack.Screen name="bookdetails/[_id]" options={{ title: 'Book' }} />
        <Stack.Screen
          name="modal"
          options={{
            presentation: 'modal',
          }}
        />
      </Stack>
    </View>
  );
}
