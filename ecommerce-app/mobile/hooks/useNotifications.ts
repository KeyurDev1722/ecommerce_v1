import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { router } from 'expo-router';
import axios from 'axios';
import { tokenService } from '../services/tokenService';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function registerForPushNotifications(): Promise<void> {
  if (!Device.isDevice) return;

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') return;

  const token = (await Notifications.getExpoPushTokenAsync()).data;
  const accessToken = await tokenService.getAccessToken();

  await axios.post(
    `${process.env.EXPO_PUBLIC_API_BASE_URL}/notifications/fcm-token`,
    { token, platform: Platform.OS },
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  // Deep link on notification tap
  Notifications.addNotificationResponseReceivedListener((response) => {
    const data = response.notification.request.content.data as Record<string, string>;
    if (data.type === 'order') router.push(`/orders/${data.orderId}`);
    if (data.type === 'support') router.push('/chat');
    if (data.type === 'shipment') router.push(`/orders/${data.orderId}`);
  });
}
