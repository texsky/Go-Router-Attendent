import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { Provider } from 'react-redux';
import { Store } from '../utils/redux-store';

export default function RootLayout() {
  useFrameworkReady();

  return (
    <>
      <Provider store={Store}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="+not-found" />
          <Stack.Screen name="login" />
        </Stack>
        <StatusBar style="auto" />
      </Provider>
    </>
  );
}
