import { Stack } from 'expo-router';

import { useTheme } from '@/theme/theme';

export default function TabStack() {
  const { colors } = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        animationDuration: 300,
        contentStyle: { backgroundColor: colors.bg },
      }}
    />
  );
}
