import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { bookingTheme } from '@/features/booking/booking-theme';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: bookingTheme.colors.canvas },
        }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="therapists/index" />
        <Stack.Screen name="therapists/[slug]" />
      </Stack>
    </>
  );
}
