import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../../shared/constants/orderStatus';
import type { OrderStatus } from '../../shared/types/order.types';

const COLOR_MAP: Record<string, { bg: string; text: string }> = {
  yellow:  { bg: '#FFF3CD', text: '#856404' },
  blue:    { bg: '#CCE5FF', text: '#004085' },
  indigo:  { bg: '#E8EAF6', text: '#3949AB' },
  purple:  { bg: '#F3E5F5', text: '#7B1FA2' },
  green:   { bg: '#D4EDDA', text: '#155724' },
  red:     { bg: '#F8D7DA', text: '#721C24' },
  gray:    { bg: '#E2E3E5', text: '#383D41' },
};

interface Props {
  status: OrderStatus;
}

export default function OrderStatusBadge({ status }: Props) {
  const colorKey = ORDER_STATUS_COLORS[status] || 'gray';
  const colors = COLOR_MAP[colorKey] || COLOR_MAP.gray;

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.text, { color: colors.text }]}>
        {ORDER_STATUS_LABELS[status]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  text: { fontSize: 12, fontWeight: '500' },
});
