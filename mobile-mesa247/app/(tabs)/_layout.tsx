import { Tabs } from 'expo-router';
import { Utensils } from 'lucide-react-native';
import { theme } from '@/src/shared/theme';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: theme.colors.primary,
      headerShown: true, // Aquí sí queremos ver el título de la pantalla actual
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Restaurantes',
          tabBarIcon: ({ color }) => <Utensils size={24} color={color} />,
        }}
      />
      {/* Aquí podrías tener otra tab de "Favoritos" o "Búsqueda" */}
    </Tabs>
  );
}