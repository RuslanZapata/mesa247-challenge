import React from 'react';
import { FlatList, View, Text, ActivityIndicator } from 'react-native';
import { useRestaurants } from '../hooks/useRestaurants';
import { RestaurantCard } from './RestaurantCard';
import { listStyles as styles } from '../styles/listStyles';
import { theme } from '@/src/shared/theme';
import { FilterBar } from './FilterBar';
import { useAtomValue } from 'jotai';
import { restaurantFiltersAtom } from '../store/filtersAtom';

export function RestaurantList() {
  const filters = useAtomValue(restaurantFiltersAtom);
  const { data, isLoading, isError, error, refetch } = useRestaurants(filters);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={{ marginTop: theme.spacing.md, color: theme.colors.text.muted }}>
          Cargando restaurantes...
        </Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Error: {error instanceof Error ? error.message : 'Error desconocido'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data?.data}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<FilterBar />} 
        renderItem={({ item }) => (
          <RestaurantCard restaurant={item} />
        )}
        contentContainerStyle={styles.listContent}
        onRefresh={refetch}
        refreshing={isLoading}
      />
    </View>
  );
}