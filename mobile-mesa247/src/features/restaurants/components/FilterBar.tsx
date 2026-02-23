import React, { useState, useEffect } from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";
import { useAtom } from "jotai";
import { Search } from "lucide-react-native";
import { restaurantFiltersAtom } from "../store/filtersAtom";
import { theme } from "@/src/shared/theme";
import { filterBarStyles as styles } from "../styles/filterBarStyles";
import { analytics } from "@/src/shared/lib/analytics";

export function FilterBar() {
  const [filters, setFilters] = useAtom(restaurantFiltersAtom);

  const [localSearch, setLocalSearch] = useState(filters.q || "");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (filters.q !== localSearch) {
        setFilters((prev) => ({
          ...prev,
          q: localSearch,
          page: 1,
        }));
        analytics.track("SearchPerformed", { query: localSearch });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [localSearch, setFilters, filters.q]);

  const toggleOpenNow = () => {
    const newValue = !filters.filters?.isOpenNow;
    analytics.track("FilterApplied", { filter: "isOpenNow", value: newValue });
    setFilters((prev) => ({
      ...prev,
      page: 1,
      filters: {
        ...prev.filters,
        isOpenNow: prev.filters?.isOpenNow ? undefined : true,
      },
    }));
  };

  const isOpenActive = !!filters.filters?.isOpenNow;

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Search size={20} color={theme.colors.text.muted} />
        <TextInput
          style={styles.input}
          placeholder="Buscar restaurantes..."
          placeholderTextColor={theme.colors.text.muted}
          value={localSearch}
          onChangeText={setLocalSearch}
          autoCapitalize="none"
        />
      </View>

      <View style={styles.chipsContainer}>
        <TouchableOpacity
          style={[styles.chip, isOpenActive && styles.chipActive]}
          onPress={toggleOpenNow}
          activeOpacity={0.8}
        >
          <Text
            style={[styles.chipText, isOpenActive && styles.chipTextActive]}
          >
            Abierto ahora
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
