import React, { useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../../../services/api';
import { useSocket } from '../../../hooks/useSocket';
import { ORDER_STATUS_LABELS } from '../../../../shared/constants/orderStatus';
import { format } from 'date-fns';
import type { Order } from '../../../../shared/types/order.types';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const socket = useSocket();
  const qc = useQueryClient();

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: ['mobile-order', id],
    queryFn: () => api.get(`/orders/${id}`).then((r) => r.data),
    enabled: !!id,
  });

  const { data: shipment } = useQuery({
    queryKey: ['mobile-shipment', id],
    queryFn: () => api.get(`/shipments/order/${id}`).then((r) => r.data).catch(() => null),
    enabled: !!id,
  });

  useEffect(() => {
    if (!socket || !id) return;
    socket.emit('order:track', { orderId: Number(id) });
    socket.on('order:status:update', () => {
      qc.invalidateQueries({ queryKey: ['mobile-order', id] });
      qc.invalidateQueries({ queryKey: ['mobile-shipment', id] });
    });
    return () => {
      socket.emit('order:untrack', { orderId: Number(id) });
      socket.off('order:status:update');
    };
  }, [socket, id, qc]);

  if (isLoading) {
    return <View style={styles.center}><ActivityIndicator color="#2E86AB" size="large" /></View>;
  }

  if (!order) {
    return <View style={styles.center}><Text>Order not found</Text></View>;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Order #{order.id}</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{ORDER_STATUS_LABELS[order.status]}</Text>
        </View>
      </View>

      {/* Order Items */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Items</Text>
        {order.items?.map((item) => (
          <View key={item.id} style={styles.itemRow}>
            <Text style={styles.itemName}>{item.productName}</Text>
            <Text style={styles.itemQty}>x{item.qty}</Text>
            <Text style={styles.itemPrice}>₹{item.price}</Text>
          </View>
        ))}
      </View>

      {/* Price Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Price Summary</Text>
        <View style={styles.priceRow}><Text style={styles.priceLabel}>Subtotal</Text><Text>₹{order.subtotal}</Text></View>
        <View style={styles.priceRow}><Text style={styles.priceLabel}>Tax (GST)</Text><Text>₹{order.tax}</Text></View>
        <View style={styles.priceRow}><Text style={styles.priceLabel}>Shipping</Text><Text>₹{order.shippingFee}</Text></View>
        <View style={[styles.priceRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹{order.total}</Text>
        </View>
      </View>

      {/* Shipping Address */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Shipping Address</Text>
        <Text style={styles.addressText}>{order.address.name}</Text>
        <Text style={styles.addressText}>{order.address.line1}</Text>
        <Text style={styles.addressText}>{order.address.city}, {order.address.state} - {order.address.pincode}</Text>
        <Text style={styles.addressText}>{order.address.phone}</Text>
      </View>

      {/* Tracking */}
      {shipment && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tracking</Text>
          {shipment.awbCode && <Text style={styles.trackInfo}>AWB: {shipment.awbCode}</Text>}
          {shipment.courierName && <Text style={styles.trackInfo}>Courier: {shipment.courierName}</Text>}
          {shipment.events?.map((event: { id: number; status: string; location?: string; eventTime: string }) => (
            <View key={event.id} style={styles.trackEvent}>
              <View style={styles.trackDot} />
              <View>
                <Text style={styles.trackStatus}>{event.status}</Text>
                {event.location && <Text style={styles.trackLocation}>{event.location}</Text>}
                <Text style={styles.trackTime}>{format(new Date(event.eventTime), 'dd MMM HH:mm')}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { backgroundColor: '#fff', padding: 16, paddingTop: 56, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#e9ecef' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#212529' },
  statusBadge: { backgroundColor: '#EBF5FB', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 13, color: '#2E86AB', fontWeight: '500' },
  section: { backgroundColor: '#fff', margin: 12, borderRadius: 12, padding: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '600', marginBottom: 10, color: '#212529' },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#f1f3f5' },
  itemName: { flex: 1, fontSize: 13, color: '#212529' },
  itemQty: { fontSize: 13, color: '#6c757d', marginHorizontal: 8 },
  itemPrice: { fontSize: 13, fontWeight: '600', color: '#212529' },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  priceLabel: { color: '#6c757d', fontSize: 14 },
  totalRow: { borderTopWidth: 1, borderTopColor: '#e9ecef', marginTop: 6, paddingTop: 10 },
  totalLabel: { fontSize: 15, fontWeight: '700', color: '#212529' },
  totalValue: { fontSize: 16, fontWeight: 'bold', color: '#2E86AB' },
  addressText: { fontSize: 14, color: '#495057', lineHeight: 22 },
  trackInfo: { fontSize: 14, color: '#495057', marginBottom: 4 },
  trackEvent: { flexDirection: 'row', gap: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f1f3f5' },
  trackDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#2E86AB', marginTop: 4 },
  trackStatus: { fontSize: 13, fontWeight: '500', color: '#212529' },
  trackLocation: { fontSize: 12, color: '#6c757d' },
  trackTime: { fontSize: 11, color: '#adb5bd' },
});
