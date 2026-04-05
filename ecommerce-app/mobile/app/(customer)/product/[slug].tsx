import React, { useState } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import api from '../../../services/api';
import { useCartStore } from '../../../store/cartStore';

export default function ProductDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { addItem } = useCartStore();
  const [selectedVariant, setSelectedVariant] = useState<number | undefined>();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  const { data: product, isLoading } = useQuery({
    queryKey: ['mobile-product', slug],
    queryFn: () => api.get(`/products/${slug}`).then((r) => r.data),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#2E86AB" size="large" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Product not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addItem(product, qty, selectedVariant);
    Alert.alert('Added to Cart', `${product.name} added successfully`, [
      { text: 'Continue Shopping' },
      { text: 'View Cart', onPress: () => router.push('/(customer)/cart') },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Images */}
      <Image
        source={{ uri: product.images?.[activeImg]?.s3Url || 'https://via.placeholder.com/400' }}
        style={styles.mainImage}
      />
      {product.images?.length > 1 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.thumbnails}>
          {product.images.map((img: { id: number; s3Url: string }, i: number) => (
            <TouchableOpacity key={img.id} onPress={() => setActiveImg(i)}>
              <Image
                source={{ uri: img.s3Url }}
                style={[styles.thumbnail, i === activeImg && styles.thumbnailActive]}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{product.salePrice || product.price}</Text>
          {product.salePrice && (
            <Text style={styles.originalPrice}>₹{product.price}</Text>
          )}
        </View>
        <Text style={styles.description}>{product.description}</Text>

        {/* Variants */}
        {product.variants?.length > 0 && (
          <View style={styles.variantSection}>
            <Text style={styles.variantLabel}>Select Variant</Text>
            <View style={styles.variantRow}>
              {product.variants.map((v: { id: number; name: string; value: string }) => (
                <TouchableOpacity
                  key={v.id}
                  onPress={() => setSelectedVariant(v.id)}
                  style={[styles.variantBtn, selectedVariant === v.id && styles.variantBtnActive]}
                >
                  <Text style={[styles.variantBtnText, selectedVariant === v.id && styles.variantBtnTextActive]}>
                    {v.value}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Qty */}
        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => setQty((q) => Math.max(1, q - 1))} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{qty}</Text>
          <TouchableOpacity onPress={() => setQty((q) => q + 1)} style={styles.qtyBtn}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  mainImage: { width: '100%', height: 320, resizeMode: 'cover' },
  thumbnails: { paddingHorizontal: 12, paddingVertical: 8 },
  thumbnail: { width: 60, height: 60, borderRadius: 8, marginRight: 8, borderWidth: 2, borderColor: 'transparent' },
  thumbnailActive: { borderColor: '#2E86AB' },
  info: { padding: 16 },
  name: { fontSize: 20, fontWeight: 'bold', color: '#212529', marginBottom: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  price: { fontSize: 22, fontWeight: 'bold', color: '#2E86AB' },
  originalPrice: { fontSize: 16, color: '#adb5bd', textDecorationLine: 'line-through' },
  description: { fontSize: 14, color: '#6c757d', lineHeight: 22, marginBottom: 16 },
  variantSection: { marginBottom: 16 },
  variantLabel: { fontSize: 14, fontWeight: '600', marginBottom: 8, color: '#212529' },
  variantRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  variantBtn: { borderWidth: 1, borderColor: '#dee2e6', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  variantBtnActive: { backgroundColor: '#2E86AB', borderColor: '#2E86AB' },
  variantBtnText: { fontSize: 13, color: '#212529' },
  variantBtnTextActive: { color: '#fff' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  qtyBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: '#dee2e6', justifyContent: 'center', alignItems: 'center' },
  qtyBtnText: { fontSize: 20, color: '#212529' },
  qtyValue: { fontSize: 18, fontWeight: '600', minWidth: 30, textAlign: 'center' },
  addButton: { backgroundColor: '#2E86AB', borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
