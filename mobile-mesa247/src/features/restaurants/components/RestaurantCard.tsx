import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MapPin, Star, Clock } from 'lucide-react-native';
import { Restaurant } from '../types';
import { theme } from '@/src/shared/theme';
import { restaurantStyles as styles } from '../styles/restaurantStyles';

interface Props {
  restaurant: Restaurant;
  onPress?: () => void;
}

export function RestaurantCard({ restaurant, onPress }: Props) {
  // Lógica de estilos dinámicos (colores de estado)
  const badgeStyle = [
    styles.badge,
    { backgroundColor: restaurant.isOpenNow ? theme.colors.status.openBg : theme.colors.status.closedBg }
  ];

  const badgeTextStyle = [
    styles.badgeText,
    { color: restaurant.isOpenNow ? theme.colors.primary : theme.colors.text.muted }
  ];

  return (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.7} 
      onPress={onPress}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.name}>{restaurant.name}</Text>
          <Text style={styles.category}>
            {restaurant.category} • {restaurant.priceRange}
          </Text>
        </View>
        <View style={badgeStyle}>
          <Text style={badgeTextStyle}>
            {restaurant.isOpenNow ? 'Abierto' : 'Cerrado'}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.infoRow}>
          <Star size={16} color="#eab308" fill="#eab308" />
          <Text style={styles.infoText}>{restaurant.rating}</Text>
          
          <MapPin size={16} color={theme.colors.text.muted} style={styles.iconMargin} />
          <Text style={styles.infoText}>{restaurant.distance} km</Text>
          
          <Clock size={16} color={theme.colors.text.muted} style={styles.iconMargin} />
          <Text style={styles.infoText}>{restaurant.timezone}</Text>
        </View>

        <View style={styles.tagsContainer}>
          {restaurant.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
}