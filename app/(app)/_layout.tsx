import { Stack } from 'expo-router';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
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
  );
}
