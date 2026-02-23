import { Tabs } from 'expo-router';
import { Utensils } from 'lucide-react-native';
import { theme } from '@/src/shared/theme';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: theme.colors.primary,
      headerShown: true,
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Restaurantes',
          tabBarIcon: ({ color }) => <Utensils size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}