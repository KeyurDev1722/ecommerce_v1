import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function OrderConfirmScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🎉</Text>
      <Text style={styles.title}>Order Confirmed!</Text>
      <Text style={styles.subtitle}>
        Order #{id} has been placed successfully.{'\n'}
        You'll receive a confirmation shortly.
      </Text>
      <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/(customer)/orders/index')}>
        <Text style={styles.primaryBtnText}>View My Orders</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.push('/(customer)/shop')}>
        <Text style={styles.secondaryBtnText}>Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#F8F9FA' },
  emoji: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#212529', marginBottom: 10 },
  subtitle: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22, marginBottom: 32 },
  primaryBtn: { backgroundColor: '#2E86AB', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 32, marginBottom: 12, width: '100%', alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  secondaryBtn: { borderWidth: 1, borderColor: '#2E86AB', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 32, width: '100%', alignItems: 'center' },
  secondaryBtnText: { color: '#2E86AB', fontSize: 16, fontWeight: '600' },
});
