import { SafeAreaView } from "react-native-safe-area-context";
import { RestaurantList } from "@/src/features/restaurants/components/RestaurantList";
import { homeStyles as styles } from "@/src/features/restaurants/styles/homeStyles";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <RestaurantList />
    </SafeAreaView>
  );
}
