import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, FlatList, Image, ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import { useAuthStore } from '../../store/authStore';

export default function HomeScreen() {
  const { user } = useAuthStore();
  const { data, isLoading } = useQuery({
    queryKey: ['mobile-products'],
    queryFn: () => api.get('/products', { params: { limit: 8 } }).then((r) => r.data),
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          {user ? `Hi, ${user.name}! 👋` : 'Welcome to Store'}
        </Text>
        <Text style={styles.heroSubtitle}>Discover amazing products</Text>
        <TouchableOpacity style={styles.heroButton} onPress={() => router.push('/(customer)/shop')}>
          <Text style={styles.heroButtonText}>Shop Now</Text>
        </TouchableOpacity>
      </View>

      {/* Featured Products */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Products</Text>
        {isLoading ? (
          <ActivityIndicator color="#2E86AB" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={data?.products || []}
            keyExtractor={(item) => String(item.id)}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.row}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.productCard}
                onPress={() => router.push(`/(customer)/product/${item.slug}`)}
              >
                <Image
                  source={{ uri: item.images?.[0]?.s3Url || 'https://via.placeholder.com/150' }}
                  style={styles.productImage}
                />
                <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.productPrice}>₹{item.salePrice || item.price}</Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  hero: { backgroundColor: '#2E86AB', padding: 24, paddingTop: 60 },
  heroTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  heroSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 16 },
  heroButton: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 20, paddingVertical: 10, alignSelf: 'flex-start' },
  heroButtonText: { color: '#2E86AB', fontWeight: '600' },
  section: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#212529' },
  row: { justifyContent: 'space-between' },
  productCard: { width: '48%', backgroundColor: '#fff', borderRadius: 12, marginBottom: 12, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6 },
  productImage: { width: '100%', height: 140, resizeMode: 'cover' },
  productName: { fontSize: 13, fontWeight: '500', padding: 8, paddingBottom: 4, color: '#212529' },
  productPrice: { fontSize: 14, fontWeight: 'bold', color: '#2E86AB', paddingHorizontal: 8, paddingBottom: 8 },
});
