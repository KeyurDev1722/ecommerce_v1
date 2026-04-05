import React, { useState } from 'react';
import {
  View, Text, ScrollView, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import api from '../../services/api';
import { useCartStore } from '../../store/cartStore';

const PAYMENT_OPTIONS = [
  { value: 'phonepe', label: 'PhonePe' },
  { value: 'razorpay', label: 'Razorpay' },
  { value: 'cash', label: 'Cash on Delivery' },
];

export default function CheckoutScreen() {
  const { items, total, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [paymentProvider, setPaymentProvider] = useState('phonepe');
  const [address, setAddress] = useState({
    name: '', phone: '', line1: '', city: '', state: '', pincode: '',
  });

  const handlePlaceOrder = async () => {
    const { name, phone, line1, city, state, pincode } = address;
    if (!name || !phone || !line1 || !city || !state || !pincode) {
      Alert.alert('Error', 'Please fill in all address fields');
      return;
    }
    setLoading(true);
    try {
      const orderItems = items.map((i) => ({
        productId: i.product.id,
        variantId: i.variantId,
        qty: i.qty,
      }));

      if (paymentProvider === 'phonepe') {
        // Get mobile SDK payload from backend (secret never leaves server)
        const { data: order } = await api.post('/orders', {
          items: orderItems,
          address: { ...address, country: 'India' },
          paymentProvider,
          channel: 'online',
        });
        // In production: call PhonePe React Native SDK with backend payload
        // For now navigate to confirm
        clearCart();
        router.replace(`/(customer)/order-confirm?id=${order.order.id}`);
      } else {
        const { data } = await api.post('/orders', {
          items: orderItems,
          address: { ...address, country: 'India' },
          paymentProvider,
          channel: 'online',
        });
        clearCart();
        router.replace(`/(customer)/order-confirm?id=${data.order.id}`);
      }
    } catch {
      Alert.alert('Error', 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fields: { key: keyof typeof address; label: string; keyboard?: 'default' | 'phone-pad' | 'numeric' }[] = [
    { key: 'name', label: 'Full Name' },
    { key: 'phone', label: 'Phone', keyboard: 'phone-pad' },
    { key: 'line1', label: 'Address Line 1' },
    { key: 'city', label: 'City' },
    { key: 'state', label: 'State' },
    { key: 'pincode', label: 'Pincode', keyboard: 'numeric' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Checkout</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Shipping Address</Text>
        {fields.map((f) => (
          <TextInput
            key={f.key}
            style={styles.input}
            placeholder={f.label}
            value={address[f.key]}
            onChangeText={(v) => setAddress((a) => ({ ...a, [f.key]: v }))}
            keyboardType={f.keyboard || 'default'}
          />
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        {PAYMENT_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.paymentOption, paymentProvider === opt.value && styles.paymentOptionActive]}
            onPress={() => setPaymentProvider(opt.value)}
          >
            <View style={[styles.radio, paymentProvider === opt.value && styles.radioActive]} />
            <Text style={styles.paymentLabel}>{opt.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total</Text>
          <Text style={styles.summaryValue}>₹{total().toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={[styles.placeOrderBtn, loading && styles.btnDisabled]}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.placeOrderBtnText}>Place Order</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#fff', padding: 16, paddingTop: 56, borderBottomWidth: 1, borderBottomColor: '#e9ecef' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#212529' },
  section: { backgroundColor: '#fff', margin: 12, borderRadius: 12, padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 12, color: '#212529' },
  input: { borderWidth: 1, borderColor: '#dee2e6', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 11, marginBottom: 10, fontSize: 15 },
  paymentOption: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderWidth: 1, borderColor: '#dee2e6', borderRadius: 10, marginBottom: 8 },
  paymentOptionActive: { borderColor: '#2E86AB', backgroundColor: '#EBF5FB' },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: '#dee2e6' },
  radioActive: { borderColor: '#2E86AB', backgroundColor: '#2E86AB' },
  paymentLabel: { fontSize: 15, color: '#212529' },
  summary: { backgroundColor: '#fff', margin: 12, borderRadius: 12, padding: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  summaryLabel: { fontSize: 16, fontWeight: '600', color: '#212529' },
  summaryValue: { fontSize: 18, fontWeight: 'bold', color: '#2E86AB' },
  placeOrderBtn: { backgroundColor: '#2E86AB', borderRadius: 12, paddingVertical: 15, alignItems: 'center' },
  btnDisabled: { opacity: 0.6 },
  placeOrderBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
