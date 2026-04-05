import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Image, TextInput, ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';

export default function ShopScreen() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['mobile-shop', search, page],
    queryFn: () => api.get('/products', { params: { search, page, limit: 20 } }).then((r) => r.data),
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Shop</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={search}
          onChangeText={(t) => { setSearch(t); setPage(1); }}
        />
      </View>

      {isLoading ? (
        <ActivityIndicator color="#2E86AB" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={data?.products || []}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={styles.list}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/(customer)/product/${item.slug}`)}
            >
              <Image
                source={{ uri: item.images?.[0]?.s3Url || 'https://via.placeholder.com/150' }}
                style={styles.image}
              />
              <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.price}>₹{item.salePrice || item.price}</Text>
            </TouchableOpacity>
          )}
          ListFooterComponent={
            <View style={styles.pagination}>
              <TouchableOpacity
                disabled={page === 1}
                onPress={() => setPage((p) => p - 1)}
                style={[styles.pageBtn, page === 1 && styles.pageBtnDisabled]}
              >
                <Text style={styles.pageBtnText}>Prev</Text>
              </TouchableOpacity>
              <Text style={styles.pageText}>Page {page}</Text>
              <TouchableOpacity
                disabled={page >= (data?.pages || 1)}
                onPress={() => setPage((p) => p + 1)}
                style={[styles.pageBtn, page >= (data?.pages || 1) && styles.pageBtnDisabled]}
              >
                <Text style={styles.pageBtnText}>Next</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#fff', padding: 16, paddingTop: 56, borderBottomWidth: 1, borderBottomColor: '#e9ecef' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, color: '#212529' },
  searchInput: { borderWidth: 1, borderColor: '#dee2e6', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, fontSize: 15 },
  list: { padding: 12 },
  row: { justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: '#fff', borderRadius: 12, marginBottom: 12, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6 },
  image: { width: '100%', height: 140, resizeMode: 'cover' },
  name: { fontSize: 13, fontWeight: '500', padding: 8, paddingBottom: 4, color: '#212529' },
  price: { fontSize: 14, fontWeight: 'bold', color: '#2E86AB', paddingHorizontal: 8, paddingBottom: 8 },
  pagination: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 16, paddingVertical: 16 },
  pageBtn: { backgroundColor: '#2E86AB', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  pageBtnDisabled: { opacity: 0.4 },
  pageBtnText: { color: '#fff', fontWeight: '600' },
  pageText: { fontSize: 14, color: '#6c757d' },
});
