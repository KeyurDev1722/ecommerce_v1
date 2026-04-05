import React, { useEffect } from 'react';
import { Stack, router } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config } from '@gluestack-ui/config';
import { useAuthStore } from '../store/authStore';
import { tokenService } from '../services/tokenService';
import api from '../services/api';
import { registerForPushNotifications } from '../hooks/useNotifications';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

function AuthGuard() {
  const { setUser, setLoading, user, isLoading } = useAuthStore();

  useEffect(() => {
    tokenService.getAccessToken().then(async (token) => {
      if (token) {
        try {
          const { data } = await api.get('/auth/me');
          setUser(data);
          await registerForPushNotifications();
        } catch {
          await tokenService.clearTokens();
        }
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/(auth)/login');
    }
  }, [isLoading, user]);

  return null;
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <GluestackUIProvider config={config}>
        <AuthGuard />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(customer)" />
        </Stack>
      </GluestackUIProvider>
    </QueryClientProvider>
  );
}
