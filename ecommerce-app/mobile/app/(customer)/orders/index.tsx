import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import api from '../../../services/api';
import { ORDER_STATUS_LABELS } from '../../../../shared/constants/orderStatus';
import { format } from 'date-fns';
import type { Order } from '../../../../shared/types/order.types';

export default function OrdersScreen() {
  const { data: orders, isLoading } = useQuery<Order[]>({
    queryKey: ['mobile-orders'],
    queryFn: () => api.get('/orders').then((r) => r.data),
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#2E86AB" size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Orders</Text>
      </View>

      {!orders?.length ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📦</Text>
          <Text style={styles.emptyText}>No orders yet</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/(customer)/orders/${item.id}`)}
            >
              <View style={styles.cardTop}>
                <Text style={styles.orderId}>Order #{item.id}</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{ORDER_STATUS_LABELS[item.status]}</Text>
                </View>
              </View>
              <Text style={styles.orderDate}>
                {format(new Date(item.createdAt), 'dd MMM yyyy')}
              </Text>
              <View style={styles.cardBottom}>
                <Text style={styles.itemCount}>{item.items?.length || 0} items</Text>
                <Text style={styles.orderTotal}>₹{item.total}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { backgroundColor: '#fff', padding: 16, paddingTop: 56, borderBottomWidth: 1, borderBottomColor: '#e9ecef' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#212529' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  emptyIcon: { fontSize: 48 },
  emptyText: { fontSize: 16, color: '#6c757d' },
  list: { padding: 12 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  orderId: { fontSize: 15, fontWeight: '600', color: '#212529' },
  statusBadge: { backgroundColor: '#EBF5FB', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  statusText: { fontSize: 12, color: '#2E86AB', fontWeight: '500' },
  orderDate: { fontSize: 12, color: '#adb5bd', marginBottom: 8 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between' },
  itemCount: { fontSize: 13, color: '#6c757d' },
  orderTotal: { fontSize: 15, fontWeight: 'bold', color: '#212529' },
});
