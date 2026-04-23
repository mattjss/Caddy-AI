import { Inter_400Regular, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { DMSans_500Medium, DMSans_700Bold } from "@expo-google-fonts/dm-sans";
import { useFonts } from "expo-font";
import { View, ActivityIndicator } from "react-native";
import Index from "./app/index";

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    DMSans_700Bold,
    DMSans_500Medium,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: "#091a10", alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color="#4ade80" />
      </View>
    );
  }

  return <Index />;
}
