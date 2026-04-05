import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import type { Product } from '../../shared/types/product.types';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/(customer)/product/${product.slug}`)}
    >
      <Image
        source={{ uri: product.images?.[0]?.s3Url || 'https://via.placeholder.com/150' }}
        style={styles.image}
      />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{product.salePrice || product.price}</Text>
          {product.salePrice && (
            <Text style={styles.originalPrice}>₹{product.price}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6 },
  image: { width: '100%', height: 140, resizeMode: 'cover' },
  info: { padding: 10 },
  name: { fontSize: 13, fontWeight: '500', color: '#212529', marginBottom: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  price: { fontSize: 14, fontWeight: 'bold', color: '#2E86AB' },
  originalPrice: { fontSize: 12, color: '#adb5bd', textDecorationLine: 'line-through' },
});
